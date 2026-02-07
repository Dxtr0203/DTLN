<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SetCacheHeaders
{
    /**
     * Configurar headers de caché HTTP para optimizar rendimiento
     * Permite que navegadores y CDNs cacheen contenido apropiadamente
     */
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        // Si está en producción, agregar headers de cache
        if (app()->environment('production')) {
            // Archivos estáticos: cache largo (1 año)
            if ($this->isStaticAsset($request->path())) {
                $response->header('Cache-Control', 'public, max-age=31536000, immutable');
                $response->header('X-Content-Type-Options', 'nosniff');
            }
            // Páginas HTML: cache moderado (1 hora) con validación
            elseif ($request->method() === 'GET' && !$request->isJson()) {
                $response->header('Cache-Control', 'public, max-age=3600, must-revalidate');
                $response->header('Vary', 'Accept-Encoding, Accept');
            }
            // API responses: no cache, pero validar freshness
            else {
                $response->header('Cache-Control', 'private, no-cache, no-store, must-revalidate');
                $response->header('Pragma', 'no-cache');
                $response->header('Expires', '0');
            }

            // Agregar ETag para validación de cambios
            if ($response->getContent()) {
                $etag = 'W/"' . md5($response->getContent()) . '"';
                $response->header('ETag', $etag);

                // Si el cliente tiene el mismo ETag, responder con 304 Not Modified
                if ($request->header('If-None-Match') === $etag) {
                    return response(null, 304)->withHeaders($response->headers->all());
                }
            }
        }

        return $response;
    }

    /**
     * Detectar si es un recurso estático
     */
    private function isStaticAsset(string $path): bool
    {
        $staticExtensions = ['\.css$', '\.js$', '\.webp$', '\.png$', '\.jpg$', '\.jpeg$', '\.gif$', '\.svg$', '\.woff2?$'];

        foreach ($staticExtensions as $extension) {
            if (preg_match("#{$extension}#i", $path)) {
                return true;
            }
        }

        return false;
    }
}
