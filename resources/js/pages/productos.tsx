import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { AnimatedTitle, AnimatedCard } from '../components/AnimatedElements';
import { useTheme } from '../contexts/ThemeContext';

export default function Productos() {
  const { isDarkMode } = useTheme();
  const productos = [
    {
      nombre: 'Media Converter',
      especificacion: '100 Mbps / 1 Gbps',
      descripcion: 'Convierte señales de fibra óptica a Ethernet y viceversa',
      icon: '🔄',
      caracteristicas: ['Bajo latency', 'Hot-swappable', 'Automatic failover'],
    },
    {
      nombre: 'Módulos',
      especificacion: '100 Mbps / 1 Gbps / 10 Gbps',
      descripcion: 'Módulos transceptores de alta velocidad para comunicaciones',
      icon: '🔌',
      caracteristicas: ['Multi-velocidad', 'Pluggable modules', 'Signal detection'],
    },
    {
      nombre: 'Fibra Óptica',
      especificacion: 'LC-SC/LC-LC/SC-APC',
      descripcion: 'Cables de fibra óptica de diferentes especificaciones',
      icon: '📍',
      caracteristicas: ['Alta precisión', 'Baja atenuación', 'Conectores certificados'],
    },
    {
      nombre: 'Patch Cord de Red',
      especificacion: 'CAT 5E / CAT 6',
      descripcion: 'Cables de red certificados para conexiones confiables',
      icon: '🧵',
      caracteristicas: ['Certificado', 'Bajo crosstalk', 'Máxima velocidad'],
    },
    {
      nombre: 'Switch',
      especificacion: 'Administrable',
      descripcion: 'Switches administrables para redes empresariales',
      icon: '🔀',
      caracteristicas: ['VLAN support', 'QoS management', 'Port mirroring'],
    },
    {
      nombre: 'Modem',
      especificacion: 'ADSL',
      descripcion: 'Módems ADSL para conexiones de internet',
      icon: '📞',
      caracteristicas: ['Conexión rápida', 'WiFi integrado', 'Soporte técnico'],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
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
          style={{ backgroundImage: 'url(/images/banners/fondo2.webp)' }}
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
            Catálogo de Productos
            <span className="block text-cyan-400">Tecnología de Telecomunicaciones</span>
          </AnimatedTitle>

          <AnimatedCard delay={0.2}>
            <p className="text-lg text-slate-300 max-w-3xl">
              Ofrecemos productos y material de telecomunicaciones de la mejor calidad de las marcas proveedoras líderes
              y más reconocidas del mercado.
            </p>
          </AnimatedCard>
        </div>
        </section>

      {/* Grid de Productos */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-8 lg:px-12">
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {productos.map((producto, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`group relative p-8 rounded-2xl border transition-all duration-3000 ${
                  isDarkMode 
                    ? 'bg-slate-800/40 border-slate-700/50 hover:border-cyan-500 hover:shadow-lg hover:shadow-cyan-500/20' 
                    : 'bg-gray-700/45 border-gray-600/35 hover:border-gray-600 hover:shadow-lg hover:shadow-gray-500/20'
                }`}
                whileHover={{ y: -8 }}
                style={{ backdropFilter: 'blur(12px)' }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10">
                  <div className="text-6xl mb-4">{producto.icon}</div>

                  <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-cyan-400 transition">
                    {producto.nombre}
                  </h3>

                  <div className="inline-block mb-4 px-4 py-2 bg-cyan-500/20 border border-cyan-500/40 rounded-full">
                    <p className="text-sm text-cyan-300 font-semibold">{producto.especificacion}</p>
                  </div>

                  <p className="text-slate-400 mb-6">{producto.descripcion}</p>

                  <div className="space-y-2 mb-6">
                    {producto.caracteristicas.map((caracteristica, i) => (
                      <motion.div
                        key={i}
                        className="flex items-center gap-2 text-slate-300"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                        {caracteristica}
                      </motion.div>
                    ))}
                  </div>

                  <motion.button
                    className="w-full bg-cyan-500/20 border border-cyan-500 text-cyan-300 hover:bg-cyan-500 hover:text-slate-900 py-3 rounded-lg font-semibold transition"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Ver Detalles
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Información de Marcas */}
      <section className={`py-24 transition-all duration-2000 ${
        isDarkMode 
          ? 'bg-slate-900/50' 
          : 'bg-blue-50/10'
      }`}>
        <div className="max-w-6xl mx-auto px-8 lg:px-12 text-center">
          <AnimatedTitle className="text-4xl font-bold mb-8">
            Marcas Líderes
          </AnimatedTitle>

          <AnimatedCard>
            <p className="text-lg text-slate-300 mb-12 max-w-3xl mx-auto">
              Trabajamos con los mejores fabricantes de telecomunicaciones a nivel mundial, garantizando
              productos de calidad, confiabilidad y soporte técnico profesional.
            </p>
          </AnimatedCard>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
          >
            {['Cisco', 'Huawei', 'Nokia', 'Juniper'].map((marca, index) => (
              <motion.div
                key={index}
                className={`rounded-lg p-6 transition-all duration-2000 ${
                  isDarkMode 
                    ? 'bg-slate-800/40 border border-slate-700 hover:border-cyan-500' 
                    : 'bg-blue-100/20 border border-blue-300/30 hover:border-blue-400'
                }`}
                whileHover={{ scale: 1.05 }}
                style={{ backdropFilter: 'blur(8px)' }}
              >
                <p className="text-lg font-semibold text-cyan-400">{marca}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-slate-900 via-cyan-900 to-indigo-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <AnimatedTitle className="text-4xl font-bold mb-6">
            ¿Necesitas un producto específico?
          </AnimatedTitle>

          <AnimatedCard delay={0.2}>
            <p className="text-lg text-slate-300 mb-8">
              Contáctanos para consultas sobre productos especiales, cotizaciones o proyectos personalizados.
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
                Solicitar Cotización
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
