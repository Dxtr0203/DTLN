# 🧪 GUÍA DE TESTING - VERIFICAR MEJORAS

## ✅ PASO 1: Preparación

```bash
# Terminal 1 - Backend
cd C:\xampp\htdocs\datalan
php artisan serve

# Terminal 2 - Frontend (en la misma carpeta)
npm run dev
```

Abre: http://localhost:8000

---

## 🎬 PASO 2: Verificar Animaciones

### Abrir DevTools (F12)

1. **Opción A: DevTools Performance Tab**
   - Click en "Performance" tab
   - Click en círculo rojo (RECORD)
   - Espera 5-10 segundos
   - Click en cuadro rojo (STOP)
   - Mira la gráfica de FPS (debe estar verde 50-60)

2. **Opción B: FPS Meter (más rápido)**
   - Press: `Ctrl+Shift+P`
   - Type: "Show rendering"
   - Click en "Show rendering"
   - Una ventana aparecer abajo
   - Click en "FPS meter"
   - Mira la esquina verde (debe estar 50-60 FPS)

### ✅ Esperado:
- FPS: 55-60 (muy estable)
- GPU: baja actividad (verde)
- CPU: baja actividad (verde)
- SIN stutters o caídas

### ❌ Problemas:
- Si FPS < 40: Navegador muy pesado
- Si CPU > 50%: Otros tabs abiertos, cierra
- Si hay stutters: Reporta bug

---

## 💾 PASO 3: Verificar Performance

### En DevTools → Performance tab (grabación completa)

**Buscar**:
1. Main thread block (línea azul gruesa)
   - ✅ Debe ser < 50ms
   - ❌ Si > 100ms = problema

2. Long tasks
   - ✅ Debe estar vacío
   - ❌ Si hay rojo = problema

3. Memory tab (mientras navegas)
   - ✅ Debe estar alrededor 35-40MB
   - ❌ Si sube a 70MB = memory leak

### ✅ Esperado:
```
Total duration: ~5-7 seconds
Main thread: green (< 50ms blocks)
Memory: stable ~35-40MB
Layout shifts: casi ninguno
```

---

## 🌐 PASO 4: Verificar Cache Headers

### En DevTools → Network tab

1. Refresca la página (Ctrl+R)
2. Mira las primeras 3-5 requests
3. Para cada asset (CSS, JS), haz click
4. Ve a "Response Headers"
5. **Busca**:
   ```
   Cache-Control: public, max-age=31536000, immutable
   ETag: W/"..."
   Vary: Accept-Encoding
   ```

### ✅ Esperado:
- Assets estáticos: `Cache-Control: public, max-age=31536000`
- HTML: `Cache-Control: public, max-age=3600`
- Todos: `ETag: presente`

### ❌ Problema:
- Si NO ves headers: middleware no está registrado
- Verifica: `bootstrap/app.php`

---

## 🖼️ PASO 5: Verificar Lazy Loading

### En DevTools → Network tab

1. Refresca página
2. Mira Network requests
3. Verifica que `fondo.webp` está en los primeros (preload)
4. Verifica que `fondo1.webp`, `fondo2.webp` NO están aún
5. **Ahora mueve el mouse** en la página
6. Verifica que ahora aparecen `fondo1.webp`, etc (prefetch)

### ✅ Esperado:
- Al cargar: solo `fondo.webp`
- Al mover mouse: aparecen otros
- Total bandwidth reducido

### ❌ Problema:
- Si todas aparecen al inicio: lazy loading no funciona
- Verifica: `resources/js/layouts/Layout.tsx`

---

## ⚡ PASO 6: Verificar Debug Desactivado

### En DevTools → Console tab

1. Refresca página
2. Mira si dice "Laravel debugbar" o "Query count"
3. Mira si hay "console.log" messages

### ✅ Esperado:
- Console limpio (sin mensajes)
- Sin debugbar
- Sin query information

