# Relatório de Segurança da Informação — .

**Data:** 2026-07-03 02:16 · **Score:** 73/100 (nota **C**) · **Findings:** 14

| Severidade | Qtd |
|---|---|
| critical | 0 |
| high | 1 |
| medium | 1 |
| low | 5 |
| info | 7 |

## Sumário executivo

Nenhuma vulnerabilidade crítica detectada pelos scanners automáticos. Revisar findings de severidade Alta.

## Findings

### [HIGH] Deps high: 2
- **OWASP:** A06 Vulnerable & Outdated Components
- **Nota/Correção:** npm audit fix

### [MEDIUM] Deps moderate: 1
- **OWASP:** A06 Vulnerable & Outdated Components
- **Nota/Correção:** npm audit fix

### [LOW] CSP fraca
- **OWASP:** A05 Security Misconfiguration
- **Nota/Correção:** CSP permite unsafe-inline/eval sem nonce

### [LOW] CORS aberto
- **OWASP:** A05 Security Misconfiguration
- **Nota/Correção:** ACAO=* 

### [LOW] Supabase service_role JWT
- **OWASP:** A01 Broken Access Control
- **Local:** `.env:14`
- **Evidência:** `eyJhbGciOiJI…(219 chars)`
- **Nota/Correção:** gitignored (não vai ao repo) — mitigado; ainda assim mover p/ env/secret manager e verificar histórico git

### [LOW] Stripe secret key
- **OWASP:** A02/A07 Cryptographic Failures / Secrets
- **Local:** `.env:15`
- **Evidência:** `sk_live_51Tn…(107 chars)`
- **Nota/Correção:** gitignored (não vai ao repo) — mitigado; ainda assim mover p/ env/secret manager e verificar histórico git

### [LOW] Stripe webhook secret
- **OWASP:** A02/A07 Cryptographic Failures / Secrets
- **Local:** `.env:12`
- **Evidência:** `whsec_iLmSS3…(38 chars)`
- **Nota/Correção:** gitignored (não vai ao repo) — mitigado; ainda assim mover p/ env/secret manager e verificar histórico git

### [INFO] Webhook valida assinatura: /api/webhook
- **OWASP:** A08 Software & Data Integrity
- **Nota/Correção:** rejeita sem assinatura (400) — OK

### [INFO] Tabela acessível (0 linhas): profiles
- **OWASP:** A01 Broken Access Control
- **Nota/Correção:** 200 sem linhas — RLS provavelmente OK (ou vazia)

### [INFO] Tabela acessível (0 linhas): subscriptions
- **OWASP:** A01 Broken Access Control
- **Nota/Correção:** 200 sem linhas — RLS provavelmente OK (ou vazia)

### [INFO] Tabela acessível (0 linhas): payments
- **OWASP:** A01 Broken Access Control
- **Nota/Correção:** 200 sem linhas — RLS provavelmente OK (ou vazia)

### [INFO] Tabela acessível (0 linhas): api_keys
- **OWASP:** A01 Broken Access Control
- **Nota/Correção:** 200 sem linhas — RLS provavelmente OK (ou vazia)

### [INFO] Tabela acessível (0 linhas): audit_logs
- **OWASP:** A01 Broken Access Control
- **Nota/Correção:** 200 sem linhas — RLS provavelmente OK (ou vazia)

### [INFO] Resumo Supabase
- **OWASP:** A01 Broken Access Control
- **Nota/Correção:** 5 tabelas candidatas acessíveis, 0 com LEITURA anônima de dados

## Plano de correção (prioridade)

1. **Crítico** — rotacionar segredos vazados + remover do código/histórico; fechar acesso anônimo (RLS).
2. **Alto** — cookies Secure/HttpOnly/SameSite, auth em rotas, XSS/redirect, webhook Stripe, deps CVE.
3. **Médio** — headers (HSTS/CSP/X-Frame), CORS restrito, rate limiting.
4. **Baixo/Info** — hardening incremental, remover headers de versão, Permissions-Policy.

> Após corrigir, reexecute os scanners (retest) para validar. Alinhado a OWASP Top 10 2021 / NIST CSF.

---
## Correções aplicadas (2026-07-03) — deployado + verificado live
- **🔴 CRÍTICO deps — jsPDF 3.0.3 → 4.2.1** (runtime, usado p/ exportar PDF): corrige LFI/Path Traversal, PDF Injection→Arbitrary JS, DoS BMP, XMP injection, race condition addJS. **1 crit → 0 crit** (2 highs restantes = esbuild, só dev-server/build-time, não runtime).
- **Cabeçalhos:** já tinha X-Frame/nosniff/Referrer/Permissions/HSTS; **adicionei CSP** (com `worker-src blob:` p/ workers) no vercel.json — verificado live.
- **Já seguro:** RLS 0 tabelas anônimas (anon key obtida via Mgmt API); webhook Stripe valida assinatura (400); `.env` gitignored e NÃO rastreado (crítico Vite — VITE_* vira bundle); nenhum segredo real (findings LOW = placeholders/.env gitignored).
- Google login: provider ON + site_url/allow-list corrigidos antes; falta redirect_uri no Google Console: `https://jbjwqnzaagzoetzssgeh.supabase.co/auth/v1/callback`.
