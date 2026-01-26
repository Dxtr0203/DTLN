import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { useState, useEffect, useMemo, useCallback } from 'react';
import { useTheme } from '../contexts/ThemeContext';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isThemeToggleLocked, setIsThemeToggleLocked] = useState(false);
  const { isDarkMode, setIsDarkMode } = useTheme();

  // Optimización: Memoizar colores para evitar re-renders innecesarios
  const themeColors = useMemo(() => ({
    dark: {
      background: 'linear-gradient(135deg, #0a0e27 0%, #1a0a3a 25%, #0d1b2a 50%, #1a0a3a 75%, #0a0e27 100%)',
      svgOpacity: 0.4,
      glowColor: '#00ffff',
      particleGlow: '#ff00ff',
    },
    light: {
      background: 'linear-gradient(135deg, #0066ff 0%, #00d4ff 25%, #00ffcc 50%, #0099ff 75%, #0066ff 100%)',
      svgOpacity: 0.7,
      glowColor: '#0099ff',
      particleGlow: '#00ffcc',
    }
  }), []);

  // Precargar imágenes de manera eficiente
  const preloadImages = useCallback(() => {
    const imagesToPreload = [
      '/images/banners/fondo.webp',
      '/images/banners/fondo1.webp',
      '/images/banners/fondo2.webp',
      '/images/banners/fondo3.webp',
      '/images/logos/logo.png',
    ];

    imagesToPreload.forEach((src) => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.href = src;
      document.head.appendChild(link);
    });
  }, []);

  // Auto scroll to top cuando cambia la página
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Precargar imágenes al montar el componente
  useEffect(() => {
    preloadImages();
  }, [preloadImages]);

  const navItems = [
    { name: 'Inicio', href: '/' },
    { name: 'Servicios', href: '/servicios' },
    { name: 'Productos', href: '/productos' },
    { name: 'Infraestructura', href: '/infraestructura' },
    { name: 'Blog', href: '/blog' },
    { name: 'Acerca de', href: '/acercaDe' },
  ];

  // Función para cambiar de tema con bloqueo de 5 segundos
  const handleThemeToggle = () => {
    if (isThemeToggleLocked) return;
    
    setIsDarkMode(!isDarkMode);
    setIsThemeToggleLocked(true);
    
    // Desbloquear después de 5 segundos
    setTimeout(() => {
      setIsThemeToggleLocked(false);
    }, 5000);
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 300 },
    },
  };

  const footerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { delay: 0.5, duration: 0.8 },
    },
  };

  return (
    <div 
      className={`min-h-screen text-white relative overflow-hidden`}
      style={{
        background: isDarkMode ? themeColors.dark.background : themeColors.light.background,
        transition: 'background 3s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      {/* Canvas para partículas */}
      <div className="absolute inset-0 overflow-hidden">
        {/* SVG de partículas y redes animadas */}
        <svg
          className="absolute inset-0 w-full h-full transition-opacity duration-2000"
          preserveAspectRatio="xMidYMid slice"
          style={{
            opacity: isDarkMode ? themeColors.dark.svgOpacity : themeColors.light.svgOpacity,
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
                0%, 100% { r: 2px; filter: drop-shadow(0 0 3px ${isDarkMode ? '#00ffff' : '#0066ff'}); }
                50% { r: 4px; filter: drop-shadow(0 0 8px ${isDarkMode ? '#ff00ff' : '#00d4ff'}); }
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
                0%, 100% { filter: drop-shadow(0 0 2px ${isDarkMode ? '#00ffff' : '#0099ff'}); }
                50% { filter: drop-shadow(0 0 12px ${isDarkMode ? '#ff00ff' : '#00ffcc'}); }
              }
              .network-line {
                stroke: ${isDarkMode ? '#00ffff' : '#0066ff'};
                stroke-width: 1.5;
                animation: pulse-line 3s ease-in-out infinite;
              }
              .network-node {
                fill: ${isDarkMode ? '#ff00ff' : '#0099ff'};
                animation: pulse-nodes 2s ease-in-out infinite, glow-pulse 4s ease-in-out infinite;
                filter: drop-shadow(0 0 5px ${isDarkMode ? '#00ffff' : '#0066ff'});
              }
              .particle {
                fill: ${isDarkMode ? '#00ffff' : '#0066ff'};
                animation: float-particle 6s ease-in infinite;
                filter: drop-shadow(0 0 4px ${isDarkMode ? '#ff00ff' : '#00d4ff'});
              }
              .particle-alt {
                fill: ${isDarkMode ? '#ff00ff' : '#00ffcc'};
                animation: float-particle 7s ease-in infinite;
                filter: drop-shadow(0 0 4px ${isDarkMode ? '#00ffff' : '#0099ff'});
              }
            `}</style>
            <radialGradient id="particle-gradient">
              <stop offset="0%" stopColor={isDarkMode ? '#00ffff' : '#0099ff'} />
              <stop offset="100%" stopColor={isDarkMode ? '#ff00ff' : '#00ffcc'} />
            </radialGradient>
          </defs>

          {/* Líneas de red principales - Sección superior (0-700px) */}
          <line className="network-line" x1="50" y1="50" x2="200" y2="150" />
          <line className="network-line" x1="200" y1="150" x2="350" y2="100" />
          <line className="network-line" x1="350" y1="100" x2="500" y2="200" />
          <line className="network-line" x1="100" y1="200" x2="250" y2="250" />
          <line className="network-line" x1="250" y1="250" x2="400" y2="200" />
          <line className="network-line" x1="600" y1="100" x2="700" y2="250" />
          <line className="network-line" x1="800" y1="50" x2="900" y2="150" />
          <line className="network-line" x1="50" y1="400" x2="200" y2="500" />
          <line className="network-line" x1="400" y1="350" x2="600" y2="450" />
          <line className="network-line" x1="750" y1="300" x2="900" y2="400" />
          <line className="network-line" x1="200" y1="600" x2="400" y2="650" />
          <line className="network-line" x1="500" y1="550" x2="700" y2="450" />
          <line className="network-line" x1="150" y1="100" x2="350" y2="250" />
          <line className="network-line" x1="600" y1="350" x2="800" y2="300" />
          <line className="network-line" x1="300" y1="450" x2="550" y2="500" />
          <line className="network-line" x1="850" y1="200" x2="950" y2="350" />
          <line className="network-line" x1="100" y1="550" x2="300" y2="600" />
          <line className="network-line" x1="700" y1="100" x2="850" y2="400" />

          {/* Líneas de red adicionales - Sección media-alta (700-1100px) */}
          <line className="network-line" x1="120" y1="750" x2="380" y2="820" />
          <line className="network-line" x1="380" y1="820" x2="620" y2="780" />
          <line className="network-line" x1="620" y1="780" x2="850" y2="850" />
          <line className="network-line" x1="200" y1="900" x2="450" y2="950" />
          <line className="network-line" x1="450" y1="950" x2="700" y2="920" />
          <line className="network-line" x1="700" y1="920" x2="900" y2="1000" />
          <line className="network-line" x1="50" y1="800" x2="280" y2="900" />
          <line className="network-line" x1="550" y1="750" x2="800" y2="850" />
          <line className="network-line" x1="150" y1="1050" x2="400" y2="1100" />
          <line className="network-line" x1="400" y1="1100" x2="650" y2="1000" />
          <line className="network-line" x1="750" y1="950" x2="950" y2="1050" />
          <line className="network-line" x1="300" y1="800" x2="550" y2="900" />

          {/* Líneas de red adicionales - Sección media (1100-1500px) */}
          <line className="network-line" x1="80" y1="1150" x2="320" y2="1250" />
          <line className="network-line" x1="320" y1="1250" x2="580" y2="1200" />
          <line className="network-line" x1="580" y1="1200" x2="820" y2="1300" />
          <line className="network-line" x1="200" y1="1350" x2="450" y2="1400" />
          <line className="network-line" x1="450" y1="1400" x2="700" y2="1350" />
          <line className="network-line" x1="700" y1="1350" x2="900" y2="1450" />
          <line className="network-line" x1="100" y1="1450" x2="350" y2="1500" />
          <line className="network-line" x1="550" y1="1150" x2="800" y2="1250" />
          <line className="network-line" x1="150" y1="1300" x2="400" y2="1350" />
          <line className="network-line" x1="650" y1="1200" x2="900" y2="1300" />
          <line className="network-line" x1="300" y1="1450" x2="600" y2="1500" />
          <line className="network-line" x1="750" y1="1400" x2="950" y2="1500" />

          {/* Líneas de red adicionales - Sección media-baja (1500-1900px) */}
          <line className="network-line" x1="60" y1="1550" x2="300" y2="1650" />
          <line className="network-line" x1="300" y1="1650" x2="550" y2="1600" />
          <line className="network-line" x1="550" y1="1600" x2="800" y2="1700" />
          <line className="network-line" x1="200" y1="1750" x2="450" y2="1800" />
          <line className="network-line" x1="450" y1="1800" x2="700" y2="1750" />
          <line className="network-line" x1="700" y1="1750" x2="900" y2="1850" />
          <line className="network-line" x1="100" y1="1850" x2="350" y2="1900" />
          <line className="network-line" x1="580" y1="1550" x2="820" y2="1650" />
          <line className="network-line" x1="150" y1="1700" x2="400" y2="1750" />
          <line className="network-line" x1="630" y1="1600" x2="880" y2="1700" />
          <line className="network-line" x1="300" y1="1850" x2="600" y2="1900" />
          <line className="network-line" x1="750" y1="1800" x2="950" y2="1900" />

          {/* Líneas de red adicionales - Sección baja (1900-2300px) */}
          <line className="network-line" x1="70" y1="1950" x2="320" y2="2050" />
          <line className="network-line" x1="320" y1="2050" x2="570" y2="2000" />
          <line className="network-line" x1="570" y1="2000" x2="820" y2="2100" />
          <line className="network-line" x1="200" y1="2150" x2="450" y2="2200" />
          <line className="network-line" x1="450" y1="2200" x2="700" y2="2150" />
          <line className="network-line" x1="700" y1="2150" x2="900" y2="2250" />
          <line className="network-line" x1="100" y1="2250" x2="350" y2="2300" />
          <line className="network-line" x1="550" y1="1950" x2="800" y2="2050" />
          <line className="network-line" x1="150" y1="2100" x2="400" y2="2150" />
          <line className="network-line" x1="650" y1="2000" x2="900" y2="2100" />
          <line className="network-line" x1="300" y1="2250" x2="600" y2="2300" />
          <line className="network-line" x1="750" y1="2200" x2="950" y2="2300" />

          {/* Líneas de red adicionales - Sección muy baja (2300-2700px) */}
          <line className="network-line" x1="50" y1="2350" x2="300" y2="2450" />
          <line className="network-line" x1="300" y1="2450" x2="550" y2="2400" />
          <line className="network-line" x1="550" y1="2400" x2="800" y2="2500" />
          <line className="network-line" x1="200" y1="2550" x2="450" y2="2600" />
          <line className="network-line" x1="450" y1="2600" x2="700" y2="2550" />
          <line className="network-line" x1="700" y1="2550" x2="900" y2="2650" />
          <line className="network-line" x1="100" y1="2650" x2="350" y2="2700" />
          <line className="network-line" x1="580" y1="2350" x2="820" y2="2450" />
          <line className="network-line" x1="150" y1="2500" x2="400" y2="2550" />
          <line className="network-line" x1="630" y1="2400" x2="880" y2="2500" />
          <line className="network-line" x1="300" y1="2650" x2="600" y2="2700" />
          <line className="network-line" x1="750" y1="2600" x2="950" y2="2700" />

          {/* Líneas de red adicionales - Sección inferior (2700-3000px) */}
          <line className="network-line" x1="80" y1="2750" x2="330" y2="2850" />
          <line className="network-line" x1="330" y1="2850" x2="580" y2="2800" />
          <line className="network-line" x1="580" y1="2800" x2="830" y2="2900" />
          <line className="network-line" x1="200" y1="2950" x2="450" y2="3000" />
          <line className="network-line" x1="450" y1="3000" x2="700" y2="2950" />
          <line className="network-line" x1="700" y1="2950" x2="900" y2="3000" />
          <line className="network-line" x1="120" y1="2800" x2="380" y2="2900" />
          <line className="network-line" x1="550" y1="2750" x2="800" y2="2850" />
          <line className="network-line" x1="150" y1="2900" x2="400" y2="2950" />
          <line className="network-line" x1="630" y1="2800" x2="880" y2="2900" />
          <line className="network-line" x1="300" y1="3000" x2="600" y2="3000" />
          <line className="network-line" x1="750" y1="2950" x2="950" y2="3000" />
          
          {/* Nodos principales - Sección superior (0-700px) */}
          <circle className="network-node" cx="50" cy="50" />
          <circle className="network-node" cx="200" cy="150" />
          <circle className="network-node" cx="350" cy="100" />
          <circle className="network-node" cx="500" cy="200" />
          <circle className="network-node" cx="100" cy="200" />
          <circle className="network-node" cx="250" cy="250" />
          <circle className="network-node" cx="400" cy="200" />
          <circle className="network-node" cx="600" cy="100" />
          <circle className="network-node" cx="700" cy="250" />
          <circle className="network-node" cx="800" cy="50" />
          <circle className="network-node" cx="900" cy="150" />
          <circle className="network-node" cx="50" cy="400" />
          <circle className="network-node" cx="200" cy="500" />
          <circle className="network-node" cx="400" cy="350" />
          <circle className="network-node" cx="600" cy="450" />
          <circle className="network-node" cx="750" cy="300" />
          <circle className="network-node" cx="900" cy="400" />
          <circle className="network-node" cx="200" cy="600" />
          <circle className="network-node" cx="400" cy="650" />
          <circle className="network-node" cx="500" cy="550" />
          <circle className="network-node" cx="700" cy="450" />
          <circle className="network-node" cx="300" cy="100" />
          <circle className="network-node" cx="800" cy="300" />
          <circle className="network-node" cx="550" cy="500" />
          <circle className="network-node" cx="950" cy="350" />
          <circle className="network-node" cx="300" cy="600" />

          {/* Nodos adicionales - Sección media-alta (700-1100px) */}
          <circle className="network-node" cx="120" cy="750" />
          <circle className="network-node" cx="380" cy="820" />
          <circle className="network-node" cx="620" cy="780" />
          <circle className="network-node" cx="850" cy="850" />
          <circle className="network-node" cx="200" cy="900" />
          <circle className="network-node" cx="450" cy="950" />
          <circle className="network-node" cx="700" cy="920" />
          <circle className="network-node" cx="900" cy="1000" />
          <circle className="network-node" cx="50" cy="800" />
          <circle className="network-node" cx="280" cy="900" />
          <circle className="network-node" cx="550" cy="750" />
          <circle className="network-node" cx="800" cy="850" />
          <circle className="network-node" cx="150" cy="1050" />
          <circle className="network-node" cx="400" cy="1100" />
          <circle className="network-node" cx="650" cy="1000" />
          <circle className="network-node" cx="750" cy="950" />
          <circle className="network-node" cx="950" cy="1050" />
          <circle className="network-node" cx="300" cy="800" />

          {/* Nodos adicionales - Sección media (1100-1500px) */}
          <circle className="network-node" cx="80" cy="1150" />
          <circle className="network-node" cx="320" cy="1250" />
          <circle className="network-node" cx="580" cy="1200" />
          <circle className="network-node" cx="820" cy="1300" />
          <circle className="network-node" cx="200" cy="1350" />
          <circle className="network-node" cx="450" cy="1400" />
          <circle className="network-node" cx="700" cy="1350" />
          <circle className="network-node" cx="900" cy="1450" />
          <circle className="network-node" cx="100" cy="1450" />
          <circle className="network-node" cx="350" cy="1500" />
          <circle className="network-node" cx="550" cy="1150" />
          <circle className="network-node" cx="800" cy="1250" />
          <circle className="network-node" cx="150" cy="1300" />
          <circle className="network-node" cx="400" cy="1350" />
          <circle className="network-node" cx="650" cy="1200" />
          <circle className="network-node" cx="900" cy="1300" />
          <circle className="network-node" cx="300" cy="1450" />
          <circle className="network-node" cx="600" cy="1500" />
          <circle className="network-node" cx="750" cy="1400" />
          <circle className="network-node" cx="950" cy="1500" />

          {/* Nodos adicionales - Sección media-baja (1500-1900px) */}
          <circle className="network-node" cx="60" cy="1550" />
          <circle className="network-node" cx="300" cy="1650" />
          <circle className="network-node" cx="550" cy="1600" />
          <circle className="network-node" cx="800" cy="1700" />
          <circle className="network-node" cx="200" cy="1750" />
          <circle className="network-node" cx="450" cy="1800" />
          <circle className="network-node" cx="700" cy="1750" />
          <circle className="network-node" cx="900" cy="1850" />
          <circle className="network-node" cx="100" cy="1850" />
          <circle className="network-node" cx="350" cy="1900" />
          <circle className="network-node" cx="580" cy="1550" />
          <circle className="network-node" cx="820" cy="1650" />
          <circle className="network-node" cx="150" cy="1700" />
          <circle className="network-node" cx="400" cy="1750" />
          <circle className="network-node" cx="630" cy="1600" />
          <circle className="network-node" cx="880" cy="1700" />
          <circle className="network-node" cx="300" cy="1850" />
          <circle className="network-node" cx="600" cy="1900" />
          <circle className="network-node" cx="750" cy="1800" />
          <circle className="network-node" cx="950" cy="1900" />

          {/* Nodos adicionales - Sección baja (1900-2300px) */}
          <circle className="network-node" cx="70" cy="1950" />
          <circle className="network-node" cx="320" cy="2050" />
          <circle className="network-node" cx="570" cy="2000" />
          <circle className="network-node" cx="820" cy="2100" />
          <circle className="network-node" cx="200" cy="2150" />
          <circle className="network-node" cx="450" cy="2200" />
          <circle className="network-node" cx="700" cy="2150" />
          <circle className="network-node" cx="900" cy="2250" />
          <circle className="network-node" cx="100" cy="2250" />
          <circle className="network-node" cx="350" cy="2300" />
          <circle className="network-node" cx="550" cy="1950" />
          <circle className="network-node" cx="800" cy="2050" />
          <circle className="network-node" cx="150" cy="2100" />
          <circle className="network-node" cx="400" cy="2150" />
          <circle className="network-node" cx="650" cy="2000" />
          <circle className="network-node" cx="900" cy="2100" />
          <circle className="network-node" cx="300" cy="2250" />
          <circle className="network-node" cx="600" cy="2300" />
          <circle className="network-node" cx="750" cy="2200" />
          <circle className="network-node" cx="950" cy="2300" />

          {/* Nodos adicionales - Sección muy baja (2300-2700px) */}
          <circle className="network-node" cx="50" cy="2350" />
          <circle className="network-node" cx="300" cy="2450" />
          <circle className="network-node" cx="550" cy="2400" />
          <circle className="network-node" cx="800" cy="2500" />
          <circle className="network-node" cx="200" cy="2550" />
          <circle className="network-node" cx="450" cy="2600" />
          <circle className="network-node" cx="700" cy="2550" />
          <circle className="network-node" cx="900" cy="2650" />
          <circle className="network-node" cx="100" cy="2650" />
          <circle className="network-node" cx="350" cy="2700" />
          <circle className="network-node" cx="580" cy="2350" />
          <circle className="network-node" cx="820" cy="2450" />
          <circle className="network-node" cx="150" cy="2500" />
          <circle className="network-node" cx="400" cy="2550" />
          <circle className="network-node" cx="630" cy="2400" />
          <circle className="network-node" cx="880" cy="2500" />
          <circle className="network-node" cx="300" cy="2650" />
          <circle className="network-node" cx="600" cy="2700" />
          <circle className="network-node" cx="750" cy="2600" />
          <circle className="network-node" cx="950" cy="2700" />

          {/* Nodos adicionales - Sección inferior (2700-3000px) */}
          <circle className="network-node" cx="80" cy="2750" />
          <circle className="network-node" cx="330" cy="2850" />
          <circle className="network-node" cx="580" cy="2800" />
          <circle className="network-node" cx="830" cy="2900" />
          <circle className="network-node" cx="200" cy="2950" />
          <circle className="network-node" cx="450" cy="3000" />
          <circle className="network-node" cx="700" cy="2950" />
          <circle className="network-node" cx="900" cy="3000" />
          <circle className="network-node" cx="120" cy="2800" />
          <circle className="network-node" cx="380" cy="2900" />
          <circle className="network-node" cx="550" cy="2750" />
          <circle className="network-node" cx="800" cy="2850" />
          <circle className="network-node" cx="150" cy="2900" />
          <circle className="network-node" cx="400" cy="2950" />
          <circle className="network-node" cx="630" cy="2800" />
          <circle className="network-node" cx="880" cy="2900" />
          <circle className="network-node" cx="300" cy="3000" />
          <circle className="network-node" cx="600" cy="3000" />
          <circle className="network-node" cx="750" cy="2950" />
          <circle className="network-node" cx="950" cy="3000" />

          {/* Partículas flotantes - Tipo 1 */}
          <circle className="particle" cx="150" cy="300" r="1.5" style={{ animationDelay: '0s' }} />
          <circle className="particle" cx="280" cy="400" r="1" style={{ animationDelay: '1s' }} />
          <circle className="particle" cx="420" cy="250" r="1.5" style={{ animationDelay: '2s' }} />
          <circle className="particle" cx="550" cy="350" r="1" style={{ animationDelay: '3s' }} />
          <circle className="particle" cx="680" cy="300" r="1.5" style={{ animationDelay: '1.5s' }} />
          <circle className="particle" cx="200" cy="200" r="1.5" style={{ animationDelay: '0.5s' }} />
          <circle className="particle" cx="100" cy="500" r="1.5" style={{ animationDelay: '1.2s' }} />
          <circle className="particle" cx="750" cy="150" r="1.5" style={{ animationDelay: '0.8s' }} />
          <circle className="particle" cx="450" cy="100" r="1.5" style={{ animationDelay: '0.3s' }} />
          <circle className="particle" cx="850" cy="250" r="1" style={{ animationDelay: '0.9s' }} />

          {/* Partículas flotantes - Tipo 2 (Alternas) */}
          <circle className="particle-alt" cx="300" cy="100" r="1" style={{ animationDelay: '0.3s' }} />
          <circle className="particle-alt" cx="450" cy="350" r="1.5" style={{ animationDelay: '1.8s' }} />
          <circle className="particle-alt" cx="650" cy="200" r="1" style={{ animationDelay: '2.2s' }} />
          <circle className="particle-alt" cx="900" cy="300" r="1.5" style={{ animationDelay: '0.6s' }} />
          <circle className="particle-alt" cx="250" cy="600" r="1" style={{ animationDelay: '2.9s' }} />
          <circle className="particle-alt" cx="800" cy="500" r="1.5" style={{ animationDelay: '1.4s' }} />
          <circle className="particle-alt" cx="150" cy="550" r="1" style={{ animationDelay: '3.3s' }} />
          <circle className="particle-alt" cx="500" cy="100" r="1" style={{ animationDelay: '2.6s' }} />
          <circle className="particle-alt" cx="350" cy="400" r="1.5" style={{ animationDelay: '1.1s' }} />
          <circle className="particle-alt" cx="750" cy="400" r="1" style={{ animationDelay: '3.1s' }} />

          {/* Región 700-900px */}
          <circle className="particle" cx="150" cy="700" r="1.5" style={{ animationDelay: '0.1s' }} />
          <circle className="particle" cx="620" cy="680" r="1.5" style={{ animationDelay: '2.3s' }} />
          <circle className="particle" cx="700" cy="850" r="1" style={{ animationDelay: '1.6s' }} />
          <circle className="particle-alt" cx="350" cy="700" r="1" style={{ animationDelay: '0.9s' }} />
          <circle className="particle-alt" cx="750" cy="750" r="1.5" style={{ animationDelay: '2.0s' }} />
          <circle className="particle-alt" cx="900" cy="680" r="1.5" style={{ animationDelay: '2.9s' }} />

          {/* Región 900-1100px */}
          <circle className="particle" cx="120" cy="950" r="1" style={{ animationDelay: '0.3s' }} />
          <circle className="particle" cx="680" cy="920" r="1" style={{ animationDelay: '2.5s' }} />
          <circle className="particle" cx="750" cy="950" r="1.5" style={{ animationDelay: '1.4s' }} />
          <circle className="particle-alt" cx="300" cy="1000" r="1" style={{ animationDelay: '2.2s' }} />
          <circle className="particle-alt" cx="850" cy="1020" r="1.5" style={{ animationDelay: '1.1s' }} />

          {/* Región 1100-1300px */}
          <circle className="particle" cx="200" cy="1150" r="1.5" style={{ animationDelay: '0.4s' }} />
          <circle className="particle" cx="750" cy="1180" r="1.5" style={{ animationDelay: '2.7s' }} />
          <circle className="particle" cx="650" cy="1150" r="1" style={{ animationDelay: '1.5s' }} />
          <circle className="particle-alt" cx="100" cy="1180" r="1" style={{ animationDelay: '0.5s' }} />
          <circle className="particle-alt" cx="600" cy="1220" r="1.5" style={{ animationDelay: '2.1s' }} />

          {/* Región 1300-1500px */}
          <circle className="particle" cx="550" cy="1400" r="1.5" style={{ animationDelay: '2.0s' }} />
          <circle className="particle" cx="800" cy="1380" r="1" style={{ animationDelay: '2.8s' }} />
          <circle className="particle" cx="400" cy="1480" r="1.5" style={{ animationDelay: '1.6s' }} />
          <circle className="particle-alt" cx="350" cy="1380" r="1.5" style={{ animationDelay: '0.7s' }} />
          <circle className="particle-alt" cx="750" cy="1420" r="1" style={{ animationDelay: '2.3s' }} />

          {/* Región 1500-1700px */}
          <circle className="particle" cx="600" cy="1600" r="1" style={{ animationDelay: '2.2s' }} />
          <circle className="particle" cx="850" cy="1580" r="1.5" style={{ animationDelay: '2.9s' }} />
          <circle className="particle" cx="700" cy="1680" r="1" style={{ animationDelay: '1.7s' }} />
          <circle className="particle-alt" cx="500" cy="1580" r="1" style={{ animationDelay: '0.8s' }} />
          <circle className="particle-alt" cx="300" cy="1550" r="1" style={{ animationDelay: '1.5s' }} />

          {/* Región 1700-1900px */}
          <circle className="particle" cx="550" cy="1800" r="1.5" style={{ animationDelay: '2.1s' }} />
          <circle className="particle" cx="800" cy="1780" r="1" style={{ animationDelay: '3.0s' }} />
          <circle className="particle" cx="150" cy="1880" r="1.5" style={{ animationDelay: '1.8s' }} />
          <circle className="particle-alt" cx="350" cy="1780" r="1.5" style={{ animationDelay: '0.9s' }} />
          <circle className="particle-alt" cx="650" cy="1820" r="1" style={{ animationDelay: '2.5s' }} />
        </svg>

        {/* Efecto de brillo adicional en modo oscuro */}
        {isDarkMode && (
          <div className="absolute inset-0 opacity-10 mix-blend-screen"
            style={{
              background: 'radial-gradient(ellipse at 50% 50%, #00ffff 0%, transparent 70%)',
              animation: 'pulse 8s ease-in-out infinite',
            }}
          />
        )}

        {/* Efecto de brillo adicional en modo claro */}
        {!isDarkMode && (
          <div className="absolute inset-0 opacity-15 mix-blend-lighten"
            style={{
              background: 'radial-gradient(ellipse at 50% 50%, #0099ff 0%, transparent 60%)',
              animation: 'pulse 6s ease-in-out infinite',
            }}
          />
        )}
      </div>

      {/* Efecto de brillo adicional en modo oscuro */}
      {isDarkMode && (
        <div className="absolute inset-0 opacity-10 mix-blend-screen"
          style={{
            background: 'radial-gradient(ellipse at 50% 50%, #00ffff 0%, transparent 70%)',
            animation: 'pulse 8s ease-in-out infinite',
          }}
        />
      )}
      
      {/* Overlay para mejorar legibilidad */}
      <div 
        className={`fixed inset-0 pointer-events-none transition-all duration-1000 ease-in-out ${
          isDarkMode 
            ? 'bg-gradient-to-br from-slate-900/20 via-blue-900/10 to-slate-900/20' 
            : 'bg-gradient-to-br from-cyan-50/5 via-blue-100/5 to-cyan-50/5'
        }`} 
      />
      
      {/* HEADER CON NAVEGACIÓN MEJORADA */}
      <motion.header
        initial={{ opacity: 0, y: -100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-slate-900/80 border-b border-cyan-500/20 shadow-lg shadow-cyan-500/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* LOGO CON INTERACCIONES */}
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity group">
                <motion.div
                  className="relative overflow-hidden rounded-lg"
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <img
                    src="/images/logos/logo.png"
                    alt="DATALAN Logo"
                    className="h-24 w-auto object-contain drop-shadow-lg group-hover:drop-shadow-[0_0_20px_rgba(34,211,238,0.6)] transition-all duration-300"
                  />
                </motion.div>
              </Link>

              {/* BOTÓN DE TOGGLE LIGHT/DARK MODE */}
              <motion.button
                onClick={handleThemeToggle}
                disabled={isThemeToggleLocked}
                whileHover={!isThemeToggleLocked ? { scale: 1.1 } : {}}
                whileTap={!isThemeToggleLocked ? { scale: 0.95 } : {}}
                className={`hidden md:flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-300 shadow-lg ${
                  isThemeToggleLocked
                    ? 'bg-slate-700 border-cyan-500/30 cursor-not-allowed opacity-60'
                    : 'bg-slate-800 border-cyan-500/50 hover:border-cyan-400 cursor-pointer'
                }`}
              >
                {isDarkMode ? (
                  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.707.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zm5.657-9.193a1 1 0 00-1.414 0l-.707.707A1 1 0 005.05 6.464l.707-.707a1 1 0 011.414-1.414l.707-.707zM5 8a1 1 0 100-2H4a1 1 0 100 2h1z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                  </svg>
                )}
              </motion.button>
            </div>

            {/* NAVEGACIÓN PRINCIPAL - DESKTOP */}
            <nav className="hidden md:flex items-center gap-1 lg:gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="relative group px-3 lg:px-4 py-2 text-sm font-medium text-gray-200 transition-colors duration-300"
                >
                  {/* Fondo hover */}
                  <span className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/20 to-cyan-500/0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Texto con animación */}
                  <span className="relative z-10 group-hover:text-cyan-300 transition-colors duration-300">
                    {item.name}
                  </span>

                  {/* Línea inferior animada */}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-indigo-500 group-hover:w-full transition-all duration-300" />
                </Link>
              ))}
            </nav>

            {/* BOTÓN CTA - DESKTOP */}
            <motion.div
              className="hidden lg:block"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/contacto"
                className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-indigo-600 rounded-lg font-semibold text-white shadow-lg shadow-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/70 transition-all duration-300 hover:from-cyan-400 hover:to-indigo-500"
              >
                Contacto
              </Link>
            </motion.div>

            {/* BOTÓN TOGGLE LIGHT/DARK MODE - MÓVIL */}
            <motion.button
              onClick={handleThemeToggle}
              disabled={isThemeToggleLocked}
              whileHover={!isThemeToggleLocked ? { scale: 1.1 } : {}}
              whileTap={!isThemeToggleLocked ? { scale: 0.95 } : {}}
              className={`md:hidden flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-300 shadow-lg ${
                isThemeToggleLocked
                  ? 'bg-slate-700 border-cyan-500/30 cursor-not-allowed opacity-60'
                  : 'bg-slate-800 border-cyan-500/50 hover:border-cyan-400 cursor-pointer'
              }`}
            >
              {isDarkMode ? (
                <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.707.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zm5.657-9.193a1 1 0 00-1.414 0l-.707.707A1 1 0 005.05 6.464l.707-.707a1 1 0 011.414-1.414l.707-.707zM5 8a1 1 0 100-2H4a1 1 0 100 2h1z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              )}
            </motion.button>

            {/* BOTÓN MENÚ MÓVIL */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden relative w-10 h-10 flex items-center justify-center"
            >
              <div className="space-y-1.5">
                <motion.div
                  animate={mobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                  className="w-6 h-0.5 bg-cyan-400 rounded"
                />
                <motion.div
                  animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                  className="w-6 h-0.5 bg-cyan-400 rounded"
                />
                <motion.div
                  animate={mobileMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                  className="w-6 h-0.5 bg-cyan-400 rounded"
                />
              </div>
            </button>
          </div>

          {/* MENÚ MÓVIL */}
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={
              mobileMenuOpen
                ? { height: 'auto', opacity: 1 }
                : { height: 0, opacity: 0 }
            }
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden"
          >
            <div className="px-2 py-4 space-y-2 border-t border-cyan-500/20">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block px-4 py-3 rounded-lg text-gray-200 hover:bg-cyan-500/20 hover:text-cyan-300 transition-all duration-300 font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href="/contacto"
                className="block px-4 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-semibold hover:from-cyan-400 hover:to-indigo-500 transition-all duration-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contacto
              </Link>
            </div>
          </motion.nav>
        </div>
      </motion.header>

      {/* CONTENIDO PRINCIPAL */}
      <main className="relative pt-20 md:pt-24 z-10">
        {children}
      </main>

      {/* FOOTER MEJORADO Y CENTRADO */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="border-t border-cyan-500/20 bg-slate-950/50 backdrop-blur relative z-10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Grid centrado de 3 columnas en desktop, 1 en mobile */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.2 }}
          >
            {/* Columna 1: Empresa */}
            <motion.div
              className="text-center md:text-left"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, type: 'spring', stiffness: 300 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
                <img
                  src="/images/logos/logo.png"
                  alt="DATALAN Logo"
                  className="h-16 w-auto object-contain"
                />
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Conectando a Bolivia con tecnología de telecomunicaciones de clase mundial.
              </p>
            </motion.div>

            {/* Columna 2: Enlaces rápidos */}
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, type: 'spring', stiffness: 300, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold text-cyan-400 mb-4">Enlaces rápidos</h4>
              <div className="space-y-3">
                {navItems.slice(0, 3).map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="block text-gray-300 hover:text-cyan-300 transition-colors duration-300 text-sm font-medium"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </motion.div>

            {/* Columna 3: Contacto */}
            <motion.div
              className="text-center md:text-right"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, type: 'spring', stiffness: 300, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold text-cyan-400 mb-4">Contacto</h4>
              <div className="space-y-3 text-sm text-gray-300">
                <p>
                  📞{' '}
                  <a href="tel:+59134856000" className="text-cyan-300 hover:text-cyan-200 transition-colors font-medium">
                    +591 3 485 6000
                  </a>
                </p>
                <p>
                  📧{' '}
                  <a href="mailto:info@datalan.bo" className="text-cyan-300 hover:text-cyan-200 transition-colors font-medium">
                    info@datalan.bo
                  </a>
                </p>
                <p className="text-gray-400">La Paz, Bolivia</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Separador */}
          <div className="h-px bg-gradient-to-r from-cyan-500/0 via-cyan-500/50 to-cyan-500/0 my-8" />

          {/* Pie de página centrado */}
          <motion.div
            className="text-center mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-400 text-sm">
              © 2025 DATALAN. Todos los derechos reservados. |{' '}
              <a href="#" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                Privacidad
              </a>{' '}
              |{' '}
              <a href="#" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                Términos
              </a>
            </p>
          </motion.div>

          {/* Redes sociales */}
          <motion.div
            className="flex items-center justify-center gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {[
              { name: 'Facebook', icon: 'f' },
              { name: 'Twitter', icon: 'x' },
              { name: 'LinkedIn', icon: 'in' },
              { name: 'Instagram', icon: '📷' },
            ].map((social) => (
              <motion.a
                key={social.name}
                href="#"
                whileHover={{ scale: 1.2 }}
                className="w-10 h-10 rounded-full border border-cyan-500/30 flex items-center justify-center text-gray-400 hover:border-cyan-400 hover:text-cyan-400 transition-all"
              >
                <span className="text-xs font-bold">{social.icon}</span>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </motion.footer>
    </div>
  );
}
