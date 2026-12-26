# Plano de Precos SaaS - Synthax Analyzer

Data da analise: 19/06/2026

## 1. Posicionamento do produto

O Synthax Analyzer deve ser posicionado como um SaaS educacional para professores de programacao que precisam cadastrar alunos, organizar turmas, distribuir aulas e materiais, aplicar provas/avaliacoes, acompanhar desempenho e usar ferramentas tecnicas de apoio ao ensino de algoritmos, estruturas de dados e analise de complexidade.

O projeto atual ja possui uma base compativel com esse posicionamento:

- Dashboard do professor com visao geral, alunos, relatorios, configuracoes, turmas, cursos, materiais, provas, avaliacoes, perfil e suporte.
- Dashboard do aluno com aulas, materiais, laboratorios, provas, suporte, perfil e exploracao de cursos.
- Supabase ja integrado no frontend.
- Funcoes Supabase existentes para Stripe: `create-checkout-session`, `stripe-webhook` e `check-subscription-status`.
- Tabelas e fluxos educacionais existentes/esperados: `profiles`, `aulas`, `matriculas`, `avaliacoes`, materiais e provas.
- Produto ainda carrega mensagens antigas de curso/acesso vitalicio na pagina de precos, o que deve ser substituido por planos recorrentes SaaS.

Recomendacao central: vender por capacidade pedagogica e operacional, nao por armazenamento. Os limites devem ser de alunos ativos, turmas, provas, relatorios, automacoes, recursos de IA/analise e suporte.

## 2. Premissas comerciais

- Publico-alvo inicial: professores independentes, professores de cursos livres, escolas pequenas de tecnologia, mentores e coordenadores que precisam gerenciar alunos de programacao.
- Moeda: real brasileiro (BRL).
- Cobranca recomendada: mensal e anual, com desconto de 2 meses no anual.
- Metodo de pagamento: Stripe Checkout com cartao; adicionar Pix se a conta Stripe Brasil estiver habilitada para Pix. Boleto so deve ser usado se houver tolerancia operacional para compensacao mais lenta e inadimplencia.
- Trial: nao necessario no plano gratuito. Para planos pagos, oferecer upgrade imediato a partir do plano Inicial.
- Politica de aluno ativo: aluno com acesso liberado, matriculado em pelo menos uma turma ativa ou com atividade nos ultimos 90 dias.
- Nao incluir limites por GB, conforme solicitado.

## 3. Analise de mercado

Referencias observadas em 19/06/2026:

- Kahoot! para escolas possui plano gratuito e planos pagos individuais em dolar, com ofertas anuais a partir de US$ 3/mes e planos superiores chegando a US$ 19/mes no anual ou US$ 34,99/mes no mensal. Tambem limita capacidade por participantes/jogadores e recursos, nao apenas por armazenamento. Fonte: https://kahoot.com/schools/plans/
- Google Classroom e amplamente conhecido como gratuito para instituicoes/usuarios educacionais, mas fica preso ao ecossistema Google e nao e uma solucao especializada em ensino de algoritmos, acompanhamento tecnico de codigo e gestao SaaS propria. Fonte de referencia geral: https://classroom.google.com/
- ClassDojo tambem trabalha forte com entrada gratuita para professores e ampliacao de valor em recursos de comunicacao/engajamento, o que reforca que um plano gratuito deve existir para aquisicao. Fonte de referencia geral: https://www.classdojo.com/
- MoodleCloud usa planos por faixas de usuarios/uso e e mais adequado para LMS generalista. Ele serve como referencia de que o mercado aceita cobranca por escala de usuarios, mas o Synthax deve se diferenciar por especializacao em programacao. Fonte: https://moodlecloud.com/app/en/pricing
- Supabase possui camada gratuita e planos pagos para producao, o que deve entrar no custo interno do produto quando o SaaS crescer. Fonte: https://supabase.com/pricing
- Stripe cobra tarifas por transacao e pode variar por pais/metodo de pagamento; os precos finais devem deixar margem para taxa de pagamento, impostos, suporte e infraestrutura. Fonte: https://stripe.com/br/pricing

Conclusao de mercado:

