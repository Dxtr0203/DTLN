/**
 * Hook para precargar dinámicamente recursos críticos
 * NOTA: Los navegadores modernos soportan lazy loading nativo con loading="lazy"
 * Este hook se mantiene para recursos que requieren preload explícito
 */
export const useCriticalResourcePreload = () => {
  // Los navegadores modernos manejan el preload de resources automáticamente
  // Solo es necesario para recursos muy críticos que necesiten precarga explícita
};
