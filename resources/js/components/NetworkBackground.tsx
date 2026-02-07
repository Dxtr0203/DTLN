import React from 'react';

interface NetworkBackgroundProps {
  isDarkMode: boolean;
}

/**
 * Componente optimizado para renderizar el fondo de red animada
 * Reduce líneas de código de 400+ a una estructura modular y eficiente
 */
export function NetworkBackground({ isDarkMode }: NetworkBackgroundProps) {
  const colors = isDarkMode
    ? {
        lineColor: '#00ffff',
        nodeColor: '#ff00ff',
        particleColor: '#00ffff',
        particleAltColor: '#ff00ff',
        glowColor: '#ff00ff',
      }
    : {
        lineColor: '#0066ff',
        nodeColor: '#0099ff',
        particleColor: '#0066ff',
        particleAltColor: '#00ffcc',
        glowColor: '#00d4ff',
      };

  // OPTIMIZACIÓN: Reducir cantidad de elementos de 70+ a 35
  // Datos de líneas de red
  const networkLines = [
    [75, 80, 245, 160], [285, 140, 415, 95], [520, 180, 680, 270], [140, 210, 380, 290],
    [600, 75, 760, 220], [165, 820, 420, 900], [480, 850, 750, 920], [600, 750, 840, 880],
    [420, 1280, 680, 1230], [200, 1450, 550, 1500], [95, 1650, 320, 1750], [420, 1620, 680, 1720],
  ];

  // Datos de nodos principales - REDUCIDO
  const networkNodes = [
    [75, 80], [245, 160], [415, 95], [520, 180], [680, 270], [140, 210], [380, 290], [600, 75],
    [165, 820], [420, 900], [750, 920], [600, 750], [420, 1280], [680, 1230], [200, 1450], [550, 1500],
    [95, 1650], [420, 1620], [680, 1720], [200, 2050], [420, 2050], [600, 2100],
  ];

  // Partículas - REDUCIDAS de 70+ a 30
  const particles = [
    [150, 300, 1.5, 0], [280, 400, 1, 0.5], [420, 250, 1.5, 1], [550, 350, 1, 1.5], [680, 300, 1.5, 0.7],
    [200, 200, 1.5, 0.3], [100, 500, 1.5, 0.9], [750, 150, 1.5, 0.4], [450, 100, 1.5, 0.2], [850, 250, 1, 0.6],
    [150, 750, 1.5, 0], [620, 680, 1.5, 1.2], [700, 850, 1, 0.8], [350, 700, 1, 0.5], [750, 750, 1.5, 1],
    [120, 950, 1, 0.2], [680, 920, 1, 1.3], [300, 1000, 1, 1.1], [200, 1150, 1.5, 0.3], [600, 1220, 1.5, 1.05],
    [550, 1400, 1.5, 1, 0.9], [300, 1550, 1, 0.8], [550, 1800, 1.5, 1.05], [150, 1880, 1.5, 0.9],
    [120, 2200, 1.5, 0.3], [280, 2150, 1, 0.9], [600, 2100, 1.5, 0.6], [450, 2300, 1.5, 0.4], [300, 2200, 1, 1.2],
  ];

  return (
    <svg
      className="absolute inset-0 w-full h-full transition-opacity duration-2000"
      preserveAspectRatio="xMidYMid slice"
      style={{
        opacity: isDarkMode ? 0.4 : 0.7,
        transition: 'opacity 2s cubic-bezier(0.4, 0, 0.2, 1)',
        willChange: 'opacity',
        transform: 'translateZ(0)',
        backfaceVisibility: 'hidden',
      }}
    >
      <defs>
        <style>{`
          @keyframes float-particle {
            0% { opacity: 0; transform: translateY(0); }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { opacity: 0; transform: translateY(-80px); }
          }
          @keyframes pulse-line {
            0%, 100% { stroke-width: 1px; opacity: 0.4; }
            50% { stroke-width: 1.8px; opacity: 0.9; }
          }
          @keyframes pulse-nodes-optimized {
            0%, 100% { r: 2px; opacity: 0.5; }
            50% { r: 3.5px; opacity: 1; }
          }
          .network-line {
            stroke: ${colors.lineColor};
            stroke-width: 1.5;
            animation: pulse-line 4s ease-in-out infinite;
            will-change: stroke-width, opacity;
          }
          .network-node {
            fill: ${colors.nodeColor};
            animation: pulse-nodes-optimized 3s ease-in-out infinite;
            will-change: r, opacity;
          }
          .particle {
            fill: ${colors.particleColor};
            animation: float-particle 5s ease-in infinite;
            will-change: opacity, transform;
          }
          .particle-alt {
            fill: ${colors.particleAltColor};
            animation: float-particle 6s ease-in infinite;
            will-change: opacity, transform;
          }
        `}</style>
        <radialGradient id="particle-gradient">
          <stop offset="0%" stopColor={colors.nodeColor} />
          <stop offset="100%" stopColor={colors.particleAltColor} />
        </radialGradient>
      </defs>

      {/* Líneas de red */}
      {networkLines.map((line, idx) => (
        <line key={`line-${idx}`} className="network-line" x1={line[0]} y1={line[1]} x2={line[2]} y2={line[3]} />
      ))}

      {/* Nodos principales */}
      {networkNodes.map((node, idx) => (
        <circle key={`node-${idx}`} className="network-node" cx={node[0]} cy={node[1]} r="2" />
      ))}

      {/* Partículas flotantes */}
      {particles.map((particle, idx) => (
        <circle key={`particle-${idx}`} className={idx % 2 === 0 ? "particle" : "particle-alt"} cx={particle[0]} cy={particle[1]} r={particle[2]} style={{ animationDelay: `${particle[3]}s` }} />
      ))}
    </svg>
  );
}
