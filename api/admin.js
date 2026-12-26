// Endpoint administrativo: ações que exigem service_role (criar usuário, responder suporte).
// Protegido: só executa se o chamador (JWT) for admin (profiles.role = 'admin').
import { admin, cors, getUser, readJson } from './_lib.js'

async function isAdmin(userId) {
  const { data } = await admin.from('profiles').select('role').eq('id', userId).maybeSingle()
  return data?.role === 'admin'
}

export default async function handler(req, res) {
  if (cors(req, res)) return
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' })

  const user = await getUser(req)
  if (!user || !(await isAdmin(user.id))) return res.status(403).json({ error: 'forbidden' })

  const body = await readJson(req)
  const action = body.action

  try {
    if (action === 'create_user') {
      const { email, password, full_name, plan = 'enterprise', make_admin = false } = body
      if (!email || !password) return res.status(400).json({ error: 'email_password_required' })

      const { data: created, error } = await admin.auth.admin.createUser({
        email, password, email_confirm: true,
        user_metadata: { full_name: full_name || '' },
        app_metadata: make_admin ? { role: 'admin' } : {},
      })
      if (error) return res.status(400).json({ error: error.message })

      const uid = created.user.id
      // perfil no nível máximo
      await admin.from('profiles').update({ role: make_admin ? 'admin' : 'user', plan_slug: plan, full_name: full_name || null }).eq('id', uid)
      // assinatura no plano máximo (uso de tudo no máximo)
      await admin.from('subscriptions').upsert(
        { user_id: uid, plan_slug: plan, status: 'active', billing_cycle: 'yearly' },
        { onConflict: 'user_id' },
      )
      await admin.from('audit_logs').insert({ actor: user.id, actor_email: user.email, action: 'create_user', target: email, meta: { plan, make_admin } })
      return res.status(200).json({ ok: true, id: uid })
    }

    if (action === 'reply_support') {
      const { id, reply, resolve } = body
      const patch = { admin_reply: reply || null }
      if (resolve !== undefined) patch.status = resolve ? 'resolved' : 'open'
      const { error } = await admin.from('support_messages').update(patch).eq('id', id)
      if (error) return res.status(400).json({ error: error.message })
      await admin.from('audit_logs').insert({ actor: user.id, actor_email: user.email, action: 'reply_support', target: id })
      return res.status(200).json({ ok: true })
    }

    if (action === 'set_plan') {
      const { user_id, plan } = body
      await admin.from('subscriptions').upsert({ user_id, plan_slug: plan, status: 'active', billing_cycle: 'yearly' }, { onConflict: 'user_id' })
      await admin.from('profiles').update({ plan_slug: plan }).eq('id', user_id)
      await admin.from('audit_logs').insert({ actor: user.id, actor_email: user.email, action: 'set_plan', target: user_id, meta: { plan } })
      return res.status(200).json({ ok: true })
    }

    return res.status(400).json({ error: 'unknown_action' })
  } catch (e) {
    return res.status(500).json({ error: e.message })
  }
}