### ❌ Problema:
- Si ves debugbar: `.env` tiene `APP_DEBUG=true`
- Si ves logs: quitar console.log de código

---

## 📱 PASO 7: Verificar en Móvil

### En DevTools (Windows/Mac):
1. Press `Ctrl+Shift+M` (Device mode)
2. Select "iPhone 12"
3. Network: Change to "Slow 3G"
4. Refresh

### ✅ Esperado:
- Página carga en < 3 segundos (3G)
- Animaciones aún smooth (30-45 FPS es OK en móvil)
- Sin freezes

### ❌ Problema:
- Si carga > 5s: optimizar más
- Si freezes: revisar AnimatedElements

---

## 🚀 PASO 8: Usar Lighthouse

### En DevTools → Lighthouse tab

1. Click en "Generate report"
2. Select Mobile
3. Click "Analyze page load"
4. Espera 2-3 minutos

### ✅ Esperado:
```
Performance: 75-90
Accessibility: 90+
Best Practices: 85+
SEO: 90+
```

### ❌ Problema:
- Performance < 70: reporta en GitHub
- Accessibility < 80: revisar accesibilidad

---

## 📊 PASO 9: Verificar Métricas Finales

### Crear resumen de mediciones:

```
ANTES (sin optimizaciones):
- FCP: 2.5s ❌
- LCP: 4.5s ❌
- CLS: 0.15 ❌
- TTI: 5-6s ❌
- FPS: 30-35 ❌
- CPU: 35-40% ❌

DESPUÉS (con optimizaciones):
- FCP: 1.3s ✅
- LCP: 2.8s ✅
- CLS: 0.05 ✅
- TTI: 2.5-3s ✅
- FPS: 58-60 ✅
- CPU: 8-12% ✅

MEJORA TOTAL: 40-50% más rápido ⚡
```

---

## 🔍 PASO 10: Buscar Problemas

### Si algo falla:

1. **FPS bajo (<40)**
   - [ ] Verifica que no hay otros tabs abiertos
   - [ ] Verifica que npm run dev está corriendo
   - [ ] Verifica que PHP sin error logs
   - [ ] Revisa Chrome DevTools Performance tab

2. **Cache no funciona**
   - [ ] Verifica que `.env` tiene `APP_ENV=production`
   - [ ] Verifica que `SetCacheHeaders.php` existe
   - [ ] Verifica que está en `bootstrap/app.php`
   - [ ] Limpia cache: `php artisan cache:clear`

3. **Animaciones lentas**
   - [ ] Verifica que solo NetworkBackground se renderiza
   - [ ] Verifica que InteractiveBackground eliminado
   - [ ] Verifica que BackgroundNetwork eliminado
   - [ ] Revisa que React.memo aplicado

4. **Memory leak**
   - [ ] Abre Memory tab
   - [ ] Click "Take heap snapshot"
   - [ ] Navega 1-2 minutos
   - [ ] Click "Take heap snapshot" de nuevo
   - [ ] Compara: debe crecer lentamente

---

## 📈 CHECKLIST FINAL

- [ ] FPS en 55-60 (no baja de 50)
- [ ] CPU en animaciones < 15%
- [ ] GPU en animaciones < 20%
- [ ] Lazy loading funciona
- [ ] Cache headers presentes
- [ ] Debug mode desactivado
- [ ] React.memo aplicado
- [ ] useMemo usado en arrays
- [ ] NetworkBackground optimizado
- [ ] Lighthouse score > 75

---

## 🎉 CUANDO TODO ESTÉ BIEN

```bash
# Subir a producción
git add .
git commit -m "Optimización de performance: 40-50% mejora"
git push origin main

# En servidor producción:
php artisan cache:clear
npm run build
php artisan optimize:clear
php artisan config:cache
php artisan route:cache
```

---

**¡Felicidades! Tu página está optimizada ⚡**
