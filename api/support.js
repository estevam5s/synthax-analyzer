// Ponte widget de suporte → Chatwoot (inbox tipo API). Serverless da Vercel.
// O token do Chatwoot fica só no servidor (env), nunca no bundle do SPA.
const CW_URL = process.env.CHATWOOT_URL || ''
const CW_TOKEN = process.env.CHATWOOT_TOKEN || ''
const CW_ACCOUNT = process.env.CHATWOOT_ACCOUNT_ID || '1'
const CW_INBOX = process.env.CHATWOOT_INBOX_ID || ''

const H = () => ({ 'Content-Type': 'application/json', api_access_token: CW_TOKEN })
const base = () => `${CW_URL}/api/v1/accounts/${CW_ACCOUNT}`
const configured = () => Boolean(CW_URL && CW_TOKEN && CW_INBOX)

function mapMessages(list) {
  return (list || [])
    .filter((m) => (m.message_type === 0 || m.message_type === 1) && !m.private && (m.content || '').trim())
    .map((m) => ({ id: String(m.id), role: m.message_type === 1 ? 'agent' : 'user', content: m.content }))
}

export default async function handler(req, res) {
  if (!configured()) return res.status(503).json({ error: 'Suporte indisponível no momento.' })
  try {
    if (req.method === 'GET') {
      const cid = (req.query && req.query.conversationId) || new URL(req.url, 'http://x').searchParams.get('conversationId')
      if (!cid) return res.status(200).json({ messages: [] })
      const r = await fetch(`${base()}/conversations/${cid}/messages`, { headers: H() })
      const j = await r.json().catch(() => ({}))
      return res.status(200).json({ conversationId: Number(cid), messages: mapMessages(j.payload || j || []) })
    }

    const body = (typeof req.body === 'object' && req.body) ? req.body : JSON.parse(req.body || '{}')
    const message = String(body.message || '').trim().slice(0, 4000)
    const name = String(body.name || '').slice(0, 80) || 'Visitante do site'
    const email = String(body.email || '').slice(0, 120) || null
    let conversationId = Number(body.conversationId) || null
    if (!message) return res.status(400).json({ error: 'Mensagem vazia.' })

    if (!conversationId) {
      const cRes = await fetch(`${base()}/contacts`, { method: 'POST', headers: H(), body: JSON.stringify({ inbox_id: Number(CW_INBOX), name, email }) })
      const cJson = await cRes.json().catch(() => ({}))
      const contact = (cJson.payload && cJson.payload.contact) || cJson.payload || cJson
      const contactId = contact && contact.id
      const ci = (contact && contact.contact_inboxes) || []
      const sourceId = ci[0] && ci[0].source_id
      if (!contactId || !sourceId) return res.status(502).json({ error: 'Falha ao iniciar a conversa.' })
      const convRes = await fetch(`${base()}/conversations`, { method: 'POST', headers: H(), body: JSON.stringify({ source_id: sourceId, inbox_id: Number(CW_INBOX), contact_id: contactId }) })
      const convJson = await convRes.json().catch(() => ({}))
      conversationId = convJson.id
      if (!conversationId) return res.status(502).json({ error: 'Falha ao criar a conversa.' })
    }

    await fetch(`${base()}/conversations/${conversationId}/messages`, { method: 'POST', headers: H(), body: JSON.stringify({ content: message, message_type: 'incoming' }) })
    const mRes = await fetch(`${base()}/conversations/${conversationId}/messages`, { headers: H() })
    const mJson = await mRes.json().catch(() => ({}))
    return res.status(200).json({ conversationId, messages: mapMessages(mJson.payload || mJson || []) })
  } catch (e) {
    return res.status(500).json({ error: (e && e.message) || 'Erro no suporte.' })
  }
}
