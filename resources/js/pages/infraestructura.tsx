import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { AnimatedTitle, AnimatedCard } from '../components/AnimatedElements';
import { useTheme } from '../contexts/ThemeContext';

export default function Infraestructura() {
  const { isDarkMode } = useTheme();
  const stats = [
    { number: '+5000', label: 'km de fibra óptica', icon: '📡' },
    { number: '+500', label: 'clientes empresariales', icon: '🏢' },
    { number: '99.9%', label: 'disponibilidad', icon: '✓' },
    { number: '24/7', label: 'soporte técnico', icon: '📞' },
  ];

  const features = [
    {
      title: 'Red Propia de Fibra Óptica',
      description:
        'Operamos con infraestructura propia lo que nos permite garantizar disponibilidad, baja latencia y control total sobre la red.',
      icon: '🌐',
    },
    {
      title: 'Centros de Datos Seguros',
      description:
        'Nuestros centros cuentan con sistemas de seguridad física, redundancia de energía y climatización avanzada.',
      icon: '🔐',
    },
    {
      title: 'Monitoreo en Tiempo Real',
      description:
        'Sistema de monitoreo 24/7 que detecta y resuelve problemas antes de que afecten tu negocio.',
      icon: '📊',
    },
    {
      title: 'Respuesta Inmediata',
      description:
        'Tiempos de respuesta de menos de 30 minutos ante cualquier incidente reportado.',
      icon: '⚡',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
          style={{ backgroundImage: 'url(/images/banners/fondo6.webp)' }}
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
            Infraestructura
            <span className="block text-cyan-400">Tecnología de Clase Mundial</span>
          </AnimatedTitle>

          <AnimatedCard delay={0.2}>
            <p className="text-lg text-slate-300 max-w-3xl">
              Contamos con la infraestructura más avanzada de telecomunicaciones en la región,
              garantizando servicio confiable, seguro y de alto desempeño.
            </p>
          </AnimatedCard>
        </div>
        </section>

      {/* Estadísticas */}
      <section className="py-24 bg-slate-900/50">
        <div className="max-w-6xl mx-auto px-8 lg:px-12">
          <motion.div
            className="grid md:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {stats.map((stat, index) => (
              <motion.div key={index} variants={itemVariants} className="text-center">
                <div className="text-5xl mb-4">{stat.icon}</div>
                <div className="text-4xl font-bold text-cyan-400 mb-2">{stat.number}</div>
                <p className="text-slate-400">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Características */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-8 lg:px-12">
          <AnimatedTitle className="text-4xl font-bold text-center mb-16">
            Características de Nuestra Red
          </AnimatedTitle>

          <motion.div
            className="grid md:grid-cols-2 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`group p-8 rounded-2xl border transition-all duration-3000 ${
                  isDarkMode 
                    ? 'bg-slate-800/40 border-slate-700/50 hover:border-indigo-500 hover:shadow-lg hover:shadow-indigo-500/20' 
                    : 'bg-gray-700/45 border-gray-600/35 hover:border-gray-600 hover:shadow-lg hover:shadow-gray-500/20'
                }`}
                style={{ backdropFilter: 'blur(12px)' }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10">
                  <div className="text-5xl mb-4">{feature.icon}</div>
                  <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-indigo-400 transition">
                    {feature.title}
                  </h3>
                  <p className="text-slate-400">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Red Visual */}
      <section className="py-24 bg-transparent">
        <div className="max-w-6xl mx-auto px-8 lg:px-12 text-center">
          <AnimatedTitle className="text-4xl font-bold mb-8">
            Cobertura Nacional
          </AnimatedTitle>

          <AnimatedCard>
            <p className="text-slate-300 mb-12">
              Nuestra red de fibra óptica se extiende a través de todo el territorio nacional,
              conectando las principales ciudades y centros económicos del país.
            </p>
          </AnimatedCard>

          <motion.div
            className="relative bg-gradient-to-br from-blue-900/20 to-indigo-900/20 border border-slate-700 rounded-2xl p-12 aspect-video max-w-3xl mx-auto"
            whileInView={{ scale: 1.02 }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute inset-0 flex items-center justify-center rounded-2xl overflow-hidden">
              <div className="text-6xl opacity-20">🗺️</div>
            </div>

            <div className="relative z-10 flex items-center justify-center h-full">
              <motion.div
                animate={{
                  opacity: [0.5, 1, 0.5],
                  scale: [1, 1.1, 1],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <svg className="w-32 h-32 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </motion.div>
            </div>

            <p className="relative z-10 mt-8 text-slate-300">
              Red activa en todas las principales ciudades del país
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <AnimatedTitle className="text-4xl font-bold mb-6">
            Descubre todo lo que podemos ofrecerte
          </AnimatedTitle>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >
            <Link href="/contacto">
              <motion.button
                className="bg-indigo-500 hover:bg-indigo-400 text-white px-10 py-4 rounded-xl font-semibold text-lg transition"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Solicitar Demo
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
