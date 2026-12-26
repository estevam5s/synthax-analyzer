import { useEffect, useState } from 'react';
import '../styles/AlgorithmVisualization.css';

export const AlgorithmVisualization = () => {
  const [activeComplexity, setActiveComplexity] = useState(0);

  const complexities = [
    { name: 'O(1)', color: '#10b981', label: 'Constante', example: 'Array Access' },
    { name: 'O(log log n)', color: '#14b8a6', label: 'Duplo Logarítmica', example: 'Interpolation Search' },
    { name: 'O(log n)', color: '#3b82f6', label: 'Logarítmica', example: 'Binary Search' },
    { name: 'O(√n)', color: '#06b6d4', label: 'Raiz Quadrada', example: 'Prime Check' },
    { name: 'O(n)', color: '#8b5cf6', label: 'Linear', example: 'Linear Search' },
    { name: 'O(n log n)', color: '#f59e0b', label: 'Linearítmica', example: 'Merge Sort' },
    { name: 'O(n log² n)', color: '#f97316', label: 'Linear × Log²', example: 'Convex Hull' },
    { name: 'O(n√n)', color: '#fb923c', label: 'Linear × Raiz', example: 'Block Sort' },
    { name: 'O(n²)', color: '#ef4444', label: 'Quadrática', example: 'Bubble Sort' },
    { name: 'O(n² log n)', color: '#e11d48', label: 'Quadrática × Log', example: 'Closest Pair' },
    { name: 'O(n³)', color: '#dc2626', label: 'Cúbica', example: 'Matrix Multiplication' },
    { name: 'O(2^(n/2))', color: '#b91c1c', label: 'Exp Reduzida', example: 'Meet-in-Middle' },
    { name: 'O(2ⁿ)', color: '#991b1b', label: 'Exponencial', example: 'Fibonacci Recursivo' },
    { name: 'O(n!)', color: '#7f1d1d', label: 'Fatorial', example: 'Traveling Salesman' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveComplexity((prev) => (prev + 1) % complexities.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="algorithm-visualization">
      {/* Gráfico de Complexidade Big O */}
      <div className="complexity-graph">
        <div className="graph-header">
          <div className="graph-title-section">
            <span className="graph-label">Análise de Complexidade</span>
            <span className="graph-sublabel">Big O Notation</span>
          </div>
        </div>
        <svg viewBox="0 0 300 220" className="graph-svg">
          {/* Grid de fundo */}
          <defs>
            {complexities.map((_, idx) => (
              <linearGradient key={`gradient${idx + 1}`} id={`gradient${idx + 1}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={complexities[idx].color} stopOpacity="0.4"/>
                <stop offset="100%" stopColor={complexities[idx].color} stopOpacity="0.05"/>
              </linearGradient>
            ))}

            {/* Filtro de brilho */}
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Linhas de grade */}
          <g opacity="0.1">
            <line x1="30" y1="50" x2="270" y2="50" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2,2"/>
            <line x1="30" y1="90" x2="270" y2="90" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2,2"/>
            <line x1="30" y1="130" x2="270" y2="130" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2,2"/>
            <line x1="80" y1="20" x2="80" y2="190" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2,2"/>
            <line x1="150" y1="20" x2="150" y2="190" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2,2"/>
            <line x1="220" y1="20" x2="220" y2="190" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2,2"/>
          </g>

          {/* Eixos principais */}
          <line x1="30" y1="190" x2="275" y2="190" stroke="currentColor" strokeWidth="2" opacity="0.3"/>
          <line x1="30" y1="20" x2="30" y2="190" stroke="currentColor" strokeWidth="2" opacity="0.3"/>

          {/* Setas dos eixos */}
          <polygon points="275,190 270,187 270,193" fill="currentColor" opacity="0.3"/>
          <polygon points="30,20 27,25 33,25" fill="currentColor" opacity="0.3"/>

          {/* Curvas de Complexidade */}
          {/* O(1) - Constante */}
          <path
            d="M 30 165 L 270 165"
            stroke={complexities[0].color}
            strokeWidth="2.5"
            fill="none"
            className={activeComplexity === 0 ? 'curve-active' : 'curve-inactive'}
            filter={activeComplexity === 0 ? 'url(#glow)' : ''}
          />

          {/* O(log log n) - Duplo Logarítmica */}
          <path
            d="M 30 185 Q 80 155, 150 145 Q 210 140, 270 138"
            stroke={complexities[1].color}
            strokeWidth="2.5"
            fill="none"
            className={activeComplexity === 1 ? 'curve-active' : 'curve-inactive'}
            filter={activeComplexity === 1 ? 'url(#glow)' : ''}
          />

          {/* O(log n) - Logarítmica */}
          <path
            d="M 30 185 Q 60 145, 100 120 Q 150 100, 220 85 T 270 75"
            stroke={complexities[2].color}
            strokeWidth="2.5"
            fill="none"
            className={activeComplexity === 2 ? 'curve-active' : 'curve-inactive'}
            filter={activeComplexity === 2 ? 'url(#glow)' : ''}
          />

          {/* O(√n) - Raiz Quadrada */}
          <path
            d="M 30 185 Q 70 155, 120 130 Q 180 110, 240 95 L 270 90"
            stroke={complexities[3].color}
            strokeWidth="2.5"
            fill="none"
            className={activeComplexity === 3 ? 'curve-active' : 'curve-inactive'}
            filter={activeComplexity === 3 ? 'url(#glow)' : ''}
          />

          {/* O(n) - Linear */}
          <path
            d="M 30 185 L 270 50"
            stroke={complexities[4].color}
            strokeWidth="2.5"
            fill="none"
            className={activeComplexity === 4 ? 'curve-active' : 'curve-inactive'}
            filter={activeComplexity === 4 ? 'url(#glow)' : ''}
          />

          {/* O(n log n) - Linearítmica */}
          <path
            d="M 30 185 Q 80 145, 130 110 Q 180 75, 230 45 L 270 35"
            stroke={complexities[5].color}
            strokeWidth="2.5"
            fill="none"
            className={activeComplexity === 5 ? 'curve-active' : 'curve-inactive'}
            filter={activeComplexity === 5 ? 'url(#glow)' : ''}
          />

          {/* O(n log² n) - Linear × Log² */}
          <path
            d="M 30 185 Q 75 140, 120 105 Q 170 70, 220 40 L 270 30"
            stroke={complexities[6].color}
            strokeWidth="2.5"
            fill="none"
            className={activeComplexity === 6 ? 'curve-active' : 'curve-inactive'}
            filter={activeComplexity === 6 ? 'url(#glow)' : ''}
          />

          {/* O(n√n) - Linear × Raiz */}
          <path
            d="M 30 185 Q 70 150, 110 115 Q 150 80, 190 50 Q 230 30, 270 25"
            stroke={complexities[7].color}
            strokeWidth="2.5"
            fill="none"
            className={activeComplexity === 7 ? 'curve-active' : 'curve-inactive'}
            filter={activeComplexity === 7 ? 'url(#glow)' : ''}
          />

          {/* O(n²) - Quadrática */}
          <path
            d="M 30 185 Q 60 165, 90 135 Q 120 100, 150 70 Q 180 45, 210 30 Q 240 22, 270 20"
            stroke={complexities[8].color}
            strokeWidth="2.5"
            fill="none"
            className={activeComplexity === 8 ? 'curve-active' : 'curve-inactive'}
            filter={activeComplexity === 8 ? 'url(#glow)' : ''}
          />

          {/* O(n² log n) - Quadrática × Log */}
          <path
            d="M 30 185 Q 55 155, 80 120 Q 105 80, 130 50 Q 155 28, 180 20 Q 205 16, 230 14 L 270 13"
            stroke={complexities[9].color}
            strokeWidth="2.5"
            fill="none"
            className={activeComplexity === 9 ? 'curve-active' : 'curve-inactive'}
            filter={activeComplexity === 9 ? 'url(#glow)' : ''}
          />

          {/* O(n³) - Cúbica */}
          <path
            d="M 30 185 Q 50 160, 70 125 Q 90 85, 110 55 Q 130 32, 150 22 Q 170 17, 190 15 L 270 15"
            stroke={complexities[10].color}
            strokeWidth="2.5"
            fill="none"
            className={activeComplexity === 10 ? 'curve-active' : 'curve-inactive'}
            filter={activeComplexity === 10 ? 'url(#glow)' : ''}
          />

          {/* O(2^(n/2)) - Exponencial Reduzida */}
          <path
            d="M 30 185 Q 45 170, 60 150 Q 75 125, 90 95 Q 105 65, 120 42 Q 135 26, 150 19 L 180 14 L 270 11"
            stroke={complexities[11].color}
            strokeWidth="2.5"
            fill="none"
            className={activeComplexity === 11 ? 'curve-active' : 'curve-inactive'}
            filter={activeComplexity === 11 ? 'url(#glow)' : ''}
          />

          {/* O(2^n) - Exponencial */}
          <path
            d="M 30 185 Q 40 175, 50 160 Q 60 140, 70 110 Q 80 75, 90 45 Q 100 25, 110 18 L 130 15 L 270 12"
            stroke={complexities[12].color}
            strokeWidth="2.5"
            fill="none"
            className={activeComplexity === 12 ? 'curve-active' : 'curve-inactive'}
            filter={activeComplexity === 12 ? 'url(#glow)' : ''}
          />

          {/* O(n!) - Fatorial */}
          <path
            d="M 30 185 Q 35 180, 40 170 Q 45 155, 50 130 Q 55 95, 60 60 Q 65 30, 70 20 L 80 15 L 100 12 L 270 10"
            stroke={complexities[13].color}
            strokeWidth="2.5"
            fill="none"
            className={activeComplexity === 13 ? 'curve-active' : 'curve-inactive'}
            filter={activeComplexity === 13 ? 'url(#glow)' : ''}
          />

          {/* Labels dos eixos */}
          <text x="265" y="210" fontSize="11" fontWeight="600" fill="currentColor" opacity="0.6">Input (n)</text>
          <text x="8" y="18" fontSize="11" fontWeight="600" fill="currentColor" opacity="0.6">Tempo</text>
        </svg>

        <div className="complexity-info-card">
          <div className="active-complexity-display">
            <div className="complexity-name-large" style={{ color: complexities[activeComplexity].color }}>
              {complexities[activeComplexity].name}
            </div>
            <div className="complexity-label-text">{complexities[activeComplexity].label}</div>
            <div className="complexity-example">
              <span className="example-label">Exemplo:</span> {complexities[activeComplexity].example}
            </div>
          </div>
        </div>

        <div className="complexity-indicators">
          {complexities.map((comp, index) => (
            <div
              key={comp.name}
              className={`complexity-badge ${activeComplexity === index ? 'active' : ''}`}
              style={{ '--badge-color': comp.color } as any}
              onClick={() => setActiveComplexity(index)}
            >
              <span className="complexity-name">{comp.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Partículas de Fundo */}
      <div className="bg-particles">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>
    </div>
  );
};
