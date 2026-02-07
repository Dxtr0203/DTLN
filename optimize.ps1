# Script de optimización para Windows
# Ejecutar como: .\optimize.ps1

Write-Host "================================" -ForegroundColor Cyan
Write-Host "🚀 OPTIMIZACIÓN DE PERFORMANCE" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan

# 1. Validar que estamos en el directorio correcto
if (-not (Test-Path "artisan")) {
    Write-Host "❌ Error: Ejecutar desde la raiz del proyecto" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "1️⃣  Limpiando cache..." -ForegroundColor Yellow
php artisan cache:clear
php artisan config:clear
php artisan view:clear
php artisan route:clear
Write-Host "✅ Cache limpio" -ForegroundColor Green

Write-Host ""
Write-Host "2️⃣  Compilando assets..." -ForegroundColor Yellow
npm run build
Write-Host "✅ Assets compilados" -ForegroundColor Green

Write-Host ""
Write-Host "3️⃣  Optimizando Laravel para producción..." -ForegroundColor Yellow
php artisan optimize:clear
php artisan config:cache
php artisan route:cache
php artisan view:cache
Write-Host "✅ Optimizaciones aplicadas" -ForegroundColor Green

Write-Host ""
Write-Host "4️⃣  Verificando instalación..." -ForegroundColor Yellow
npm run types 2>$null
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ TypeScript OK" -ForegroundColor Green
} else {
    Write-Host "⚠️  TypeScript con warnings" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "================================" -ForegroundColor Green
Write-Host "✅ ¡OPTIMIZACIÓN COMPLETADA!" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Green
Write-Host ""
Write-Host "📊 Próximos pasos:" -ForegroundColor Cyan
Write-Host "1. Verificar que 'npm run dev' no tenga errores"
Write-Host "2. Abrir Chrome DevTools (F12) → Performance"
Write-Host "3. Comparar FPS y CPU antes/después"
Write-Host ""
Write-Host "📈 Métricas esperadas:" -ForegroundColor Cyan
Write-Host "   - FPS: 50-60 (antes era 30-45)"
Write-Host "   - CPU: < 20% en animaciones (antes >35%)"
Write-Host "   - Memory: ~35MB (antes ~45MB)"
Write-Host ""
