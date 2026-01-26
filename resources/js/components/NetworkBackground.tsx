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
        dropShadow: '#00ffff',
      }
    : {
        lineColor: '#0066ff',
        nodeColor: '#0099ff',
        particleColor: '#0066ff',
        particleAltColor: '#00ffcc',
        glowColor: '#00d4ff',
        dropShadow: '#0066ff',
      };

  // Datos de líneas de red - distribuidas aleatoriamente
  const networkLines = [
    [75, 80, 245, 160], [285, 140, 415, 95], [520, 180, 680, 270], [140, 210, 380, 290],
    [600, 75, 760, 220], [850, 120, 920, 280], [165, 820, 420, 900], [480, 850, 750, 920],
    [805, 900, 895, 1020], [120, 1000, 350, 1080], [600, 750, 840, 880], [110, 1220, 350, 1320],
    [420, 1280, 680, 1230], [750, 1180, 920, 1380], [200, 1450, 550, 1500], [600, 1350, 850, 1450],
    [95, 1650, 320, 1750], [420, 1620, 680, 1720], [770, 1580, 910, 1750], [180, 1850, 480, 1900],
    [620, 1700, 860, 1820], [120, 2050, 380, 2150], [460, 2020, 710, 2120], [800, 2080, 890, 2240],
    [200, 2250, 520, 2300], [650, 2100, 840, 2200],
  ];

  // Datos de nodos principales distribuidos aleatoriamente
  const networkNodes = [
    [75, 80], [245, 160], [415, 95], [520, 180], [680, 270], [140, 210], [380, 290], [600, 75],
    [760, 220], [850, 120], [920, 280], [200, 350], [480, 250], [320, 150], [580, 320],
    [165, 820], [420, 900], [480, 850], [750, 920], [805, 900], [895, 1020], [120, 1000], [350, 1080],
    [280, 950], [600, 750], [840, 880], [220, 1050], [530, 880], [700, 1000], [380, 800],
    [110, 1220], [350, 1320], [420, 1280], [680, 1230], [750, 1180], [920, 1380], [200, 1450], [550, 1500],
    [600, 1350], [850, 1450], [280, 1380], [480, 1150], [320, 1250], [780, 1280], [450, 1380],
    [95, 1650], [320, 1750], [420, 1620], [680, 1720], [770, 1580], [910, 1750], [180, 1850], [480, 1900],
    [620, 1700], [860, 1820], [260, 1600], [550, 1780], [700, 1600], [380, 1720], [820, 1900],
    [120, 2050], [380, 2150], [460, 2020], [710, 2120], [800, 2080], [890, 2240], [200, 2250], [520, 2300],
    [650, 2100], [840, 2200], [280, 2080], [550, 2200], [700, 2050], [420, 2280], [760, 2180],
  ];

  // Partículas con delays óptimos - MUCHO MÁS AUMENTADAS
  const particles = [
    [150, 300, 1.5, 0], [280, 400, 1, 1], [420, 250, 1.5, 2], [550, 350, 1, 3], [680, 300, 1.5, 1.5],
    [200, 200, 1.5, 0.5], [100, 500, 1.5, 1.2], [750, 150, 1.5, 0.8], [450, 100, 1.5, 0.3], [850, 250, 1, 0.9],
    [300, 100, 1, 0.3], [450, 350, 1.5, 1.8], [650, 200, 1, 2.2], [900, 300, 1.5, 0.6], [250, 600, 1, 2.9],
    [175, 150, 1.5, 0.4], [375, 200, 1, 1.6], [525, 150, 1.5, 0.7], [725, 300, 1, 2.1], [375, 450, 1.5, 1.3],
    [575, 500, 1, 2.5], [825, 150, 1.5, 0.5], [225, 350, 1, 1.9], [625, 400, 1.5, 1.1], [125, 600, 1, 2.7],
    [700, 500, 1.5, 1.4], [350, 500, 1, 0.9], [500, 250, 1.5, 2.3], [800, 100, 1, 1.7], [400, 500, 1.5, 0.2],
    // Sección media
    [150, 750, 1.5, 0.1], [620, 680, 1.5, 2.3], [700, 850, 1, 1.6], [350, 700, 1, 0.9], [750, 750, 1.5, 2.0],
    [900, 680, 1.5, 2.9], [120, 950, 1, 0.3], [680, 920, 1, 2.5], [750, 950, 1.5, 1.4], [300, 1000, 1, 2.2],
    [850, 1020, 1.5, 1.1], [200, 1150, 1.5, 0.4], [750, 1180, 1.5, 2.7], [650, 1150, 1, 1.5], [100, 1180, 1, 0.5],
    [600, 1220, 1.5, 2.1], [550, 1400, 1.5, 2.0], [800, 1380, 1, 2.8], [400, 1480, 1.5, 1.6], [350, 1380, 1.5, 0.7],
    [750, 1420, 1, 2.3], [600, 1600, 1, 2.2], [850, 1580, 1.5, 2.9], [700, 1680, 1, 1.7], [500, 1580, 1, 0.8],
    [300, 1550, 1, 1.5], [550, 1800, 1.5, 2.1], [800, 1780, 1, 3.0], [150, 1880, 1.5, 1.8], [350, 1780, 1.5, 0.9],
    [650, 1820, 1, 2.5], [450, 800, 1.5, 1.0], [800, 950, 1, 1.5], [275, 850, 1.5, 0.6], [925, 750, 1, 2.8],
    // Sección baja
    [120, 2200, 1.5, 0.5], [280, 2150, 1, 1.8], [420, 2050, 1.5, 2.1], [550, 2250, 1, 1.2], [680, 2100, 1.5, 2.6],
    [200, 2050, 1.5, 0.9], [750, 2180, 1.5, 1.4], [900, 2280, 1, 2.2], [450, 2300, 1.5, 0.7], [850, 2150, 1, 1.9],
    [300, 2200, 1, 2.4], [600, 2100, 1.5, 1.1], [900, 2080, 1.5, 2.8], [375, 2250, 1, 0.8], [675, 2180, 1.5, 2.0],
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
          @keyframes drift {
            0% { transform: translateY(0px) translateX(0px); }
            50% { transform: translateY(-50px) translateX(20px); }
            100% { transform: translateY(-100px) translateX(0px); }
          }
          @keyframes pulse-nodes {
            0%, 100% { r: 2px; filter: drop-shadow(0 0 3px ${colors.dropShadow}); opacity: 0.3; }
            50% { r: 4px; filter: drop-shadow(0 0 8px ${colors.glowColor}); opacity: 1; }
          }
          @keyframes blink-nodes {
            0%, 10%, 90%, 100% { opacity: 0; }
            15%, 85% { opacity: 1; }
          }
          @keyframes float-particle {
            0% { opacity: 0; transform: translateY(0); }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { opacity: 0; transform: translateY(-80px); }
          }
          @keyframes pulse-line {
            0%, 100% { stroke-width: 1px; opacity: 0.4; }
            50% { stroke-width: 2.5px; opacity: 1; }
          }
          @keyframes glow-pulse {
            0%, 100% { filter: drop-shadow(0 0 2px ${colors.dropShadow}); }
            50% { filter: drop-shadow(0 0 12px ${colors.glowColor}); }
          }
          .network-line {
            stroke: ${colors.lineColor};
            stroke-width: 1.5;
            animation: pulse-line 3s ease-in-out infinite;
          }
          .network-node {
            fill: ${colors.nodeColor};
            animation: pulse-nodes 2s ease-in-out infinite, glow-pulse 4s ease-in-out infinite;
            filter: drop-shadow(0 0 5px ${colors.dropShadow});
          }
          .particle {
            fill: ${colors.particleColor};
            animation: float-particle 6s ease-in infinite;
            filter: drop-shadow(0 0 4px ${colors.glowColor});
          }
          .particle-alt {
            fill: ${colors.particleAltColor};
            animation: float-particle 7s ease-in infinite;
            filter: drop-shadow(0 0 4px ${colors.dropShadow});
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
      {networkNodes.map((node, idx) => {
        const shouldBlink = idx % 5 === 0;
        const blinkSpeed = idx % 3 === 0 ? 8 : 10;
        const blinkDelay = (idx * 0.3) % 5;
        return (
          <circle
            key={`node-${idx}`}
            className="network-node"
            cx={node[0]}
            cy={node[1]}
            r="2"
            style={{
              animation: shouldBlink ? `blink-nodes ${blinkSpeed}s ease-in-out infinite` : undefined,
              animationDelay: shouldBlink ? `${blinkDelay}s` : undefined,
            }}
          />
        );
      })}

      {/* Partículas flotantes - Tipo 1 */}
      {particles.map((particle, idx) => (
        <circle key={`particle-${idx}`} className="particle" cx={particle[0]} cy={particle[1]} r={particle[2]} style={{ animationDelay: `${particle[3]}s` }} />
      ))}

      {/* Partículas flotantes - Tipo 2 (Alternas) */}
      {particles.slice(0, Math.ceil(particles.length / 2)).map((particle, idx) => (
        <circle
          key={`particle-alt-${idx}`}
          className="particle-alt"
          cx={particle[0] + 150}
          cy={particle[1]}
          r={particle[2] > 1.2 ? 1 : 1.5}
          style={{ animationDelay: `${particle[3] + 0.5}s` }}
        />
      ))}
    </svg>
  );
}
