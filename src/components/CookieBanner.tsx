import { useState } from 'react';
import { useCookieConsent } from '@/contexts/CookieConsentContext';
import { Cookie, Check, X, Settings, Shield, BarChart3, Sliders } from 'lucide-react';
import { Button } from '@/components/ui/button';
import '../styles/CookieBanner.css';

export const CookieBanner = () => {
  const { showBanner, acceptAll, acceptNecessary, setCustomPreferences, closeBanner } = useCookieConsent();
  const [showCustomize, setShowCustomize] = useState(false);
  const [customPrefs, setCustomPrefs] = useState({
    necessary: true,
    functional: true,
    analytics: true,
  });

  if (!showBanner) return null;

  const handleCustomSave = () => {
    setCustomPreferences(customPrefs);
    setShowCustomize(false);
  };

  return (
    <>
      <div className="cookie-banner-overlay" onClick={closeBanner}></div>
      <div className="cookie-banner">
        {!showCustomize ? (
          // Vista Principal
          <div className="cookie-banner-content">
            <div className="cookie-banner-header">
              <div className="cookie-banner-icon">
                <Cookie className="w-6 h-6" />
              </div>
              <div className="cookie-banner-title">
                <h3>Nós valorizamos sua privacidade</h3>
                <p className="cookie-banner-subtitle">
                  Usamos cookies para melhorar sua experiência, personalizar conteúdo e analisar o tráfego
                </p>
              </div>
            </div>

            <div className="cookie-banner-body">
              <div className="cookie-types-preview">
                <div className="cookie-type-chip">
                  <Shield className="w-4 h-4" />
                  <span>Essenciais</span>
                </div>
                <div className="cookie-type-chip">
                  <Sliders className="w-4 h-4" />
                  <span>Funcionais</span>
                </div>
                <div className="cookie-type-chip">
                  <BarChart3 className="w-4 h-4" />
                  <span>Analíticos</span>
                </div>
              </div>

              <p className="cookie-banner-description">
                Ao clicar em "<strong>Aceitar Todos</strong>", você concorda com o armazenamento de cookies em seu dispositivo.
                Saiba mais em nossa <a href="/cookies" className="cookie-link">Política de Cookies</a>.
              </p>
            </div>

            <div className="cookie-banner-actions">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowCustomize(true)}
                className="cookie-btn-customize"
              >
                <Settings className="w-4 h-4" />
                Personalizar
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={acceptNecessary}
                className="cookie-btn-necessary"
              >
                Apenas Essenciais
              </Button>
              <Button
                size="sm"
                onClick={acceptAll}
                className="cookie-btn-accept"
              >
                <Check className="w-4 h-4" />
                Aceitar Todos
              </Button>
            </div>
          </div>
        ) : (
          // Vista de Personalização
          <div className="cookie-banner-customize">
            <div className="cookie-customize-header">
              <h3>Personalize suas Preferências</h3>
              <button onClick={() => setShowCustomize(false)} className="cookie-close-btn">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="cookie-customize-body">
              {/* Cookies Essenciais */}
              <div className="cookie-preference-item">
                <div className="cookie-preference-header">
                  <div className="cookie-preference-info">
                    <div className="cookie-preference-icon essential">
                      <Shield className="w-5 h-5" />
                    </div>
                    <div>
                      <h4>Cookies Essenciais</h4>
                      <p className="cookie-preference-desc">
                        Necessários para o funcionamento básico do site. Não podem ser desativados.
                      </p>
                    </div>
                  </div>
                  <div className="cookie-toggle">
                    <input type="checkbox" checked disabled />
                    <span className="cookie-toggle-label">Sempre ativo</span>
                  </div>
                </div>
                <div className="cookie-preference-details">
                  <small>Exemplos: autenticação, sessão, segurança</small>
                </div>
              </div>

              {/* Cookies Funcionais */}
              <div className="cookie-preference-item">
                <div className="cookie-preference-header">
                  <div className="cookie-preference-info">
                    <div className="cookie-preference-icon functional">
                      <Sliders className="w-5 h-5" />
                    </div>
                    <div>
                      <h4>Cookies Funcionais</h4>
                      <p className="cookie-preference-desc">
                        Permitem recursos aprimorados e personalização (tema, idioma, etc.)
                      </p>
                    </div>
                  </div>
                  <div className="cookie-toggle">
                    <label className="cookie-switch">
                      <input
                        type="checkbox"
                        checked={customPrefs.functional}
                        onChange={(e) => setCustomPrefs({ ...customPrefs, functional: e.target.checked })}
                      />
                      <span className="cookie-switch-slider"></span>
                    </label>
                  </div>
                </div>
                <div className="cookie-preference-details">
                  <small>Exemplos: preferências de tema, histórico do AlgoBot</small>
                </div>
              </div>

              {/* Cookies Analíticos */}
              <div className="cookie-preference-item">
                <div className="cookie-preference-header">
                  <div className="cookie-preference-info">
                    <div className="cookie-preference-icon analytics">
                      <BarChart3 className="w-5 h-5" />
                    </div>
                    <div>
                      <h4>Cookies Analíticos</h4>
                      <p className="cookie-preference-desc">
                        Ajudam-nos a entender como você usa o site para melhorar a experiência
                      </p>
                    </div>
                  </div>
                  <div className="cookie-toggle">
                    <label className="cookie-switch">
                      <input
                        type="checkbox"
                        checked={customPrefs.analytics}
                        onChange={(e) => setCustomPrefs({ ...customPrefs, analytics: e.target.checked })}
                      />
                      <span className="cookie-switch-slider"></span>
                    </label>
                  </div>
                </div>
                <div className="cookie-preference-details">
                  <small>Exemplos: Google Analytics, métricas de uso</small>
                </div>
              </div>
            </div>

            <div className="cookie-customize-actions">
              <Button variant="outline" onClick={() => setShowCustomize(false)}>
                Cancelar
              </Button>
              <Button onClick={handleCustomSave}>
                <Check className="w-4 h-4" />
                Salvar Preferências
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