- Um SaaS brasileiro para professores individuais deve ficar abaixo de ferramentas internacionais cobradas em dolar quando vendido diretamente ao professor.
- O plano pago inicial deve ser acessivel, mas nao tao baixo que inviabilize suporte e custos de infraestrutura.
- A diferenciacao do Synthax Analyzer nao deve ser "mais um LMS"; deve ser "gestao de alunos e turmas para professores de programacao, com ferramentas de algoritmos, complexidade, provas e relatorios tecnicos".
- Cobrar por quantidade de alunos ativos e recursos pedagogicos e mais defensavel do que cobrar por armazenamento.

## 4. Planos recomendados

### Resumo dos precos

| Plano | Preco mensal | Preco anual recomendado | Perfil ideal |
|---|---:|---:|---|
| Inicial | R$ 0 | R$ 0 | Professor testando a plataforma ou turma piloto |
| Starter | R$ 49/mes | R$ 490/ano | Professor independente com turmas pequenas |
| Pro | R$ 129/mes | R$ 1.290/ano | Professor profissional, mentor ou curso com operacao recorrente |
| Enterprise | A partir de R$ 499/mes | Contrato anual sob proposta | Escola, curso, equipe de professores ou instituicao |

Observacao: o anual com preco de 10 meses aumenta previsibilidade de caixa e reduz churn sem parecer promocao agressiva.

## 5. Detalhamento por plano

### Plano Inicial - Gratis

Objetivo: aquisicao, validacao e uso real por professores pequenos sem bloquear o primeiro valor percebido.

Limites recomendados:

- 1 professor.
- Ate 15 alunos ativos.
- 1 turma ativa.
- Ate 3 aulas/cursos publicados.
- Ate 2 provas ou avaliacoes ativas por mes.
- Ate 20 analises de complexidade/codigo por mes.
- Relatorios basicos.
- Suporte por central de ajuda/documentacao.

Funcionalidades:

- Cadastro manual de alunos.
- Criacao e gerenciamento basico de uma turma.
- Matricula de alunos em aulas.
- Visualizacao do progresso basico dos alunos.
- Acesso aos materiais de estudo essenciais.
- Uso basico do analisador de complexidade.
- Provas simples com correcao/manual ou resultados basicos.
- Dashboard com totais de alunos, turmas, matriculas e avaliacoes.

Restricoes:

- Sem exportacao avancada.
- Sem relatorios comparativos por periodo.
- Sem automacoes.
- Sem identidade visual personalizada.
- Sem integracoes externas.
- Sem suporte prioritario.

Justificativa:

O plano gratuito precisa permitir que o professor veja o sistema funcionando com alunos reais. Limitar por alunos ativos, turmas e volume de avaliacoes evita uso comercial amplo sem pagamento.

### Plano Starter - R$ 49/mes

Objetivo: converter professores independentes e pequenos mentores que ja possuem turmas pagas ou recorrentes.

Limites recomendados:

- 1 professor.
- Ate 60 alunos ativos.
- Ate 5 turmas ativas.
- Ate 20 aulas/cursos publicados.
- Ate 20 provas ou avaliacoes ativas por mes.
- Ate 300 analises de complexidade/codigo por mes.
- 1 exportacao CSV/XLSX por tipo de relatorio por mes.
- Historico pedagogico dos ultimos 6 meses.

Funcionalidades:

- Tudo do plano Inicial.
- Cadastro e edicao completa de alunos.
- Organizacao de alunos por turmas.
- Gerenciamento de cursos/aulas por dificuldade e topico.
- Materiais de estudo por turma.
- Provas e avaliacoes com status, nota e acompanhamento.
- Relatorios de evolucao por aluno e por turma.
- Exportacao basica de alunos, matriculas e notas.
- Suporte por email em ate 2 dias uteis.
- Pagina de perfil do professor.

Restricoes:

- Sem multiplos professores.
- Sem relatorios avancados de risco/evasao.
- Sem personalizacao de marca.
- Sem API publica.
- Sem SLA.

Justificativa de preco:

R$ 49/mes fica em uma faixa acessivel para professor individual no Brasil, mas ja cobre a proposta de valor de gerenciar uma operacao pequena. E competitivo frente a ferramentas internacionais em dolar e mais aderente ao contexto local.

### Plano Pro - R$ 129/mes

Objetivo: atender professores profissionais, mentorias, cursos livres e pequenas escolas que dependem do sistema para operacao recorrente.

