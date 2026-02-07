import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { AnimatedTitle, AnimatedCard } from '../components/AnimatedElements';
import { useTheme } from '../contexts/ThemeContext';

export default function Servicios() {
  const { isDarkMode } = useTheme();
  const servicios = [
    {
      title: 'Fibra Óptica PP/PM',
      description: 'Alquiler de servicios de Fibra Óptica con velocidades escalables y equipamiento flexible para tus necesidades',
      icon: '📡',
      features: [
        'Velocidades: 100Mbps, 1Gbps, 10Gbps',
        'Punto a Punto / Punto Multipunto',
        'Con o sin equipos incluidos',
        'Ancho de banda garantizado',
      ],
      comingSoon: false,
    },
    {
      title: 'Servicio de Internet',
      description: 'Planes de internet de personalizados con cobertura amplia y conectividad confiable para tu negocio',
      icon: '⚡',
      features: [
        'Planes de 5Mbps a 40Mbps',
        'Relacion de Transmision de Datos',
        'Disponibilidad Segun Factibilidad',
        'Soporte especializado',
      ],
      comingSoon: false,
    },
    {
      title: 'Equipos de Telecomunicaciones',
      description: 'Alquiler y venta de equipos de red profesionales para tus infraestructuras de comunicación',
      icon: '🔌',
      features: [
        'Media Converter 10/100/1000 Mbps',
        'Switches de red',
        'Routers y ONTs',
        'Camaras',
    
      ],
      comingSoon: false,
    },
    {
      title: 'Soporte Técnico Especializado',
      description: 'Servicios técnicos especializados realizados por profesionales certificados en telecomunicaciones',
      icon: '🔧',
      features: [
        'Fusión de Fibra Óptica',
        'Mantenimiento preventivo y correctivo',
        'Inspecciones especializadas',
        'Certificación OTDR',
        'Cableado Estructurado',
        'Planificación y diseño',
      ],
      comingSoon: false,
    },
    {
      title: 'Desarrollo de Software',
      description: 'Soluciones de software personalizadas con arquitecturas modernas y metodologías ágiles de desarrollo',
      icon: '💻',
      features: [
        'Desarrollo personalizado',
        'Arquitectura escalable',
        'Metodologías estándares',
        'Control de calidad integral',
        'Soporte post-lanzamiento',
        'Integración de sistemas',
      ],
      comingSoon: false,
    },
    {
      title: 'Almacenamiento en la Nube',
      description: 'Servicio de almacenamiento en la nube seguro para todos tus archivos, accesible desde cualquier lugar',
      icon: '☁️',
      features: [
        'Almacenamiento seguro',
        'Acceso desde cualquier lugar',
        'Escalable bajo demanda',
        'Respaldo automático',
      ],
      comingSoon: true,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <main className="text-white min-h-screen">
      {/* Header con banner */}
      <section className="pt-20 pb-24 relative overflow-hidden">
        {/* Fondo con imagen */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: 'url(/images/banners/fondo1.webp)' }}
        />
        {/* Overlay gradient dinámico */}
        <div className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
          isDarkMode 
            ? 'bg-gradient-to-b from-slate-900/30 to-slate-950/40' 
            : 'bg-gradient-to-b from-slate-900/5 to-slate-950/10'
        }`} />
        
        {/* Contenido */}
        <div className="max-w-6xl mx-auto px-8 lg:px-12 relative z-10">
          <Link href="/">
            <motion.div
              className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 cursor-pointer mb-8 transition"
              whileHover={{ x: -5 }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Volver
            </motion.div>
          </Link>

          <AnimatedTitle className="text-5xl md:text-6xl font-bold mb-6">
            Nuestros Servicios
            <span className="block text-cyan-400">Soluciones de Telecomunicaciones Integrales</span>
          </AnimatedTitle>

          <AnimatedCard delay={0.2}>
            <p className="text-lg text-slate-300 max-w-3xl">
              Ofrecemos soluciones completas en telecomunicaciones diseñadas para satisfacer las necesidades
              más exigentes de conectividad empresarial.
            </p>
          </AnimatedCard>
        </div>
        </section>

      {/* Servicios Grid */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-8 lg:px-12">
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {servicios.map((servicio, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`group relative p-8 rounded-2xl border transition-all duration-3000 hover:shadow-lg ${
                  isDarkMode 
                    ? 'bg-slate-800/40 border-slate-700/50 hover:border-cyan-500 hover:shadow-cyan-500/20' 
                    : 'bg-gray-700/45 border-gray-600/35 hover:border-gray-600 hover:shadow-gray-500/20'
                }`}
                style={{ backdropFilter: 'blur(12px)' }}
              >
                {/* Badge de Próximamente */}
                {servicio.comingSoon && (
                  <div className="absolute top-4 right-4">
                    <span className="inline-block px-3 py-1 bg-amber-500/20 border border-amber-500/40 rounded-full">
                      <p className="text-xs font-semibold text-amber-300">Próximamente</p>
                    </span>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10">
                  <div className="text-5xl mb-4">{servicio.icon}</div>
                  <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-cyan-400 transition">
                    {servicio.title}
                  </h3>
                  <p className="text-slate-400 mb-6">{servicio.description}</p>

                  <div className="space-y-3 mb-6">
                    {servicio.features.map((feature, i) => (
                      <motion.div
                        key={i}
                        className="flex items-center gap-3 text-slate-300"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                        {feature}
                      </motion.div>
                    ))}
                  </div>

                  <motion.button
                    disabled={servicio.comingSoon}
                    className={`w-full py-3 rounded-lg font-semibold transition ${
                      servicio.comingSoon
                        ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                        : 'bg-cyan-500 hover:bg-cyan-400 text-slate-900'
                    }`}
                    whileHover={servicio.comingSoon ? {} : { scale: 1.02 }}
                    whileTap={servicio.comingSoon ? {} : { scale: 0.98 }}
                  >
                    {servicio.comingSoon ? 'Próximamente' : 'Más información'}
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Por qué elegir Datalan */}
      <section className={`py-24 transition-all duration-2000 ${
        isDarkMode 
          ? 'bg-slate-900/30' 
          : 'bg-blue-50/10'
      }`}>
        <div className="max-w-6xl mx-auto px-8 lg:px-12">
          <AnimatedTitle className="text-4xl font-bold text-center mb-16">
            Por qué elegir Datalan
          </AnimatedTitle>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ staggerChildren: 0.2 }}
            viewport={{ once: true }}
          >
            <motion.div
              className={`rounded-2xl p-8 text-center transition-all duration-2000 ${
                isDarkMode 
                  ? 'bg-cyan-500/10 border border-slate-700 hover:border-cyan-500' 
                  : 'bg-blue-200/15 border border-blue-300/40 hover:border-blue-400'
              }`}
              whileHover={{ scale: 1.05 }}
              style={{ backdropFilter: 'blur(8px)' }}
            >
              <div className="text-5xl mb-4">🏢</div>
              <h3 className={`text-2xl font-bold mb-3 transition-colors duration-2000 ${
                isDarkMode ? 'text-cyan-400' : 'text-blue-600'
              }`}>Experiencia</h3>
              <p className={`transition-colors duration-2000 ${
                isDarkMode ? 'text-slate-300' : 'text-slate-600'
              }`}>Años de experiencia en telecomunicaciones y transmisión de datos</p>
            </motion.div>

            <motion.div
              className={`rounded-2xl p-8 text-center transition-all duration-2000 ${
                isDarkMode 
                  ? 'bg-cyan-500/10 border border-slate-700 hover:border-cyan-500' 
                  : 'bg-blue-200/15 border border-blue-300/40 hover:border-blue-400'
              }`}
              whileHover={{ scale: 1.05 }}
              style={{ backdropFilter: 'blur(8px)' }}
            >
              <div className="text-5xl mb-4">🔒</div>
              <h3 className={`text-2xl font-bold mb-3 transition-colors duration-2000 ${
                isDarkMode ? 'text-cyan-400' : 'text-blue-600'
              }`}>Seguridad</h3>
              <p className={`transition-colors duration-2000 ${
                isDarkMode ? 'text-slate-300' : 'text-slate-600'
              }`}>Red propia de fibra óptica con máximas estándares de seguridad</p>
            </motion.div>

            <motion.div
              className={`rounded-2xl p-8 text-center transition-all duration-2000 ${
                isDarkMode 
                  ? 'bg-cyan-500/10 border border-slate-700 hover:border-cyan-500' 
                  : 'bg-blue-200/15 border border-blue-300/40 hover:border-blue-400'
              }`}
              whileHover={{ scale: 1.05 }}
              style={{ backdropFilter: 'blur(8px)' }}
            >
              <div className="text-5xl mb-4">📞</div>
              <h3 className={`text-2xl font-bold mb-3 transition-colors duration-2000 ${
                isDarkMode ? 'text-cyan-400' : 'text-blue-600'
              }`}>Soporte Personalizado</h3>
              <p className={`transition-colors duration-2000 ${
                isDarkMode ? 'text-slate-300' : 'text-slate-600'
              }`}>Equipo Técnico Disponible a Solicitud del Cliente</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`py-24 transition-all duration-2000 ${
        isDarkMode 
          ? 'bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900' 
          : 'bg-gradient-to-r from-blue-100/20 via-cyan-100/15 to-blue-100/20'
      }`}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <AnimatedTitle className="text-4xl font-bold mb-6">
            ¿Necesitas una solución personalizada?
          </AnimatedTitle>
          <AnimatedCard delay={0.2}>
            <p className="text-lg text-slate-300 mb-8">
              Nuestro equipo de expertos está disponible para diseñar una solución adaptada
              exactamente a las necesidades de tu empresa.
            </p>
          </AnimatedCard>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Link href="/contacto">
              <motion.button
                className="bg-cyan-500 hover:bg-cyan-400 text-slate-900 px-10 py-4 rounded-xl font-semibold text-lg transition"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contactar ahora
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
