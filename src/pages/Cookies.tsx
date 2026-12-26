import { useEffect } from 'react';
import { Cookie, Settings, BarChart, Shield, Info } from 'lucide-react';

const Cookies = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-12 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6">
            <Cookie className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Política de Cookies</h1>
          <p className="text-muted-foreground text-lg">
            Última atualização: {new Date().toLocaleDateString('pt-BR')}
          </p>
        </div>

        <div className="bg-card rounded-2xl shadow-lg p-8 md:p-12 space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Info className="w-6 h-6 text-primary" />
              O que são Cookies?
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Cookies são pequenos arquivos de texto armazenados em seu dispositivo quando você visita um site. Eles permitem que o site "lembre" de suas ações e preferências (como login, idioma, tema) ao longo do tempo, para que você não precise reinseri-las sempre que retornar ao site ou navegar entre páginas.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Como Usamos Cookies</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Na AlgoMaster, utilizamos cookies para melhorar sua experiência, personalizar conteúdo, analisar o tráfego e fornecer funcionalidades essenciais.
            </p>

            <div className="space-y-6">
              {/* Cookies Essenciais */}
              <div className="bg-muted/50 rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Shield className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-2">1. Cookies Essenciais (Necessários)</h3>
                    <p className="text-muted-foreground text-sm mb-3">
                      Estes cookies são estritamente necessários para o funcionamento do site. Sem eles, partes do site não funcionarão corretamente.
                    </p>
                    <div className="bg-background/50 rounded p-3">
                      <p className="text-sm font-semibold mb-2">Exemplos:</p>
                      <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                        <li><code className="bg-muted px-2 py-1 rounded">auth_token</code> - Mantém você logado</li>
                        <li><code className="bg-muted px-2 py-1 rounded">session_id</code> - Identifica sua sessão</li>
                        <li><code className="bg-muted px-2 py-1 rounded">csrf_token</code> - Proteção contra ataques CSRF</li>
                      </ul>
                      <p className="text-xs mt-2 text-muted-foreground">
                        <strong>Duração:</strong> Sessão ou até 30 dias | <strong>Pode desabilitar:</strong> ❌ Não
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cookies de Preferências */}
              <div className="bg-muted/50 rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Settings className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-2">2. Cookies de Preferências (Funcionais)</h3>
                    <p className="text-muted-foreground text-sm mb-3">
                      Permitem que o site lembre suas escolhas e forneça recursos aprimorados e personalizados.
                    </p>
                    <div className="bg-background/50 rounded p-3">
                      <p className="text-sm font-semibold mb-2">Exemplos:</p>
                      <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                        <li><code className="bg-muted px-2 py-1 rounded">theme</code> - Salva seu tema (Light/Dracula)</li>
                        <li><code className="bg-muted px-2 py-1 rounded">language</code> - Idioma preferido</li>
                        <li><code className="bg-muted px-2 py-1 rounded">algobot_conversations</code> - Histórico do chatbot</li>
                        <li><code className="bg-muted px-2 py-1 rounded">hasInitiallyLoaded</code> - Controle de splash screen</li>
                      </ul>
                      <p className="text-xs mt-2 text-muted-foreground">
                        <strong>Duração:</strong> Até 1 ano | <strong>Pode desabilitar:</strong> ✅ Sim
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cookies de Análise */}
              <div className="bg-muted/50 rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <BarChart className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-2">3. Cookies de Análise (Desempenho)</h3>
                    <p className="text-muted-foreground text-sm mb-3">
                      Coletam informações sobre como você usa o site, permitindo-nos melhorar o desempenho e a experiência.
                    </p>
                    <div className="bg-background/50 rounded p-3">
                      <p className="text-sm font-semibold mb-2">Exemplos:</p>
                      <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                        <li><code className="bg-muted px-2 py-1 rounded">_ga</code> - Google Analytics (identificação)</li>
                        <li><code className="bg-muted px-2 py-1 rounded">_gid</code> - Google Analytics (sessão)</li>
                        <li><code className="bg-muted px-2 py-1 rounded">_gat</code> - Google Analytics (throttling)</li>
                      </ul>
                      <p className="text-xs mt-2 text-muted-foreground">
                        <strong>Duração:</strong> 1 dia a 2 anos | <strong>Pode desabilitar:</strong> ✅ Sim
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Cookies de Terceiros</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Utilizamos serviços de terceiros que podem definir seus próprios cookies:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="border rounded-lg p-4">
                <h4 className="font-bold mb-2">🔐 Supabase (Autenticação)</h4>
                <p className="text-sm text-muted-foreground">Cookies de autenticação e sessão</p>
              </div>
              <div className="border rounded-lg p-4">
                <h4 className="font-bold mb-2">📊 Google Analytics</h4>
                <p className="text-sm text-muted-foreground">Análise de tráfego e comportamento</p>
              </div>
              <div className="border rounded-lg p-4">
                <h4 className="font-bold mb-2">💳 Stripe</h4>
                <p className="text-sm text-muted-foreground">Processamento de pagamentos</p>
              </div>
              <div className="border rounded-lg p-4">
                <h4 className="font-bold mb-2">☁️ Cloudflare</h4>
                <p className="text-sm text-muted-foreground">CDN e proteção DDoS</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Local Storage e Session Storage</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Além de cookies, também utilizamos armazenamento local do navegador:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
              <li><strong>localStorage:</strong> Tema do usuário, conversas do AlgoBot, preferências</li>
              <li><strong>sessionStorage:</strong> Estado da aplicação, controle de splash screen</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Como Gerenciar Cookies</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Você tem controle total sobre os cookies. Pode gerenciá-los de várias maneiras:
            </p>

            <div className="space-y-4">
              <div className="bg-muted/30 rounded-lg p-4">
                <h4 className="font-bold mb-2">🌐 Configurações do Navegador</h4>
                <p className="text-sm text-muted-foreground mb-2">
                  A maioria dos navegadores permite controlar cookies através das configurações:
                </p>
                <ul className="text-sm text-muted-foreground space-y-1 ml-4 list-disc list-inside">
                  <li><strong>Chrome:</strong> Configurações → Privacidade e segurança → Cookies</li>
                  <li><strong>Firefox:</strong> Configurações → Privacidade e Segurança</li>
                  <li><strong>Safari:</strong> Preferências → Privacidade</li>
                  <li><strong>Edge:</strong> Configurações → Cookies e permissões de site</li>
                </ul>
              </div>

              <div className="bg-muted/30 rounded-lg p-4">
                <h4 className="font-bold mb-2">🔧 Ferramentas de Opt-Out</h4>
                <ul className="text-sm text-muted-foreground space-y-1 ml-4 list-disc list-inside">
                  <li>Google Analytics Opt-out: <a href="https://tools.google.com/dlpage/gaoptout" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Browser Add-on</a></li>
                  <li>Configurações de privacidade do navegador</li>
                </ul>
              </div>
            </div>

            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mt-4">
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                ⚠️ <strong>Atenção:</strong> Desabilitar cookies essenciais pode afetar a funcionalidade do site e impedir o acesso a certas áreas.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Atualizações desta Política</h2>
            <p className="text-muted-foreground leading-relaxed">
              Podemos atualizar esta Política de Cookies periodicamente para refletir mudanças em nossas práticas ou por outras razões operacionais, legais ou regulatórias. Verifique regularmente esta página para se manter informado.
            </p>
          </section>

          <section className="bg-primary/5 border-2 border-primary/20 rounded-lg p-6">
            <h3 className="font-bold text-lg mb-3">📬 Perguntas sobre Cookies?</h3>
            <p className="text-muted-foreground text-sm">
              Se você tiver dúvidas sobre como usamos cookies, entre em contato:
              <br />
              <strong>Email:</strong> privacy@algomaster.com
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Cookies;