Limites recomendados:

- Ate 3 professores/colaboradores.
- Ate 250 alunos ativos.
- Ate 20 turmas ativas.
- Ate 100 aulas/cursos publicados.
- Ate 100 provas ou avaliacoes ativas por mes.
- Ate 2.000 analises de complexidade/codigo por mes.
- Exportacoes CSV/XLSX liberadas.
- Historico pedagogico completo enquanto a assinatura estiver ativa.

Funcionalidades:

- Tudo do Starter.
- Relatorios avancados por turma, aluno, curso, prova e periodo.
- Indicadores de engajamento e risco de abandono.
- Comparativo de desempenho por turma.
- Banco de questoes reutilizavel.
- Trilhas de aprendizagem.
- Certificados de conclusao com validacao.
- Importacao em lote de alunos por CSV.
- Comunicados para alunos por turma.
- Templates de provas e avaliacoes.
- Controle de permissoes basico entre professor principal e colaboradores.
- Suporte prioritario por email em ate 1 dia util.
- Acesso antecipado a novos recursos de IA/analise.

Restricoes:

- Sem SSO/SAML.
- Sem contrato com SLA formal.
- Sem subdominio personalizado.
- Sem onboarding dedicado.
- Sem relatorios institucionais multiunidade.

Justificativa de preco:

R$ 129/mes reflete um produto operacional, nao apenas conteudo. Para um professor com turmas pagas, o custo se dilui rapidamente. Exemplo: com 50 alunos ativos, representa R$ 2,58 por aluno/mes, sem vender o plano como cobranca por aluno.

### Plano Enterprise - a partir de R$ 499/mes

Objetivo: escolas, cursos, equipes de professores, franquias educacionais e instituicoes que precisam de governanca, suporte e customizacoes.

Modelo comercial:

- A partir de R$ 499/mes para ate 10 professores e ate 1.000 alunos ativos.
- Acima disso, proposta personalizada por volume de alunos, professores, requisitos de seguranca, suporte e integracoes.
- Contrato anual recomendado.
- Implantacao/onboarding pode ser cobrado separadamente a partir de R$ 1.500, dependendo do escopo.

Funcionalidades:

- Tudo do Pro.
- Multiplos professores e coordenadores.
- Ate 1.000 alunos ativos no pacote base.
- Turmas ilimitadas dentro do uso justo operacional.
- Cursos/aulas publicados ilimitados dentro do uso justo operacional.
- Provas e avaliacoes ilimitadas dentro do uso justo operacional.
- Analises de codigo/complexidade com franquia negociada.
- Relatorios institucionais.
- Dashboard para coordenacao.
- Gestao de permissoes avancada.
- Logs administrativos.
- Politicas de acesso por papel.
- Personalizacao de identidade visual.
- Subdominio personalizado.
- Onboarding assistido.
- Treinamento para equipe.
- Suporte prioritario com canal dedicado.
- SLA contratual.
- Contrato de tratamento de dados/DPA.
- Opcao de integracoes sob demanda.

Restricoes:

- Customizacoes fora do escopo devem ser orcadas separadamente.
- SSO, integracoes proprietarias e migracoes complexas devem entrar em proposta.
- O uso de IA em alto volume deve ter limite contratual para preservar margem.

Justificativa de preco:

Enterprise deve ser vendido por valor institucional e reducao de trabalho operacional. O preco inicial de R$ 499/mes evita ancorar contratos institucionais em ticket de professor individual, mas ainda e acessivel para escolas pequenas.

## 6. Matriz completa de funcionalidades

