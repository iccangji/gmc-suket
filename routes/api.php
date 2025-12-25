<?php

use App\Http\Controllers\api\AuthController;
use App\Http\Controllers\api\ProfileController;
use App\Http\Controllers\api\TokenController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::post('/auth/login', [AuthController::class, 'login']);
Route::middleware(['auth:sanctum'])->group(function () {
    Route::middleware(['admin'])->group(function () {
        Route::get('/user', function (Request $request) {
            return $request->user();
        });
        Route::post('/auth/logout', [AuthController::class, 'logout']);

        Route::get('/token', [TokenController::class, 'index']);
        Route::post('/token/generate', [TokenController::class, 'generate']);
        Route::post('/token/verify', [TokenController::class, 'verify']);

        Route::post('/profile/update', [ProfileController::class, 'updateProfile']);
        Route::post('/profile/change-password', [ProfileController::class, 'changePassword']);
    });
});
