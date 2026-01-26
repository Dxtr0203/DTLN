import { useEffect } from 'react';

/**
 * Hook para optimizar performance mediante caché de navegador
 * y desabilitar animaciones innecesarias
 */
export const usePerformanceOptimizations = () => {
  useEffect(() => {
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
  }, []);
};