| Funcionalidade | Inicial | Starter | Pro | Enterprise |
|---|---:|---:|---:|---:|
| Professores/colaboradores | 1 | 1 | Ate 3 | A partir de 10 |
| Alunos ativos | 15 | 60 | 250 | A partir de 1.000 |
| Turmas ativas | 1 | 5 | 20 | Uso justo |
| Aulas/cursos publicados | 3 | 20 | 100 | Uso justo |
| Cadastro manual de alunos | Sim | Sim | Sim | Sim |
| Importacao de alunos por CSV | Nao | Nao | Sim | Sim |
| Matriculas em aulas/turmas | Sim | Sim | Sim | Sim |
| Materiais de estudo | Basico | Sim | Sim | Sim |
| Provas/avaliacoes | 2/mes | 20/mes | 100/mes | Uso justo |
| Banco de questoes | Nao | Basico | Sim | Sim |
| Certificados | Nao | Nao | Sim | Sim |
| Analises de codigo/complexidade | 20/mes | 300/mes | 2.000/mes | Negociado |
| Relatorios basicos | Sim | Sim | Sim | Sim |
| Relatorios avancados | Nao | Nao | Sim | Sim |
| Exportacao CSV/XLSX | Nao | Limitada | Sim | Sim |
| Indicadores de risco/evasao | Nao | Nao | Sim | Sim |
| Comunicados para alunos | Nao | Nao | Sim | Sim |
| Controle de permissoes | Nao | Nao | Basico | Avancado |
| Identidade visual | Nao | Nao | Nao | Sim |
| Subdominio personalizado | Nao | Nao | Nao | Sim |
| API/integracoes | Nao | Nao | Nao | Sob proposta |
| Logs administrativos | Nao | Nao | Nao | Sim |
| SLA | Nao | Nao | Nao | Contratual |
| Suporte | Documentacao | Email 2 dias uteis | Prioritario 1 dia util | Canal dedicado |

## 7. Regras de upgrade, downgrade e bloqueio

- Ao exceder alunos ativos no Inicial, permitir manter os alunos existentes, mas bloquear novos cadastros ate upgrade ou arquivamento de alunos.
- Ao exceder turmas/provas/analises, bloquear apenas criacao/execucao nova; nunca apagar dados existentes.
- Downgrade deve manter dados historicos, mas aplicar limites de criacao e acesso a recursos premium.
- Cancelamento deve manter acesso ate o fim do periodo pago.
- Falha de pagamento deve gerar periodo de tolerancia de 7 dias antes de bloqueio de recursos pagos.
- Exportacao de dados essenciais deve continuar disponivel por prazo minimo apos cancelamento, recomendado 30 dias.

## 8. Recomendacoes para Stripe

Criar quatro produtos/precos no Stripe:

- `synthax_inicial`: gratuito, controlado internamente no banco; nao precisa de checkout.
- `synthax_starter_monthly`: R$ 49,00 mensal.
- `synthax_starter_yearly`: R$ 490,00 anual.
- `synthax_pro_monthly`: R$ 129,00 mensal.
- `synthax_pro_yearly`: R$ 1.290,00 anual.
- `synthax_enterprise_monthly`: R$ 499,00 mensal como pacote base, se quiser checkout direto.
- `synthax_enterprise_custom`: contrato manual, sem checkout automatico, recomendado para propostas.

Eventos de webhook recomendados:

- `checkout.session.completed`: ativar assinatura/plano.
- `customer.subscription.created`: registrar assinatura.
- `customer.subscription.updated`: atualizar status, plano, periodo e cancelamento.
- `customer.subscription.deleted`: rebaixar para Inicial ou status cancelado.
- `invoice.payment_succeeded`: renovar acesso.
- `invoice.payment_failed`: marcar inadimplencia e iniciar periodo de tolerancia.

Campos recomendados para uma tabela `subscriptions`:

- `id`
- `user_id`
- `stripe_customer_id`
- `stripe_subscription_id`
- `plan`
- `billing_cycle`
- `status`
- `current_period_start`
- `current_period_end`
- `cancel_at_period_end`
- `trial_end`
- `created_at`
- `updated_at`

Campos recomendados para uma tabela `plan_limits`:

- `plan`
- `max_teachers`
- `max_active_students`
- `max_active_classes`
- `max_published_courses`
- `max_monthly_exams`
- `max_monthly_code_analyses`
- `reports_level`
- `support_level`
- `can_export`
- `can_import_csv`
- `can_use_certificates`
- `can_use_branding`
- `can_use_advanced_permissions`

## 9. Recomendacoes para Supabase e RLS

Como o produto gerencia dados de professores e alunos, a seguranca deve ser tratada como requisito de produto, nao como ajuste posterior.

Tabelas recomendadas para completar o SaaS:

