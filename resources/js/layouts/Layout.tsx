import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { useState, useEffect, useMemo } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useActiveUrl } from '../hooks/use-active-url';
import { NetworkBackground } from '../components/NetworkBackground';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isThemeToggleLocked, setIsThemeToggleLocked] = useState(false);
  const { isDarkMode, setIsDarkMode } = useTheme();
  const { urlIsActive } = useActiveUrl();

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

  // Optimización: Lazy load de imágenes - Solo preload la primera
  useEffect(() => {
    const mainImage = document.createElement('link');
    mainImage.rel = 'preload';
    mainImage.as = 'image';
    mainImage.href = '/images/banners/fondo.webp';
    document.head.appendChild(mainImage);

    // Las demás imágenes se cargan bajo demanda
    const imagesToLazyLoad = [
      '/images/banners/fondo1.webp',
      '/images/banners/fondo2.webp',
      '/images/banners/fondo3.webp',
      '/images/logos/logo.png',
    ];

    // Precargar cuando el usuario interactúa
    const handleUserInteraction = () => {
      imagesToLazyLoad.forEach((src) => {
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
      });
      document.removeEventListener('mousemove', handleUserInteraction);
      document.removeEventListener('touchstart', handleUserInteraction);
    };

    document.addEventListener('mousemove', handleUserInteraction, { once: true });
    document.addEventListener('touchstart', handleUserInteraction, { once: true });

    return () => {
      document.removeEventListener('mousemove', handleUserInteraction);
      document.removeEventListener('touchstart', handleUserInteraction);
    };
  }, []);

  const navItems = [
    { name: 'Inicio', href: '/' },
    { name: 'Servicios', href: '/servicios' },
    { name: 'Productos', href: '/productos' },
    { name: 'DATALAN', href: '/datalan' },
    { name: 'Blog', href: '/blog' },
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
      {/* Canvas para partículas - Optimizado con componente */}
      <div className="absolute inset-0 overflow-hidden">
        <NetworkBackground isDarkMode={isDarkMode} />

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
        className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-xl transition-all duration-1000 ${
          isDarkMode 
            ? 'bg-slate-900/40 border-b border-cyan-500/30 shadow-lg shadow-cyan-500/10' 
            : 'bg-cyan-50/40 border-b border-blue-400/30 shadow-lg shadow-blue-400/10'
        }`}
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
              {navItems.map((item) => {
                const isActive = urlIsActive(item.href);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`relative group px-3 lg:px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                      isActive ? 'text-cyan-300' : 'text-gray-200'
                    }`}
                  >
                    {/* Fondo hover/active */}
                    <span className={`absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/20 to-cyan-500/0 rounded-lg transition-opacity duration-300 ${
                      isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`} />

                    {/* Texto con animación */}
                    <span className={`relative z-10 transition-colors duration-300 ${
                      isActive ? 'text-cyan-300' : 'group-hover:text-cyan-300'
                    }`}>
                      {item.name}
                    </span>

                    {/* Línea inferior animada */}
                    <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-cyan-400 to-indigo-500 transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`} />
                  </Link>
                );
              })}
            </nav>

            {/* BOTONES CTA - DESKTOP */}
            <motion.div
              className="hidden lg:flex items-center gap-3"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="/login-cliente"
                  className="block px-6 py-2.5 rounded-lg font-semibold text-white border-2 border-cyan-400 hover:bg-cyan-500/20 hover:border-cyan-300 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/40"
                >
                  Iniciar Sesión
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="/contacto"
                  className="block px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-indigo-600 rounded-lg font-semibold text-white shadow-lg shadow-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/70 transition-all duration-300 hover:from-cyan-400 hover:to-indigo-500"
                >
                  Contacto
                </Link>
              </motion.div>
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
              {navItems.map((item) => {
                const isActive = urlIsActive(item.href);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`block px-4 py-3 rounded-lg transition-all duration-300 font-medium ${
                      isActive
                        ? 'bg-cyan-500/30 text-cyan-300 border-l-2 border-cyan-400'
                        : 'text-gray-200 hover:bg-cyan-500/20 hover:text-cyan-300'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                );
              })}
              <Link                href="/login-cliente"
                className="block px-4 py-3 rounded-lg border-2 border-cyan-400 text-cyan-300 font-semibold hover:bg-cyan-500/20 transition-all duration-300 text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                Iniciar Sesión
              </Link>
              <Link                href="/contacto"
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
