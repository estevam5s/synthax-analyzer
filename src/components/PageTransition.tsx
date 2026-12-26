import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import '../styles/PageTransition.css';

const loadingMessages = [
  'Compiling code...',
  'Loading modules...',
  'Initializing components...',
  'Optimizing algorithms...',
  'Rendering UI...',
  'Almost there...',
];

export const PageTransition = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [message, setMessage] = useState('');
  const [displayLocation, setDisplayLocation] = useState(location);

  useEffect(() => {
    if (location !== displayLocation) {
      // Início da transição
      setIsTransitioning(true);
      setMessage(loadingMessages[Math.floor(Math.random() * loadingMessages.length)]);

      // Aguardar animação de saída
      const timer = setTimeout(() => {
        setDisplayLocation(location);

        // Aguardar um pouco antes de remover a transição
        setTimeout(() => {
          setIsTransitioning(false);
        }, 100);
      }, 400);

      return () => clearTimeout(timer);
    }
  }, [location, displayLocation]);

  return (
    <>
      {isTransitioning && (
        <div className="page-transition-overlay">
          <div className="page-transition-content">
            {/* Animação de código sendo digitado */}
            <div className="transition-code-container">
              <div className="transition-code-line">
                <span className="transition-bracket">{'{'}</span>
              </div>
              <div className="transition-code-line transition-indent">
                <span className="transition-keyword">const</span>
                <span className="transition-variable"> page</span>
                <span className="transition-operator"> = </span>
                <span className="transition-string">"{location.pathname}"</span>
                <span className="transition-semicolon">;</span>
              </div>
              <div className="transition-code-line transition-indent">
                <span className="transition-keyword">await</span>
                <span className="transition-function"> loadPage</span>
                <span className="transition-bracket">(</span>
                <span className="transition-variable">page</span>
                <span className="transition-bracket">)</span>
                <span className="transition-semicolon">;</span>
              </div>
              <div className="transition-code-line">
                <span className="transition-bracket">{'}'}</span>
              </div>
            </div>

            {/* Mensagem de carregamento */}
            <div className="transition-message">
              <span className="transition-message-text">{message}</span>
              <span className="transition-dots">
                <span className="transition-dot">.</span>
                <span className="transition-dot">.</span>
                <span className="transition-dot">.</span>
              </span>
            </div>

            {/* Barra de progresso animada */}
            <div className="transition-progress-bar">
              <div className="transition-progress-fill"></div>
            </div>

            {/* Símbolos de código flutuando */}
            <div className="transition-symbols">
              {['<', '>', '{', '}', '[', ']', '(', ')'].map((symbol, index) => (
                <div
                  key={index}
                  className="transition-symbol"
                  style={{
                    left: `${10 + index * 12}%`,
                    animationDelay: `${index * 0.1}s`,
                  }}
                >
                  {symbol}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div
        className={`page-content ${isTransitioning ? 'page-content-exit' : 'page-content-enter'}`}
        key={displayLocation.pathname}
      >
        {children}
      </div>
    </>
  );
};