- `organizations`: escolas, cursos ou workspace do professor.
- `organization_members`: professores, colaboradores e coordenadores por organizacao.
- `students`: vinculo do aluno com a organizacao/professor.
- `classes`: turmas criadas pelo professor.
- `class_students`: matriculas do aluno em turma.
- `courses`: cursos/aulas do professor.
- `materials`: materiais por curso/turma.
- `exams`: provas.
- `exam_questions`: questoes de prova.
- `exam_attempts`: tentativas/respostas dos alunos.
- `student_progress`: progresso por aula/curso.
- `subscriptions`: assinatura Stripe.
- `plan_usage`: consumo mensal de analises, provas e outros limites.
- `audit_logs`: eventos administrativos relevantes.

Politicas RLS recomendadas:

- Professor so pode ver alunos vinculados a organizacoes das quais ele e membro.
- Aluno so pode ver seus proprios dados e conteudos das turmas em que esta matriculado.
- Coordenador/owner pode gerenciar membros, turmas, alunos e assinatura da organizacao.
- Insercao de aluno deve validar limite do plano antes de concluir.
- Dados de assinatura devem ser lidos apenas por owner/coordenador e atualizados apenas por service role/webhook.
- Webhooks Stripe devem usar service role no backend, nunca no frontend.
- Logs administrativos devem ser insert-only para aplicacao e leitura restrita a owners/coordenadores.

## 10. Analise de regularidade e riscos

Esta secao nao substitui parecer juridico, mas aponta riscos evidentes para evitar praticas irregulares.

### LGPD

O produto trata dados pessoais de professores e alunos, e possivelmente dados de menores de idade. Portanto:

- Coletar apenas dados necessarios: nome, email, turma, progresso, notas e atividade pedagogica.
- Evitar coletar dados sensiveis, salvo necessidade clara e base legal adequada.
- Informar finalidade de tratamento em Politica de Privacidade.
- Definir claramente controlador e operador em contratos institucionais.
- Permitir acesso, correcao e exclusao/anonimizacao quando aplicavel.
- Ter base legal documentada para tratamento de dados de alunos.
- Para menores, observar regras especificas de criancas/adolescentes e obter autorizacoes apropriadas quando exigido.
- Aplicar RLS e segregacao por organizacao para evitar vazamento entre professores/escolas.

Fonte oficial recomendada para adequacao: https://www.gov.br/anpd/

### Codigo de Defesa do Consumidor

Para vendas diretas a professores pessoa fisica:

- Exibir preco final em real de forma clara.
- Informar renovacao automatica antes da compra.
- Explicar cancelamento e efeitos do downgrade.
- Evitar promessa absoluta como "resultado garantido", "certificado reconhecido pelo mercado" sem lastro ou "acesso vitalicio" em produto recorrente.
- Manter termos de uso, politica de privacidade e politica de reembolso/cancelamento acessiveis.

### Tributacao e nota fiscal

- Definir CNAE/regime tributario com contador.
- Emitir nota fiscal de servico quando aplicavel.
- Enterprise deve ter contrato com escopo, SLA, responsabilidade sobre dados e reajuste.

### Pagamentos

- Nao armazenar dados de cartao no sistema; usar Stripe Checkout/Customer Portal.
- Usar webhooks assinados com `STRIPE_WEBHOOK_SECRET`.
- Nunca expor `STRIPE_SECRET_KEY` no frontend.
- Garantir que mudancas de plano dependam do status real da assinatura no Stripe e no webhook.

## 11. Recomendacao final

Tabela de precos final recomendada para lancamento:

- Inicial: R$ 0/mes.
- Starter: R$ 49/mes ou R$ 490/ano.
- Pro: R$ 129/mes ou R$ 1.290/ano.
- Enterprise: a partir de R$ 499/mes, preferencialmente com contrato anual.

Essa estrutura e adequada porque:

- Permite entrada gratuita sem liberar uso comercial amplo.
- Cria uma oferta acessivel para professor individual.
- Reserva o plano Pro para usuarios que realmente dependem da plataforma.
- Evita precificar por armazenamento em GB.
- Usa limites coerentes com valor operacional: alunos, turmas, provas, relatorios e analises.
- Mantem margem para Stripe, Supabase, suporte, manutencao e impostos.
- Reduz risco juridico ao evitar promessas absolutas e ao exigir politicas claras de dados, pagamento e cancelamento.

