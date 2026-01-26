import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { AnimatedTitle, AnimatedCard } from '../components/AnimatedElements';
import { useTheme } from '../contexts/ThemeContext';

export default function Blog() {
  const { isDarkMode } = useTheme();
  const articulos = [
    {
      id: 1,
      titulo: 'Fibra Óptica',
      fecha: '05 de Mayo de 2020',
      categoria: 'Telecomunicaciones',
      descripcion:
        'La fibra óptica es un medio físico de transmisión de información, usual en las redes de comunicación por su gran ancho de banda...',
      icono: '🌐',
      contenido:
        'La fibra óptica es un medio de transmisión de información basado en el envío de pulsos de luz a través de fibras de vidrio o plástico. Es uno de los medios más utilizados en telecomunicaciones modernas.',
    },
    {
      id: 2,
      titulo: 'Historia del Internet',
      fecha: '21 de Abril de 2020',
      categoria: 'Tecnología',
      descripcion:
        'Internet es sin lugar a dudas una de las más grandes invenciones del siglo XX. Desde sus orígenes abrió la puerta a nuevos desarrollos tecnológicos...',
      icono: '💻',
      contenido:
        'El internet comenzó como un proyecto militar en los años 60 y ha evolucionado hasta convertirse en la red global que conocemos hoy.',
    },
    {
      id: 3,
      titulo: 'Topologías de Red',
      fecha: '03 de Abril de 2020',
      categoria: 'Telecomunicaciones',
      descripcion:
        'La topología de red se representa normalmente mediante un dibujo de líneas y objetos que muestran la forma en que se conectan los dispositivos...',
      icono: '🔗',
      contenido:
        'Existen diferentes tipos de topologías de red como la topología en estrella, en malla, en anillo, entre otras. Cada una tiene sus ventajas y desventajas.',
    },
    {
      id: 4,
      titulo: 'Protégete del Coronavirus',
      fecha: '21 de Marzo de 2020',
      categoria: 'Noticias',
      descripcion:
        '¿Qué es el coronavirus? La enfermedad por coronavirus (COVID-19) es una enfermedad infecciosa causada por el virus SARS-CoV-2...',
      icono: '🛡️',
      contenido:
        'Es importante mantenerse informado sobre las medidas de prevención y seguir las recomendaciones de las autoridades sanitarias.',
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
          style={{ backgroundImage: 'url(/images/banners/fondo3.webp)' }}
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
            Nuestro Blog
            <span className="block text-cyan-400">Noticias y Material Educativo</span>
          </AnimatedTitle>
          <AnimatedCard delay={0.2}>
            <p className="text-lg text-slate-300 max-w-3xl">
              Visita nuestro blog donde compartimos experiencias, noticias y material educativo sobre telecomunicaciones
              y tecnología.
            </p>
          </AnimatedCard>
        </div>
        </section>

      {/* Artículos */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-8 lg:px-12">
          <motion.div
            className="grid md:grid-cols-2 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {articulos.map((articulo) => (
              <motion.article
                key={articulo.id}
                variants={itemVariants}
                className={`group transition-all duration-3000 border rounded-2xl overflow-hidden ${
                  isDarkMode 
                    ? 'bg-slate-800/40 border-slate-700/50 hover:border-cyan-500 hover:shadow-lg hover:shadow-cyan-500/20' 
                    : 'bg-gray-700/45 border-gray-600/35 hover:border-gray-600 hover:shadow-lg hover:shadow-gray-500/20'
                }`}
                style={{ backdropFilter: 'blur(12px)' }}
              >
                <div className="relative h-48 bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 flex items-center justify-center overflow-hidden">
                  <div className="text-8xl opacity-30 group-hover:scale-110 transition-transform duration-300">
                    {articulo.icono}
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-block px-3 py-1 bg-cyan-500/20 border border-cyan-500/40 rounded-full">
                      <p className="text-xs font-semibold text-cyan-300">{articulo.categoria}</p>
                    </span>
                    <span className="text-xs text-slate-500">{articulo.fecha}</span>
                  </div>

                  <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-cyan-400 transition">
                    {articulo.titulo}
                  </h3>

                  <p className="text-slate-400 mb-6 line-clamp-3">{articulo.descripcion}</p>

                  <motion.button
                    className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-semibold transition"
                    whileHover={{ x: 5 }}
                  >
                    Leer más
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.button>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-slate-900/50">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <AnimatedTitle className="text-4xl font-bold mb-6">
            No te pierdas nuestras actualizaciones
          </AnimatedTitle>

          <AnimatedCard delay={0.2}>
            <p className="text-lg text-slate-300 mb-8">
              Suscríbete a nuestro newsletter para recibir los últimos artículos, noticias y actualizaciones sobre
              telecomunicaciones.
            </p>
          </AnimatedCard>

          <motion.form
            className="flex gap-4 max-w-md mx-auto"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
          >
            <input
              type="email"
              placeholder="Tu correo electrónico"
              className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition"
            />
            <motion.button
              type="submit"
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-900 px-6 py-3 rounded-lg font-semibold transition whitespace-nowrap"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Suscribir
            </motion.button>
          </motion.form>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-slate-900 via-cyan-900 to-indigo-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <AnimatedTitle className="text-4xl font-bold mb-6">
            ¿Tienes una pregunta?
          </AnimatedTitle>

          <AnimatedCard delay={0.2}>
            <p className="text-lg text-slate-300 mb-8">
              Nuestro equipo de expertos está disponible para responder todas tus dudas sobre telecomunicaciones y
              tecnología.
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
                Contactar Ahora
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
