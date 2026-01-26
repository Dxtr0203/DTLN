import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { AnimatedTitle, AnimatedButton, AnimatedCard } from '../components/AnimatedElements';
import { useTheme } from '../contexts/ThemeContext';

export default function Welcome() {
  console.log('Welcome component loaded - NEW VERSION 2026-01-26');
  const { isDarkMode } = useTheme();

  const testimonios = [
    {
      nombre: 'Empresa XYZ',
      rol: 'Gerente de TI',
      comentario: 'Datalan nos ha proporcionado la mejor conectividad. Excelente servicio 24/7.',
      icon: '⭐⭐⭐⭐⭐',
    },
    {
      nombre: 'Instituto ABC',
      rol: 'Director de Operaciones',
      comentario: 'La infraestructura de fibra óptica de Datalan es confiable y de alta velocidad.',
      icon: '⭐⭐⭐⭐⭐',
    },
    {
      nombre: 'Financiera DEF',
      rol: 'CTO',
      comentario: 'Soporte técnico impecable y disponibilidad de red garantizada. Muy recomendado.',
      icon: '⭐⭐⭐⭐⭐',
    },
  ];

  const ventajas = [
    {
      icon: '🚀',
      title: 'Velocidad Ultra Rápida',
      description: 'Conexiones de hasta 10Gbps con latencia mínima para operaciones críticas.',
    },
    {
      icon: '🔒',
      title: 'Seguridad Garantizada',
      description: 'Red propia de fibra óptica con cifrado de extremo a extremo.',
    },
    {
      icon: '📊',
      title: 'Escalabilidad',
      description: 'Aumenta tu ancho de banda bajo demanda sin interrupciones.',
    },
    {
      icon: '🌍',
      title: 'Cobertura Nacional',
      description: 'Presencia en todas las principales ciudades de Bolivia.',
    },
    {
      icon: '💼',
      title: 'Soporte Profesional',
      description: 'Equipo técnico especializado disponible 24/7/365.',
    },
    {
      icon: '💰',
      title: 'Precios Competitivos',
      description: 'Soluciones de telecomunicaciones con la mejor relación calidad-precio.',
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
    <main className="text-white overflow-hidden">
      {/* HERO CON BANNER */}
      <section className="min-h-screen flex items-center relative pt-16 overflow-hidden">
        {/* Fondo con imagen */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: 'url(/images/banners/fondo.webp)' }}
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900/80 to-indigo-900/80" />
        
        {/* Contenido */}
        <div className="max-w-6xl mx-auto px-8 lg:px-12 w-full relative z-10">
          <AnimatedTitle className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Conectamos empresas al futuro
            <span className="block text-cyan-400">con fibra óptica de alto rendimiento</span>
          </AnimatedTitle>
          
          <AnimatedCard delay={0.2}>
            <p className="text-xl text-slate-300 max-w-2xl mb-10">
              Soluciones de telecomunicaciones integrales diseñadas para empresas que requieren conectividad 
              confiable, rápida y segura. 15+ años transformando la industria en Bolivia.
            </p>
          </AnimatedCard>

          <motion.div 
            className="flex gap-4 flex-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link href="/servicios">
              <AnimatedButton className="bg-cyan-500 hover:bg-cyan-400 text-slate-900 px-8 py-4 rounded-xl font-semibold transition text-lg">
                Explorar Servicios
              </AnimatedButton>
            </Link>
            <Link href="/contacto">
              <AnimatedButton className="border border-cyan-400 text-cyan-400 px-8 py-4 rounded-xl hover:bg-cyan-400 hover:text-slate-900 transition text-lg">
                Solicitar Demo Gratis
              </AnimatedButton>
            </Link>
          </motion.div>

          <motion.div
            className="mt-16 flex gap-8 text-slate-400"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <div className="flex items-center gap-2">
              <span className="text-2xl">✓</span>
              <span>Infraestructura Propia</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">✓</span>
              <span>SLA 99.9%</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">✓</span>
              <span>Soporte 24/7/365</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* VENTAJAS DESTACADAS */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-8 lg:px-12">
          <AnimatedTitle className="text-4xl font-bold text-center mb-16">
            ¿Por qué elegir Datalan?
          </AnimatedTitle>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {ventajas.map((ventaja, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm p-8 rounded-2xl border border-slate-700 hover:border-cyan-500 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {ventaja.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-cyan-400 transition">
                  {ventaja.title}
                </h3>
                <p className="text-slate-400">{ventaja.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CÓMO FUNCIONA */}
      <section className="py-24 bg-slate-900/50">
        <div className="max-w-6xl mx-auto px-8 lg:px-12">
          <AnimatedTitle className="text-4xl font-bold text-center mb-16">
            Proceso Simple en 3 Pasos
          </AnimatedTitle>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              {
                paso: '01',
                titulo: 'Consulta',
                descripcion: 'Analiza tus necesidades y diseña una solución personalizada.',
              },
              {
                paso: '02',
                titulo: 'Implementación',
                descripcion: 'Instalación profesional de la infraestructura y configuración.',
              },
              {
                paso: '03',
                titulo: 'Soporte Continuo',
                descripcion: 'Monitoreo 24/7 y asistencia técnica permanente.',
              },
            ].map((paso, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative"
              >
                <div className="text-6xl font-bold text-cyan-500/20 mb-4">{paso.paso}</div>
                <h3 className="text-2xl font-bold text-white mb-3 relative -mt-8">
                  {paso.titulo}
                </h3>
                <p className="text-slate-400 mb-6">{paso.descripcion}</p>
                
                {index < 2 && (
                  <motion.div
                    className="hidden md:block absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-8 lg:px-12">
          <AnimatedTitle className="text-4xl font-bold text-center mb-16">
            Lo que dicen nuestros clientes
          </AnimatedTitle>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {testimonios.map((testimonio, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`p-8 rounded-2xl border transition-all duration-2000 ${
                  isDarkMode 
                    ? 'bg-slate-800/40 border-slate-700/50 hover:border-cyan-500' 
                    : 'bg-blue-100/20 border-blue-300/30 hover:border-blue-400'
                }`}
                style={{ backdropFilter: 'blur(12px)' }}
              >
                <div className="text-2xl mb-4">{testimonio.icon}</div>
                <p className="text-slate-300 mb-6 italic">"{testimonio.comentario}"</p>
                <div className="border-t border-slate-700 pt-4">
                  <p className="font-bold text-white">{testimonio.nombre}</p>
                  <p className="text-sm text-slate-400">{testimonio.rol}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* COMPARATIVA */}
      <section className="py-24 bg-slate-900/50">
        <div className="max-w-6xl mx-auto px-8 lg:px-12">
          <AnimatedTitle className="text-4xl font-bold text-center mb-16">
            Nuestras Soluciones
          </AnimatedTitle>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { nombre: 'Transmisión de Datos', velocidad: 'Punto a Punto/Multipunto' },
              { nombre: 'Internet Empresarial', velocidad: 'Hasta 10Gbps' },
              { nombre: 'Consultoría IT', velocidad: 'Diseño Personalizado' },
              { nombre: 'Soporte 24/7', velocidad: 'Respuesta Inmediata' },
            ].map((solucion, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-gradient-to-br from-cyan-500/10 to-indigo-500/10 border border-slate-700 rounded-xl p-6 hover:border-cyan-500 transition-all duration-300 text-center"
              >
                <h3 className="text-lg font-bold text-white mb-2">{solucion.nombre}</h3>
                <p className="text-cyan-400 font-semibold">{solucion.velocidad}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-32 bg-gradient-to-r from-slate-900 via-cyan-900 to-indigo-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <AnimatedTitle className="text-5xl font-bold mb-6">
            Transforma tu conectividad hoy
          </AnimatedTitle>

          <AnimatedCard delay={0.2}>
            <p className="text-xl text-slate-300 mb-10">
              Más de 500 empresas confían en Datalan para sus necesidades de telecomunicaciones.
              Únete a ellas y descubre la diferencia.
            </p>
          </AnimatedCard>

          <motion.div
            className="flex gap-4 justify-center flex-wrap"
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
            <Link href="/productos">
              <motion.button
                className="border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-900 px-10 py-4 rounded-xl font-semibold text-lg transition"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Ver Catálogo
              </motion.button>
            </Link>
          </motion.div>

          <motion.p
            className="mt-8 text-slate-400"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            📞 Llamanos: +591 705 67872 | 📧 Email: ventas@datalanbo.com
          </motion.p>
        </div>
      </section>
    </main>
  );
}
