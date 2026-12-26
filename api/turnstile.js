// Verificação server-side do Cloudflare Turnstile (anti-bot) + rate-limit por IP.
// Secret só em env (TURNSTILE_SECRET_KEY). Sem config → não bloqueia. Rede fora → fail-open.
import { cors, readJson } from './_lib.js'

function clientIp(req) {
  const xf = (req.headers['x-forwarded-for'] || '').split(',')[0].trim()
  return xf || req.headers['x-real-ip'] || req.socket?.remoteAddress || '0.0.0.0'
}

// rate-limit best-effort via Upstash REST (sem dependência); no-op se não configurado
async function rateLimited(ip) {
  const url = process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN
  if (!url || !token) return false
  try {
    const key = `synthax:rl:turnstile:${ip}`
    const r = await fetch(`${url}/incr/${encodeURIComponent(key)}`, { headers: { Authorization: `Bearer ${token}` } })
    const j = await r.json()
    const count = Number(j.result || 0)
    if (count === 1) await fetch(`${url}/expire/${encodeURIComponent(key)}/60`, { headers: { Authorization: `Bearer ${token}` } })
    return count > 30
  } catch { return false }
}

export default async function handler(req, res) {
  if (cors(req, res)) return
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'method_not_allowed' })
  const ip = clientIp(req)
  if (await rateLimited(ip)) return res.status(429).json({ ok: false, error: 'Muitas tentativas.' })
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) return res.status(200).json({ ok: true })
  const { token } = await readJson(req)
  if (!token) return res.status(400).json({ ok: false })
  try {
    const body = new URLSearchParams({ secret, response: String(token), remoteip: ip })
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body,
    })
    const d = await r.json()
    return res.status(d.success ? 200 : 400).json({ ok: !!d.success })
  } catch {
    return res.status(200).json({ ok: true })
  }
}
