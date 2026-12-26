// Pixel de visitas — alimenta o módulo "Visitantes" do admin.
import { admin } from './_lib.js'

const PIXEL = Buffer.from('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', 'base64')

function clientIp(req) {
  const xf = (req.headers['x-forwarded-for'] || '').split(',')[0].trim()
  return xf || req.headers['x-real-ip'] || '0.0.0.0'
}
function uaInfo(ua = '') {
  const device = /mobile|android|iphone|ipad/i.test(ua) ? 'mobile' : 'desktop'
  let browser = 'other'
  if (/edg/i.test(ua)) browser = 'Edge'
  else if (/chrome/i.test(ua)) browser = 'Chrome'
  else if (/safari/i.test(ua)) browser = 'Safari'
  else if (/firefox/i.test(ua)) browser = 'Firefox'
  return { device, browser }
}

export default async function handler(req, res) {
  try {
    const url = new URL(req.url, 'http://x')
    const path = url.searchParams.get('path') || '/'
    const { device, browser } = uaInfo(req.headers['user-agent'])
    await admin.from('visitor_events').insert({
      product: url.searchParams.get('p') || 'synthax',
      path, ip: clientIp(req), device, browser,
      country: req.headers['x-vercel-ip-country'] || null,
      city: req.headers['x-vercel-ip-city'] || null,
      referer: req.headers['referer'] || null,
    })
  } catch { /* nunca quebra a página */ }
  res.setHeader('Content-Type', 'image/gif')
  res.setHeader('Cache-Control', 'no-store')
  res.status(200).end(PIXEL)
}
