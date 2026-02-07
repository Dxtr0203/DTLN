import { Form, Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import LoginClienteLayout from '../layouts/LoginClienteLayout';
import { useTheme } from '../contexts/ThemeContext';
import { store } from '@/routes/login';
import { request } from '@/routes/password';
import { register } from '@/routes';

interface LoginClienteProps {
    status?: string;
    canResetPassword: boolean;
}

export default function LoginCliente({
    status,
    canResetPassword,
}: LoginClienteProps) {
    const { isDarkMode } = useTheme();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    };

    const features = [
        {
            icon: '🔐',
            title: 'Seguridad',
            description: 'Encriptación de nivel empresarial para tu cuenta',
        },
        {
            icon: '⚡',
            title: 'Acceso Rápido',
            description: 'Ingresa al portal en segundos',
        },
        {
            icon: '📱',
            title: 'Multiplataforma',
            description: 'Accede desde cualquier dispositivo',
        },
    ];

    return (
        <LoginClienteLayout>
            <Head title="Iniciar Sesión - DATALAN" />

            <div className="min-h-screen pt-20 lg:pt-32 pb-12 relative z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        {/* LADO IZQUIERDO - INFORMACIÓN */}
                        <motion.div variants={itemVariants} className="lg:order-1">
                            <motion.h1
                                className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-300 to-indigo-400 bg-clip-text text-transparent"
                                variants={itemVariants}
                            >
                                Portal de Clientes
                            </motion.h1>

                            <motion.p
                                className="text-lg text-gray-300 mb-8"
                                variants={itemVariants}
                            >
                                Accede a tu cuenta DATALAN para gestionar tu servicio, ver facturas y reportar incidencias.
                            </motion.p>

                            {/* BENEFICIOS */}
                            <motion.div
                                className="space-y-4 mb-8"
                                variants={containerVariants}
                            >
                                {features.map((feature, index) => (
                                    <motion.div
                                        key={index}
                                        className="flex gap-4 items-start group"
                                        variants={itemVariants}
                                    >
                                        <div className="text-3xl flex-shrink-0">{feature.icon}</div>
                                        <div>
                                            <h3 className="font-semibold text-cyan-300 group-hover:text-cyan-200 transition-colors">
                                                {feature.title}
                                            </h3>
                                            <p className="text-gray-400 text-sm">
                                                {feature.description}
                                            </p>
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>

                            {/* ESTADÍSTICAS */}
                            <motion.div
                                className="grid grid-cols-3 gap-4 pt-8 border-t border-cyan-500/20"
                                variants={containerVariants}
                            >
                                {[
                                    { number: '15K+', label: 'Clientes' },
                                    { number: '99.9%', label: 'Uptime' },
                                    { number: '24/7', label: 'Soporte' },
                                ].map((stat, index) => (
                                    <motion.div
                                        key={index}
                                        className="text-center"
                                        variants={itemVariants}
                                    >
                                        <div className="text-2xl font-bold text-cyan-400">
                                            {stat.number}
                                        </div>
                                        <div className="text-sm text-gray-400">
                                            {stat.label}
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </motion.div>

                        {/* LADO DERECHO - FORMULARIO */}
                        <motion.div
                            className="lg:order-2"
                            variants={itemVariants}
                        >
                            <motion.div
                                className={`relative rounded-2xl p-8 backdrop-blur-xl transition-all duration-300 ${
                                    isDarkMode
                                        ? 'bg-slate-800/50 border border-cyan-500/30 shadow-lg shadow-cyan-500/10'
                                        : 'bg-cyan-50/40 border border-blue-400/30 shadow-lg shadow-blue-400/10'
                                }`}
                                whileHover={{
                                    borderColor: isDarkMode ? 'rgb(34, 211, 238)' : 'rgb(59, 130, 246)',
                                    boxShadow: isDarkMode
                                        ? '0 0 30px rgba(34, 211, 238, 0.2)'
                                        : '0 0 30px rgba(59, 130, 246, 0.2)',
                                }}
                                transition={{ duration: 0.3 }}
                            >
                                {/* Decoración de fondo */}
                                <div className="absolute inset-0 rounded-2xl overflow-hidden">
                                    <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-b from-cyan-500/20 to-transparent rounded-full blur-3xl" />
                                    <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-t from-indigo-500/20 to-transparent rounded-full blur-3xl" />
                                </div>

                                <div className="relative z-10">
                                    <motion.h2
                                        className="text-2xl font-bold mb-6 text-cyan-300"
                                        variants={itemVariants}
                                    >
                                        Inicia Sesión
                                    </motion.h2>

                                    <Form
                                        {...store.form()}
                                        resetOnSuccess={['password']}
                                        className="space-y-6"
                                    >
                                        {({ processing, errors }) => (
                                            <>
                                                {/* EMAIL */}
                                                <motion.div variants={itemVariants}>
                                                    <label className="block text-sm font-medium text-gray-200 mb-2">
                                                        📧 Correo Electrónico
                                                    </label>
                                                    <input
                                                        type="email"
                                                        name="email"
                                                        placeholder="tu@email.com"
                                                        required
                                                        autoFocus
                                                        className={`w-full px-4 py-3 rounded-lg backdrop-blur-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                                                            isDarkMode
                                                                ? 'bg-slate-700/50 border border-cyan-500/30 text-white placeholder-gray-500'
                                                                : 'bg-white/30 border border-cyan-400/30 text-gray-900 placeholder-gray-600'
                                                        } ${errors.email ? 'border-red-500' : ''}`}
                                                    />
                                                    {errors.email && (
                                                        <p className="text-red-400 text-sm mt-1">{errors.email}</p>
                                                    )}
                                                </motion.div>

                                                {/* PASSWORD */}
                                                <motion.div variants={itemVariants}>
                                                    <div className="flex justify-between items-center mb-2">
                                                        <label className="block text-sm font-medium text-gray-200">
                                                            🔒 Contraseña
                                                        </label>
                                                        {canResetPassword && (
                                                            <Link
                                                                href={request().url}
                                                                className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors font-medium"
                                                            >
                                                                ¿Olvidaste tu contraseña?
                                                            </Link>
                                                        )}
                                                    </div>
                                                    <input
                                                        type="password"
                                                        name="password"
                                                        placeholder="••••••••"
                                                        required
                                                        className={`w-full px-4 py-3 rounded-lg backdrop-blur-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                                                            isDarkMode
                                                                ? 'bg-slate-700/50 border border-cyan-500/30 text-white placeholder-gray-500'
                                                                : 'bg-white/30 border border-cyan-400/30 text-gray-900 placeholder-gray-600'
                                                        } ${errors.password ? 'border-red-500' : ''}`}
                                                    />
                                                    {errors.password && (
                                                        <p className="text-red-400 text-sm mt-1">{errors.password}</p>
                                                    )}
                                                </motion.div>

                                                {/* REMEMBER ME */}
                                                <motion.div
                                                    className="flex items-center gap-3"
                                                    variants={itemVariants}
                                                >
                                                    <input
                                                        type="checkbox"
                                                        id="remember"
                                                        name="remember"
                                                        className="w-4 h-4 rounded cursor-pointer accent-cyan-400"
                                                    />
                                                    <label
                                                        htmlFor="remember"
                                                        className="text-sm text-gray-300 cursor-pointer hover:text-gray-200 transition-colors"
                                                    >
                                                        Recuérdame en este dispositivo
                                                    </label>
                                                </motion.div>

                                                {/* BOTÓN SUBMIT */}
                                                <motion.button
                                                    type="submit"
                                                    disabled={processing}
                                                    className="w-full py-3 rounded-lg font-semibold text-white transition-all duration-300 relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
                                                    variants={itemVariants}
                                                    whileHover={!processing ? { scale: 1.02 } : {}}
                                                    whileTap={!processing ? { scale: 0.98 } : {}}
                                                >
                                                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-indigo-500 to-cyan-500 group-hover:via-indigo-400 transition-all duration-300" />
                                                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                                    <div className="relative flex items-center justify-center gap-2">
                                                        {processing ? (
                                                            <>
                                                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                                                Iniciando sesión...
                                                            </>
                                                        ) : (
                                                            <>
                                                                Inicia Sesión
                                                                <span>→</span>
                                                            </>
                                                        )}
                                                    </div>
                                                </motion.button>

                                                {/* DIVIDER */}
                                                <div className="flex items-center gap-4 my-6">
                                                    <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/0 to-cyan-500/30" />
                                                    <span className="text-sm text-gray-400">O</span>
                                                    <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/30 to-cyan-500/0" />
                                                </div>

                                                {/* REGISTRO */}
                                                <motion.div
                                                    className="text-center"
                                                    variants={itemVariants}
                                                >
                                                    <p className="text-sm text-gray-400">
                                                        ¿No tienes cuenta?{' '}
                                                        <Link
                                                            href={register().url}
                                                            className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors"
                                                        >
                                                            Regístrate aquí
                                                        </Link>
                                                    </p>
                                                </motion.div>

                                                {/* INFORMACIÓN DE CONTACTO */}
                                                <motion.div
                                                    className="pt-6 border-t border-cyan-500/20 text-center"
                                                    variants={itemVariants}
                                                >
                                                    <p className="text-xs text-gray-400 mb-3">
                                                        ¿Problemas al iniciar sesión?
                                                    </p>
                                                    <div className="flex items-center justify-center gap-4 text-sm">
                                                        <a
                                                            href="tel:+59134856000"
                                                            className="text-cyan-400 hover:text-cyan-300 transition-colors font-medium"
                                                        >
                                                            +591 3 485 6000
                                                        </a>
                                                        <span className="text-gray-600">•</span>
                                                        <a
                                                            href="mailto:soporte@datalan.bo"
                                                            className="text-cyan-400 hover:text-cyan-300 transition-colors font-medium"
                                                        >
                                                            soporte@datalan.bo
                                                        </a>
                                                    </div>
                                                </motion.div>
                                            </>
                                        )}
                                    </Form>
                                </div>
                            </motion.div>

                            {/* TRUST BADGE */}
                            <motion.div
                                className="mt-8 text-center"
                                variants={itemVariants}
                            >
                                <div className="flex items-center justify-center gap-6 text-sm text-gray-400">
                                    <div className="flex items-center gap-1">
                                        <span>🔒</span> SSL Seguro
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <span>✓</span> Datos Protegidos
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </LoginClienteLayout>
    );
}
