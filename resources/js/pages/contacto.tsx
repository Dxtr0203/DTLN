import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { FormEvent, useState } from 'react';
import { AnimatedTitle, AnimatedCard } from '../components/AnimatedElements';
import { useTheme } from '../contexts/ThemeContext';

export default function Contacto() {
  const { isDarkMode } = useTheme();
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    empresa: '',
    telefono: '',
    asunto: '',
    mensaje: '',
  });

  const [enviado, setEnviado] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    // Aquí iría tu lógica para enviar el formulario
    console.log('Formulario enviado:', formData);
    setEnviado(true);
    setTimeout(() => {
      setEnviado(false);
      setFormData({
        nombre: '',
        email: '',
        empresa: '',
        telefono: '',
        asunto: '',
        mensaje: '',
      });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email Ventas',
      value: 'ventas@datalanbo.com',
      link: 'mailto:ventas@datalanbo.com',
    },
    {
      icon: '📧',
      title: 'Email General',
      value: 'datalanlp@datalanbo.com',
      link: 'mailto:datalanlp@datalanbo.com',
    },
    {
      icon: '📞',
      title: 'Teléfono 1',
      value: '(+591) 2 338033',
      link: 'tel:+591233303',
    },
    {
      icon: '📞',
      title: 'Teléfono 2',
      value: '(+591) 2 204572',
      link: 'tel:+591224057',
    },
    {
      icon: '📞',
      title: 'Teléfono 3',
      value: '(+591) 705 67872',
      link: 'tel:+591705677872',
    },
    {
      icon: '📞',
      title: 'Teléfono 4',
      value: '(+591) 705 11549',
      link: 'tel:+591705111549',
    },
    {
      icon: '📍',
      title: 'Ubicación',
      value: 'Av. Camacho casi Esq. Ayacucho No. 1227, Edificio Krsul Piso 3 Of. 311, La Paz - Bolivia',
      link: '#',
    },
    {
      icon: '⏰',
      title: 'Horario',
      value: 'Lun-Vie: 8:00 - 18:00',
      link: '#',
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
            Contáctanos
            <span className="block text-cyan-400">Estamos aquí para ayudarte</span>
          </AnimatedTitle>

          <AnimatedCard delay={0.2}>
            <p className="text-lg text-slate-300 max-w-3xl">
              ¿Necesitas información sobre nuestros servicios? Nuestro equipo de expertos está disponible
              para resolver todas tus preguntas y diseñar la solución perfecta para tu empresa.
            </p>
          </AnimatedCard>
        </div>
        </section>

      {/* Información de Contacto */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-8 lg:px-12">
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {contactInfo.map((info, index) => (
              <motion.a
                key={index}
                href={info.link}
                variants={itemVariants}
                className={`group p-6 rounded-xl border transition-all duration-3000 text-center ${
                  isDarkMode 
                    ? 'bg-slate-800/40 border-slate-700/50 hover:border-cyan-500 hover:shadow-lg hover:shadow-cyan-500/20' 
                    : 'bg-gray-700/45 border-gray-600/35 hover:border-gray-600 hover:shadow-lg hover:shadow-gray-500/20'
                }`}
                style={{ backdropFilter: 'blur(12px)' }}
              >
                <div className="text-4xl mb-4">{info.icon}</div>
                <h3 className="text-sm uppercase tracking-wider text-slate-400 mb-2">{info.title}</h3>
                <p className="text-sm md:text-base font-semibold text-white group-hover:text-cyan-400 transition break-words">
                  {info.value}
                </p>
              </motion.a>
            ))}
          </motion.div>

          {/* Formulario de Contacto */}
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className={`rounded-2xl border p-8 transition-all duration-3000 ${
                isDarkMode 
                  ? 'bg-slate-800/40 border-slate-700/50' 
                  : 'bg-gray-700/45 border-gray-600/35'
              }`}
              style={{ backdropFilter: 'blur(12px)' }}
            >
              <h2 className="text-3xl font-bold mb-8 text-center">Envíanos un mensaje</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Nombre */}
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <label className="block text-sm font-medium mb-2 text-slate-300">Nombre</label>
                    <input
                      type="text"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      required
                      className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition"
                      placeholder="Tu nombre"
                    />
                  </motion.div>

                  {/* Email */}
                  <motion.div
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <label className="block text-sm font-medium mb-2 text-slate-300">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition"
                      placeholder="tu@email.com"
                    />
                  </motion.div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Empresa */}
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <label className="block text-sm font-medium mb-2 text-slate-300">Empresa</label>
                    <input
                      type="text"
                      name="empresa"
                      value={formData.empresa}
                      onChange={handleChange}
                      className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition"
                      placeholder="Tu empresa"
                    />
                  </motion.div>

                  {/* Teléfono */}
                  <motion.div
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <label className="block text-sm font-medium mb-2 text-slate-300">Teléfono</label>
                    <input
                      type="tel"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleChange}
                      className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition"
                      placeholder="+591 7XX XX XXX"
                    />
                  </motion.div>
                </div>

                {/* Asunto */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <label className="block text-sm font-medium mb-2 text-slate-300">Asunto</label>
                  <select
                    name="asunto"
                    value={formData.asunto}
                    onChange={handleChange}
                    required
                    className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition"
                  >
                    <option value="">Selecciona un asunto</option>
                    <option value="Información de servicios">Información de servicios</option>
                    <option value="Cotización">Cotización</option>
                    <option value="Soporte técnico">Soporte técnico</option>
                    <option value="Otro">Otro</option>
                  </select>
                </motion.div>

                {/* Mensaje */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <label className="block text-sm font-medium mb-2 text-slate-300">Mensaje</label>
                  <textarea
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition resize-none"
                    placeholder="Cuéntanos cómo podemos ayudarte..."
                  />
                </motion.div>

                {/* Botón de envío */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <motion.button
                    type="submit"
                    disabled={enviado}
                    className={`w-full py-4 rounded-lg font-semibold text-lg transition ${
                      enviado
                        ? 'bg-green-500 text-white'
                        : 'bg-cyan-500 hover:bg-cyan-400 text-slate-900'
                    }`}
                    whileHover={!enviado ? { scale: 1.02 } : {}}
                    whileTap={!enviado ? { scale: 0.98 } : {}}
                  >
                    {enviado ? '✓ Mensaje enviado' : 'Enviar mensaje'}
                  </motion.button>
                </motion.div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24 bg-gradient-to-r from-slate-900 via-cyan-900 to-indigo-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <AnimatedTitle className="text-4xl font-bold mb-6">
            ¿Prefieres una llamada rápida?
          </AnimatedTitle>

          <AnimatedCard delay={0.2}>
            <p className="text-lg text-slate-300 mb-8">
              Nuestro equipo de ventas está disponible para una consulta gratuita y sin compromiso.
            </p>
          </AnimatedCard>

          <motion.a
            href="tel:+591705677872"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
          >
            <motion.button
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-900 px-10 py-4 rounded-xl font-semibold text-lg transition inline-block"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Llamar ahora
            </motion.button>
          </motion.a>
        </div>
      </section>
    </main>
  );
}
