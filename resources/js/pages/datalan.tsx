import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { AnimatedTitle, AnimatedCard } from '../components/AnimatedElements';
import { useTheme } from '../contexts/ThemeContext';

export default function Datalan() {
  const { isDarkMode } = useTheme();
  
  const stats = [
    { number: '+5000', label: 'km de fibra óptica', icon: '📡' },
    { number: '500', label: 'Clientes Satisfechos', icon: '🤝' },
    { number: '99.9%', label: 'Disponibilidad', icon: '✓' },
    { number: '24/7', label: 'Soporte Técnico', icon: '📞' },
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
      <section className="pt-20 pb-15 relative overflow-hidden">
        {/* Fondo con imagen */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: 'url(/images/banners/fondo5.webp)' }}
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
            DATALAN
            <span className="block text-cyan-400">Telecomunicaciones de Bolivia</span>
          </AnimatedTitle>

          <AnimatedCard delay={0.2}>
            <p className="text-lg text-slate-300 max-w-3xl">
              DATALAN DE BOLIVIA es una empresa dedicada especialmente al área de Transmisión de Datos y
              Telecomunicaciones, dando equipamiento especializado para centros de comunicación y transmisión a
              empresas, instituciones y entidades financieras en Bolivia.
            </p>
          </AnimatedCard>
        </div>
      </section>

      {/* Sobre la Empresa */}
      <section className="py-10">
        <div className="max-w-6xl mx-auto px-8 lg:px-12">
          <motion.div
            className="grid md:grid-cols-2 gap-12 items-center mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div>
              <AnimatedTitle className="text-4xl font-bold mb-6">Nuestra Empresa</AnimatedTitle>
              <motion.p
                className="text-slate-300 mb-6 leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
              >
                Para el desarrollo de sus operaciones, contamos con ingenieros en Telecomunicaciones, Sistemas y
                personal técnico debidamente especializado y entrenado. Nuestras bases de datos están ubicadas en la
                ciudad de La Paz, lo que nos da acceso inmediato a herramientas de diseño, recursos, data de productos
                y experiencias de trabajos realizados a nivel nacional.
              </motion.p>
              <motion.p
                className="text-slate-300 leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
              >
                Lo más importante: <span className="text-cyan-400 font-semibold">contamos con una RED PROPIA DE COMUNICACIONES EN FIBRA ÓPTICA</span> que nos permite
                garantizar servicio de calidad inigualable.
              </motion.p>
            </div>

            <motion.div
              className="relative bg-gradient-to-br from-cyan-500/10 to-indigo-500/10 border border-slate-700 rounded-2xl p-12"
              whileInView={{ scale: 1.02 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="absolute inset-0 flex items-center justify-center rounded-2xl">
                <div className="text-8xl opacity-20">📡</div>
              </div>
              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-cyan-400 mb-4">Infraestructura Propia</h3>
                <ul className="space-y-3 text-slate-300">
                  <li className="flex items-center gap-3">
                    <span className="text-cyan-400">✓</span> Red de Fibra Óptica Propia
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-cyan-400">✓</span> Centros de Datos en La Paz
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-cyan-400">✓</span> Equipo Técnico Especializado
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-cyan-400">✓</span> Cobertura Nacional
                  </li>
                </ul>
              </div>
            </motion.div>
          </motion.div>

          {/* Misión y Visión */}
          <motion.div
            className="grid md:grid-cols-2 gap-12 mt-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {/* Misión */}
            <motion.div
              className={`border rounded-2xl p-8 transition-all duration-3000 hover:shadow-lg ${
                isDarkMode 
                  ? 'bg-slate-800/40 border-slate-700/50 hover:border-cyan-500 hover:shadow-cyan-500/20' 
                  : 'bg-gray-700/45 border-gray-600/35 hover:border-gray-600 hover:shadow-gray-500/20'
              }`}
              style={{ backdropFilter: 'blur(12px)' }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-3xl font-bold text-cyan-400 mb-6 flex items-center gap-3">
                <span className="text-4xl">🎯</span> Misión
              </h2>
              <div className="space-y-4">
                <p className="text-slate-300 leading-relaxed">
                  Proveer servicios de telecomunicaciones con la más alta calidad, más amplia cobertura y constante
                  innovación para anticiparnos a las necesidades de comunicación de nuestros clientes.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  Generar el mayor bienestar y desarrollo personal y profesional de nuestros trabajadores,
                  proporcionando bienestar y desarrollo a la comunidad para así lograr siempre que nuestro cliente quede
                  satisfecho con el servicio que se le brinda.
                </p>
              </div>
            </motion.div>

            {/* Visión */}
            <motion.div
              className={`border rounded-2xl p-8 transition-all duration-3000 hover:shadow-lg ${
                isDarkMode 
                  ? 'bg-slate-800/40 border-slate-700/50 hover:border-indigo-500 hover:shadow-indigo-500/20' 
                  : 'bg-gray-700/45 border-gray-600/35 hover:border-gray-600 hover:shadow-gray-500/20'
              }`}
              style={{ backdropFilter: 'blur(12px)' }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-3xl font-bold text-indigo-400 mb-6 flex items-center gap-3">
                <span className="text-4xl">🚀</span> Visión
              </h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                Ser la empresa líder en Telecomunicaciones, la mayor distribuidora a nivel nacional de tecnologías de
                comunicación en toda Bolivia.
              </p>
              <p className="text-slate-300 leading-relaxed mb-4">
                Proporcionar servicios de telecomunicaciones a través de redes tecnológicamente actualizadas y modernas,
                manteniéndonos como una empresa proveedora de servicios de transmisión de datos en telecomunicaciones.
              </p>
              <p className="text-slate-300 leading-relaxed">
                Ofrecer servicios informáticos confiables y eficaces, capaces de resolver cualquier problema.
              </p>
            </motion.div>
          </motion.div>

          {/* Estadísticas */}
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 rounded-2xl p-8 mt-10 mb-1"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {stats.map((stat, index) => (
              <motion.div key={index} variants={itemVariants} className="text-center">
                <div className="text-5xl mb-3">{stat.icon}</div>
                <div className="text-3xl font-bold text-cyan-400 mb-2">{stat.number}</div>
                <p className="text-slate-300">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Cobertura Nacional */}
      <section className="py-5 bg-slate-900/50">
        <div className="max-w-4xl mx-auto px-4 lg:px-8 text-center">
          <AnimatedTitle className="text-4xl font-bold mb-8">
            Cobertura Nacional
          </AnimatedTitle>

          <AnimatedCard>
            <p className="text-slate-300 mb-5">
              Nuestra red de fibra óptica se extiende a través de todo el territorio nacional,
              conectando las principales ciudades y centros económicos del país.
            </p>
          </AnimatedCard>

          <motion.div
            className="relative bg-gradient-to-br from-blue-900/20 to-indigo-900/20 border border-slate-700 rounded-2xl p-12 aspect-video max-w-3xl mx-auto"
            whileInView={{ scale: 0.9}}
            transition={{ duration: 0.5 }}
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
      <section className="py-12 bg-gradient-to-r from-slate-900 via-cyan-900 to-indigo-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <AnimatedTitle className="text-4xl font-bold mb-6">
            ¿Necesitas Saber Más?
          </AnimatedTitle>

          <AnimatedCard delay={0.2}>
            <p className="text-lg text-slate-300 mb-8">
              Contáctanos para descubrir cómo nuestra infraestructura y servicios
              pueden impulsar el éxito de tu empresa.
            </p>
          </AnimatedCard>

          <motion.div
            className="flex gap-4 justify-center flex-wrap"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Link href="/servicios">
              <motion.button
                className="bg-cyan-500 hover:bg-cyan-400 text-slate-900 px-10 py-4 rounded-xl font-semibold text-lg transition"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Ver Servicios
              </motion.button>
            </Link>
            <Link href="/contacto">
              <motion.button
                className="border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-900 px-10 py-4 rounded-xl font-semibold text-lg transition"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contactar
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
