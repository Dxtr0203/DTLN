<?php

return [
    /**
     * Configuración de Performance y Caché
     */
    
    // Habilitar caché de vistas compiladas
    'view_cache' => env('VIEW_CACHE', false),
    
    // Tiempo de caché para assets estáticos (en segundos)
    'asset_cache_time' => 31536000, // 1 año
    
    // Configuración de compresión
    'compression' => [
        'enabled' => true,
        'level' => 6, // 1-9, mayor = más compresión pero más lento
        'min_length' => 1024, // Mínimo bytes para comprimir
    ],
    
    // Configuración de caché HTTP
    'http_cache' => [
        'enabled' => true,
        'max_age' => 3600, // Segundos
        'public' => true,
    ],
    
    // Configuración de CDN (si aplica)
    'cdn' => [
        'enabled' => env('CDN_ENABLED', false),
        'url' => env('CDN_URL', ''),
    ],
    
    // Preload crítico
    'critical_resources' => [
        '/build/assets/app.css',
        '/images/logos/logo.png',
        '/images/banners/fondo.webp',
    ],
    
    // Lazy loading
    'lazy_loading' => [
        'enabled' => true,
        'placeholder' => 'blur',
        'threshold' => 0.1,
    ],
];
