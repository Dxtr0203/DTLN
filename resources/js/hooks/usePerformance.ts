import { useEffect } from 'react';

/**
 * Hook para optimizar performance mediante caché de navegador
 * y desabilitar animaciones innecesarias
 */
export const usePerformanceOptimizations = () => {
  useEffect(() => {
    // Registrar Service Worker para caché offline
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js')
        .catch(() => {
          // Service worker no disponible, ignorar
        });
    }

    // Detectar conexión lenta y ajustar animaciones
    if ('connection' in navigator) {
      const connection = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
      
      if (connection) {
        const updateAnimationPreferences = () => {
          const effectiveType = connection.effectiveType;
          const saveData = connection.saveData;

          if (effectiveType === 'slow-2g' || effectiveType === '2g' || saveData) {
            // Conexión lenta: desabilitar animaciones complejas
            document.documentElement.style.setProperty('--animation-duration', '0.1s');
            document.documentElement.style.setProperty('--animation-enabled', 'false');
          } else {
            // Conexión rápida: permitir animaciones
            document.documentElement.style.setProperty('--animation-duration', '0.3s');
            document.documentElement.style.setProperty('--animation-enabled', 'true');
          }
        };

        updateAnimationPreferences();
        connection.addEventListener('change', updateAnimationPreferences);

        return () => {
          connection.removeEventListener('change', updateAnimationPreferences);
        };
      }
    }

    // Optimizar scroll performance
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          // Scroll optimizado con RAF
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
};

/**
 * Hook para lazy load componentes pesados
 */
export const useLazyComponent = (componentLoader: () => Promise<any>, options = {}) => {
  useEffect(() => {
    // Cargar componente cuando el navegador esté inactivo
    if ('requestIdleCallback' in window) {
      (window as any).requestIdleCallback(() => {
        componentLoader().catch(() => {
          // Ignorar errores de carga
        });
      });
    } else {
      // Fallback para navegadores que no soportan requestIdleCallback
      setTimeout(() => {
        componentLoader().catch(() => {
          // Ignorar errores de carga
        });
      }, 2000);
    }
  }, [componentLoader]);
};
