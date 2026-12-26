import { useEffect } from 'react';
import { Lock, Eye, Database, Shield, UserCheck } from 'lucide-react';

const Privacy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-12 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6">
            <Lock className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Política de Privacidade</h1>
          <p className="text-muted-foreground text-lg">
            Última atualização: {new Date().toLocaleDateString('pt-BR')}
          </p>
        </div>

        <div className="bg-card rounded-2xl shadow-lg p-8 md:p-12 space-y-8">
          <section>
            <p className="text-muted-foreground leading-relaxed">
              A AlgoMaster leva sua privacidade a sério. Esta Política de Privacidade explica como coletamos, usamos, divulgamos e protegemos suas informações quando você usa nossa plataforma educacional.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Database className="w-6 h-6 text-primary" />
              1. Informações que Coletamos
            </h2>

            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-lg mb-2">1.1. Informações Fornecidas por Você</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li><strong>Dados de cadastro:</strong> nome, email, senha (criptografada)</li>
                  <li><strong>Dados de perfil:</strong> foto, preferências de aprendizado</li>
                  <li><strong>Dados de pagamento:</strong> processados por terceiros (Stripe)</li>
                  <li><strong>Comunicações:</strong> mensagens, feedbacks, suporte</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-2">1.2. Informações Coletadas Automaticamente</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li><strong>Dados de uso:</strong> páginas visitadas, tempo de sessão, interações</li>
                  <li><strong>Dados técnicos:</strong> endereço IP, navegador, dispositivo, sistema operacional</li>
                  <li><strong>Cookies:</strong> preferências, autenticação, análise (veja nossa Política de Cookies)</li>
                  <li><strong>Progresso:</strong> aulas concluídas, exercícios resolvidos, pontuações</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Eye className="w-6 h-6 text-primary" />
              2. Como Usamos suas Informações
            </h2>

            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
              <li>Fornecer, operar e manter nossa plataforma</li>
              <li>Personalizar sua experiência de aprendizado</li>
              <li>Processar pagamentos e assinaturas</li>
              <li>Enviar atualizações, newsletters e materiais educacionais</li>
              <li>Responder a perguntas e fornecer suporte</li>
              <li>Analisar uso e melhorar nossos serviços</li>
              <li>Detectar e prevenir fraudes e abusos</li>
              <li>Cumprir obrigações legais</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Shield className="w-6 h-6 text-primary" />
              3. Compartilhamento de Informações
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-4">
              Não vendemos suas informações pessoais. Podemos compartilhar dados com:
            </p>

            <div className="space-y-4">
              <div className="bg-muted/50 rounded-lg p-4">
                <h4 className="font-bold mb-2">Provedores de Serviços</h4>
                <p className="text-sm text-muted-foreground">
                  Terceiros que auxiliam em: hospedagem, análise, processamento de pagamentos, email marketing
                </p>
              </div>

              <div className="bg-muted/50 rounded-lg p-4">
                <h4 className="font-bold mb-2">Professores e Administradores</h4>
                <p className="text-sm text-muted-foreground">
                  Seu progresso e desempenho podem ser visíveis para professores em contextos educacionais
                </p>
              </div>

              <div className="bg-muted/50 rounded-lg p-4">
                <h4 className="font-bold mb-2">Conformidade Legal</h4>
                <p className="text-sm text-muted-foreground">
                  Quando exigido por lei ou para proteger nossos direitos e segurança
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Segurança de Dados</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Implementamos medidas de segurança técnicas e organizacionais para proteger suas informações:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
              <li>Criptografia SSL/TLS para transmissão de dados</li>
              <li>Senhas armazenadas com hash bcrypt</li>
              <li>Firewalls e sistemas de detecção de intrusão</li>
              <li>Acesso restrito a dados pessoais</li>
              <li>Backups regulares e recuperação de desastres</li>
              <li>Auditorias de segurança periódicas</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <UserCheck className="w-6 h-6 text-primary" />
              5. Seus Direitos (LGPD)
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-4">
              De acordo com a Lei Geral de Proteção de Dados (LGPD), você tem direito a:
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-muted/30 rounded-lg p-4">
                <h4 className="font-bold mb-2">✓ Acesso</h4>
                <p className="text-sm text-muted-foreground">Solicitar cópia de seus dados</p>
              </div>
              <div className="bg-muted/30 rounded-lg p-4">
                <h4 className="font-bold mb-2">✓ Correção</h4>
                <p className="text-sm text-muted-foreground">Atualizar informações incorretas</p>
              </div>
              <div className="bg-muted/30 rounded-lg p-4">
                <h4 className="font-bold mb-2">✓ Exclusão</h4>
                <p className="text-sm text-muted-foreground">Solicitar remoção de dados</p>
              </div>
              <div className="bg-muted/30 rounded-lg p-4">
                <h4 className="font-bold mb-2">✓ Portabilidade</h4>
                <p className="text-sm text-muted-foreground">Exportar seus dados</p>
              </div>
              <div className="bg-muted/30 rounded-lg p-4">
                <h4 className="font-bold mb-2">✓ Revogação</h4>
                <p className="text-sm text-muted-foreground">Retirar consentimento</p>
              </div>
              <div className="bg-muted/30 rounded-lg p-4">
                <h4 className="font-bold mb-2">✓ Oposição</h4>
                <p className="text-sm text-muted-foreground">Opor-se ao processamento</p>
              </div>
            </div>

            <p className="text-muted-foreground text-sm mt-4">
              Para exercer esses direitos, envie um email para: <strong>privacy@algomaster.com</strong>
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. Retenção de Dados</h2>
            <p className="text-muted-foreground leading-relaxed">
              Retemos suas informações pessoais pelo tempo necessário para fornecer nossos serviços, cumprir obrigações legais, resolver disputas e fazer cumprir nossos acordos. Dados de conta inativa por mais de 3 anos podem ser anonimizados ou excluídos.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">7. Transferência Internacional</h2>
            <p className="text-muted-foreground leading-relaxed">
              Seus dados podem ser transferidos e mantidos em servidores localizados fora do Brasil. Garantimos proteções adequadas de acordo com a LGPD para todas as transferências internacionais.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">8. Privacidade de Menores</h2>
            <p className="text-muted-foreground leading-relaxed">
              Nossa plataforma não é direcionada a menores de 13 anos. Se tomarmos conhecimento de que coletamos dados de menores sem consentimento parental, tomaremos medidas para excluir essas informações.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">9. Alterações nesta Política</h2>
            <p className="text-muted-foreground leading-relaxed">
              Podemos atualizar esta Política de Privacidade periodicamente. Notificaremos sobre alterações significativas por email ou aviso proeminente na plataforma.
            </p>
          </section>

          <section className="bg-primary/5 border-2 border-primary/20 rounded-lg p-6">
            <h3 className="font-bold text-lg mb-3">📧 Entre em Contato</h3>
            <p className="text-muted-foreground text-sm mb-2">
              Para questões sobre privacidade ou para exercer seus direitos:
            </p>
            <div className="space-y-1 text-sm">
              <p><strong>Email:</strong> privacy@algomaster.com</p>
              <p><strong>DPO (Encarregado de Dados):</strong> dpo@algomaster.com</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
