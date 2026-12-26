import { useEffect, useState } from 'react';
import { Brain } from 'lucide-react';
import '../styles/SplashScreen.css';

const codeLines = [
  'const algorithm = new AlgoMaster();',
  'algorithm.initialize();',
  'Loading components...',
  'Compiling knowledge base...',
  'Optimizing performance...',
  'Ready to code! 🚀',
];

export const SplashScreen = ({ onLoadComplete }: { onLoadComplete: () => void }) => {
  const [currentLine, setCurrentLine] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Simular progresso de carregamento
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    // Animação das linhas de código
    const lineInterval = setInterval(() => {
      setCurrentLine((prev) => {
        if (prev >= codeLines.length - 1) {
          clearInterval(lineInterval);
          return prev;
        }
        return prev + 1;
      });
    }, 400);

    return () => {
      clearInterval(progressInterval);
      clearInterval(lineInterval);
    };
  }, []);

  useEffect(() => {
    if (progress === 100) {
      setTimeout(() => {
        setIsExiting(true);
        setTimeout(onLoadComplete, 600);
      }, 500);
    }
  }, [progress, onLoadComplete]);

  return (
    <div className={`splash-screen ${isExiting ? 'splash-exit' : ''}`}>
      <div className="splash-content">
        {/* Logo animado */}
        <div className="splash-logo-container">
          <div className="splash-logo-ring"></div>
          <div className="splash-logo-ring-2"></div>
          <Brain className="splash-logo" />
        </div>

        {/* Nome da aplicação */}
        <h1 className="splash-title">
          <span className="splash-title-code">&lt;</span>
          AlgoMaster
          <span className="splash-title-code">/&gt;</span>
        </h1>

        {/* Console de código */}
        <div className="splash-console">
          <div className="splash-console-header">
            <div className="splash-console-dots">
              <span className="dot dot-red"></span>
              <span className="dot dot-yellow"></span>
              <span className="dot dot-green"></span>
            </div>
            <span className="splash-console-title">terminal.sh</span>
          </div>
          <div className="splash-console-body">
            {codeLines.slice(0, currentLine + 1).map((line, index) => (
              <div key={index} className="splash-code-line">
                <span className="splash-line-number">{index + 1}</span>
                <span className="splash-line-content">
                  {line}
                  {index === currentLine && <span className="splash-cursor">|</span>}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Barra de progresso */}
        <div className="splash-progress-container">
          <div className="splash-progress-bar">
            <div
              className="splash-progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="splash-progress-text">{progress}%</div>
        </div>

        {/* Efeito de partículas de código */}
        <div className="splash-particles">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="splash-particle" style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}>
              {['{}', '[]', '()', '<>', '//', '==', '=>', '&&'][Math.floor(Math.random() * 8)]}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
