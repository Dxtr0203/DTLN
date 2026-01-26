<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::get('/servicios', function () {
    return Inertia::render('servicios');
})->name('servicios');

Route::get('/productos', function () {
    return Inertia::render('productos');
})->name('productos');

Route::get('/blog', function () {
    return Inertia::render('blog');
})->name('blog');

Route::get('/acercaDe', function () {
    return Inertia::render('acercaDe');
})->name('acercaDe');

Route::get('/infraestructura', function () {
    return Inertia::render('infraestructura');
})->name('infraestructura');

Route::get('/contacto', function () {
    return Inertia::render('contacto');
})->name('contacto');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('Dashboard');
    })->name('dashboard');
});

require __DIR__.'/settings.php';
