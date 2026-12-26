import { useEffect } from 'react';
import { Scale, Shield, AlertCircle } from 'lucide-react';

const TermsOfService = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-12 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6">
            <Scale className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Termos de Uso</h1>
          <p className="text-muted-foreground text-lg">
            Última atualização: {new Date().toLocaleDateString('pt-BR')}
          </p>
        </div>

        <div className="bg-card rounded-2xl shadow-lg p-8 md:p-12 space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Shield className="w-6 h-6 text-primary" />
              1. Aceitação dos Termos
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Ao acessar e usar a plataforma AlgoMaster, você concorda em cumprir e estar vinculado aos seguintes termos e condições de uso. Se você não concordar com qualquer parte destes termos, não deve usar nossa plataforma.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. Descrição do Serviço</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              AlgoMaster é uma plataforma educacional dedicada ao ensino de algoritmos e complexidade computacional. Oferecemos:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
              <li>Aulas interativas sobre algoritmos e estruturas de dados</li>
              <li>Análise de complexidade computacional (Big O)</li>
              <li>Exercícios práticos e desafios de programação</li>
              <li>Chatbot especializado (AlgoBot) para auxílio em tempo real</li>
              <li>Dashboards para professores e alunos</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. Conta de Usuário</h2>
            <div className="space-y-4 text-muted-foreground">
              <p className="leading-relaxed">
                <strong>3.1. Registro:</strong> Para acessar certas funcionalidades, você deve criar uma conta fornecendo informações precisas e completas.
              </p>
              <p className="leading-relaxed">
                <strong>3.2. Responsabilidade:</strong> Você é responsável por manter a confidencialidade de sua senha e por todas as atividades que ocorram em sua conta.
              </p>
              <p className="leading-relaxed">
                <strong>3.3. Segurança:</strong> Notifique-nos imediatamente sobre qualquer uso não autorizado de sua conta.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Uso Aceitável</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Você concorda em NÃO:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
              <li>Usar a plataforma para fins ilegais ou não autorizados</li>
              <li>Tentar obter acesso não autorizado a sistemas ou redes</li>
              <li>Copiar, distribuir ou modificar qualquer conteúdo sem permissão</li>
              <li>Interferir ou interromper a integridade ou desempenho da plataforma</li>
              <li>Compartilhar credenciais de acesso com terceiros</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Propriedade Intelectual</h2>
            <p className="text-muted-foreground leading-relaxed">
              Todo o conteúdo disponível na plataforma, incluindo mas não limitado a textos, gráficos, logos, ícones, imagens, código-fonte e software, é propriedade da AlgoMaster e está protegido pelas leis de direitos autorais e propriedade intelectual.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. Pagamentos e Assinaturas</h2>
            <div className="space-y-4 text-muted-foreground">
              <p className="leading-relaxed">
                <strong>6.1. Planos:</strong> Oferecemos diferentes planos de assinatura conforme descrito em nossa página de preços.
              </p>
              <p className="leading-relaxed">
                <strong>6.2. Pagamento:</strong> Os pagamentos são processados através de provedores de pagamento terceirizados seguros.
              </p>
              <p className="leading-relaxed">
                <strong>6.3. Reembolsos:</strong> Política de reembolso disponível mediante solicitação dentro de 7 dias após a compra.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">7. Limitação de Responsabilidade</h2>
            <p className="text-muted-foreground leading-relaxed">
              A AlgoMaster não se responsabiliza por quaisquer danos diretos, indiretos, incidentais, consequenciais ou punitivos decorrentes do uso ou incapacidade de usar nossos serviços.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">8. Modificações dos Termos</h2>
            <p className="text-muted-foreground leading-relaxed">
              Reservamo-nos o direito de modificar estes termos a qualquer momento. As alterações entrarão em vigor imediatamente após a publicação na plataforma. O uso continuado após tais alterações constituirá sua aceitação dos novos termos.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">9. Rescisão</h2>
            <p className="text-muted-foreground leading-relaxed">
              Podemos suspender ou encerrar sua conta e acesso à plataforma, a nosso exclusivo critério, sem aviso prévio, por conduta que acreditamos violar estes Termos ou ser prejudicial à AlgoMaster ou outros usuários.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">10. Lei Aplicável</h2>
            <p className="text-muted-foreground leading-relaxed">
              Estes Termos serão regidos e interpretados de acordo com as leis do Brasil, sem considerar suas disposições sobre conflitos de leis.
            </p>
          </section>

          <section className="bg-muted/50 rounded-lg p-6">
            <div className="flex gap-3">
              <AlertCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold mb-2">Contato</h3>
                <p className="text-muted-foreground text-sm">
                  Se você tiver dúvidas sobre estes Termos de Uso, entre em contato conosco através do email: <strong>legal@algomaster.com</strong>
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
