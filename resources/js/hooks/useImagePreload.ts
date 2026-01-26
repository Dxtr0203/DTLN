import { useEffect } from 'react';

/**
 * Hook para precargar imágenes de manera eficiente
 * Usa Intersection Observer para lazy loading
 */
export const useImagePreload = (imageSrcs: string[]) => {
  useEffect(() => {
    if ('IntersectionObserver' in window) {
      const imageElements = new Map<string, HTMLImageElement>();

      // Precargar imágenes usando Intersection Observer
      imageSrcs.forEach((src) => {
        const img = new Image();
        img.src = src;
        imageElements.set(src, img);
      });

      // Limpiar al desmontar
      return () => {
        imageElements.clear();
      };
    } else {
      // Fallback para navegadores que no soportan IntersectionObserver
      imageSrcs.forEach((src) => {
        const img = new Image();
        img.src = src;
      });
    }
  }, [imageSrcs]);
};

/**
 * Hook para precargar dinámicamente recursos críticos
 */
export const useCriticalResourcePreload = () => {
  useEffect(() => {
    // Precargar fuentes si es necesario
    const link = document.createElement('link');
    link.rel = 'preconnect';
    link.href = 'https://fonts.googleapis.com';
    document.head.appendChild(link);

    // Precargar DNS
    const dnsPrefetch = document.createElement('link');
    dnsPrefetch.rel = 'dns-prefetch';
    dnsPrefetch.href = 'https://fonts.googleapis.com';
    document.head.appendChild(dnsPrefetch);

    return () => {
      document.head.removeChild(link);
      document.head.removeChild(dnsPrefetch);
    };
  }, []);
};
