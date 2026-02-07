import { wayfinder } from '@laravel/vite-plugin-wayfinder';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import laravel from 'laravel-vite-plugin';
import { defineConfig } from 'vite';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.tsx'],
            ssr: 'resources/js/ssr.tsx',
            refresh: true,
        }),
        react({
            babel: {
                plugins: ['babel-plugin-react-compiler'],
            },
        }),
        tailwindcss(),
        wayfinder({
            formVariants: true,
        }),
    ],
    esbuild: {
        jsx: 'automatic',
    },
    build: {
        // Optimizaciones de build para mejor performance
        minify: 'terser',
        terserOptions: {
            compress: {
                drop_console: true, // Remover console.log en producción
            },
        },
        rollupOptions: {
            output: {
                manualChunks: {
                    // Separar vendor código para mejor caching
                    'vendor-react': ['react', 'react-dom', '@inertiajs/react'],
                    'vendor-motion': ['framer-motion'],
                    'vendor-ui': ['clsx', 'lucide-react'],
                },
            },
        },
        // Aumentar límite de chunk para menos requests
        chunkSizeWarningLimit: 1000,
        reportCompressedSize: false,
        cssCodeSplit: true,
        sourcemap: false, // Desactivar sourcemaps en producción
    },
    server: {
        // Optimizaciones para desarrollo
        middlewareMode: false,
        hmr: {
            protocol: 'ws',
            host: 'localhost',
            port: 5173,
        },
    },
    resolve: {
        extensions: ['.ts', '.tsx', '.js', '.jsx'],
    },
    optimizeDeps: {
        // Optimizar dependencias
        include: ['react', 'react-dom', 'framer-motion', '@inertiajs/react'],
        exclude: ['lucide-react'],
    },
});
