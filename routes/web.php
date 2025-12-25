<?php

use App\Http\Controllers\web\AuthorityController;
use App\Http\Controllers\web\ChoiceGroupController;
use App\Http\Controllers\web\ChoiceOptionController;
use App\Http\Controllers\web\DashboardController;
use App\Http\Controllers\web\FooterController;
use App\Http\Controllers\web\ProfileController;
use App\Http\Controllers\web\SuketController;
use App\Http\Controllers\web\TemplateController;
use App\Http\Controllers\web\TokenController;
use App\Http\Controllers\web\UserController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/welcome', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::middleware('auth')->group(function () {
    // Dashboard
    Route::redirect('/', '/dashboard');
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    // Suket
    Route::get('/suket', [SuketController::class, 'index'])->name('suket.index');
    Route::get('/suket/create', [SuketController::class, 'create'])->name('suket.create');
    Route::get('/suket/{id}', [SuketController::class, 'show'])->name('suket.show');
    Route::get('/suket/{id}/edit', [SuketController::class, 'edit'])->name('suket.edit');
    Route::get('/suket/{id}/download', [SuketController::class, 'download'])->name('suket.download');
    Route::put('/suket/{suket}', [SuketController::class, 'update'])->name('suket.update');
    Route::post('/suket', [SuketController::class, 'store'])->name('suket.store');
    Route::delete('/suket/{id}', [SuketController::class, 'destroy'])->name('suket.delete');

    // Template
    Route::get('/template', [TemplateController::class, 'index'])->name('template.index');
    Route::get('/template/create', [TemplateController::class, 'create'])->name('template.create');
    Route::post('/template', [TemplateController::class, 'store'])->name('template.store');
    Route::get('/template/{id}/edit', [TemplateController::class, 'edit'])->name('template.edit');
    Route::put('/template/{template}', [TemplateController::class, 'update'])->name('template.update');
    Route::delete('/template/{id}', [TemplateController::class, 'destroy'])->name('template.destroy');
    Route::get('/template/{id}/usage', [TemplateController::class, 'usage'])->name('template.usage');
    Route::post('/template/{id}/duplicate', [TemplateController::class, 'duplicate'])->name('template.duplicate');

    // Menu Pilihan
    Route::get('/menu-pilihan', [ChoiceGroupController::class, 'index'])->name('choices.index');
    Route::get('/menu-pilihan/create', [ChoiceGroupController::class, 'create'])->name('choices.create');
    Route::post('/menu-pilihan', [ChoiceGroupController::class, 'store'])->name('choices.store');
    Route::get('/menu-pilihan/{id}/edit', [ChoiceGroupController::class, 'edit'])->name('choices.edit');
    Route::put('/menu-pilihan/{choice}', [ChoiceGroupController::class, 'update'])->name('choices.update');
    Route::delete('/menu-pilihan/{id}', [ChoiceGroupController::class, 'destroy'])->name('choices.destroy');

    // Authority
    Route::get('/otoritas', [AuthorityController::class, 'index'])->name('authority.index');
    Route::get('/otoritas/create', [AuthorityController::class, 'create'])->name('authority.create');
    Route::post('/otoritas', [AuthorityController::class, 'store'])->name('authority.store');
    Route::get('/otoritas/{id}/edit', [AuthorityController::class, 'edit'])->name('authority.edit');
    Route::post('/otoritas/{id}/edit', [AuthorityController::class, 'update'])->name('authority.update');
    Route::delete('/otoritas/{id}', [AuthorityController::class, 'destroy'])->name('authority.destroy');

    // Footer
    Route::get('/footer', [FooterController::class, 'index'])->name('footer.index');
    Route::put('/footer/{footerSetting}', [FooterController::class, 'update'])->name('footer.update');

    // Authority
    Route::get('/user', [UserController::class, 'index'])->name('user.index');
    Route::get('/user/create', [UserController::class, 'create'])->name('user.create');
    Route::post('/user', [UserController::class, 'store'])->name('user.store');
    Route::get('/user/{id}/edit', [UserController::class, 'edit'])->name('user.edit');
    Route::post('/user/{id}/edit', [UserController::class, 'update'])->name('user.update');
    Route::delete('/user/{id}', [UserController::class, 'destroy'])->name('user.destroy');
});

require __DIR__ . '/auth.php';
