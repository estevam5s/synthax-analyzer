// Pré-validação de cadastro: e-mail já existe, e-mail real (DNS MX/A) e limite de contas por IP.
import { promises as dns } from 'dns'
import { admin, cors, readJson } from './_lib.js'

const MAX_PER_IP = Number(process.env.SIGNUP_MAX_PER_IP || 3)   // contas por IP
const WINDOW_DAYS = Number(process.env.SIGNUP_WINDOW_DAYS || 7) // janela

function clientIp(req) {
  const xf = (req.headers['x-forwarded-for'] || '').split(',')[0].trim()
  return xf || req.headers['x-real-ip'] || req.socket?.remoteAddress || '0.0.0.0'
}

async function emailIsReal(email) {
  const domain = String(email).split('@')[1]
  if (!domain) return false
  try {
    const mx = await dns.resolveMx(domain).catch(() => [])
    if (mx && mx.length) return true
    const a = await dns.resolve(domain).catch(() => [])
    return a && a.length > 0
  } catch { return false }
}

export default async function handler(req, res) {
  if (cors(req, res)) return
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' })

  const { email, mode } = await readJson(req)
  const ip = clientIp(req)

  if (mode === 'log') {
    // registra a conta criada (chamado após signUp bem-sucedido)
    await admin.from('signup_log').insert({ ip, email: email || null })
    return res.status(200).json({ ok: true })
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(200).json({ ok: false, reason: 'invalid_format', message: 'E-mail inválido.' })
  }

  // 1) e-mail real?
  if (!(await emailIsReal(email))) {
    return res.status(200).json({ ok: false, reason: 'email_unreachable', message: 'Este domínio de e-mail não recebe mensagens.' })
  }

  // 2) e-mail já cadastrado?
  try {
    const { data: prof } = await admin.from('profiles').select('id').eq('email', email).maybeSingle()
    if (prof) return res.status(200).json({ ok: false, reason: 'email_exists', message: 'Já existe uma conta com este e-mail.' })
  } catch { /* ignore */ }

  // 3) limite de contas por IP
  const since = new Date(Date.now() - WINDOW_DAYS * 864e5).toISOString()
  const { count } = await admin.from('signup_log').select('id', { count: 'exact', head: true }).eq('ip', ip).gte('created_at', since)
  if ((count || 0) >= MAX_PER_IP) {
    return res.status(200).json({ ok: false, reason: 'ip_limit', message: 'Muitas contas criadas a partir desta rede. Tente novamente mais tarde.' })
  }

  return res.status(200).json({ ok: true })
}
