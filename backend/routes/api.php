<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\BooksController;
use App\Http\Controllers\FavoritesController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\PurchasesController;
use App\Http\Controllers\UploadController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\ReviewController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:api')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::post('/refresh', [AuthController::class, 'refresh']);
    Route::get('/me', [AuthController::class, 'me']);
    Route::put('/profile', [AuthController::class, 'updateProfile']);

    // Favorites
    Route::get('/favorites', [FavoritesController::class, 'index']);
    Route::post('/favorites/toggle', [FavoritesController::class, 'toggle']);
    Route::get('/favorites/check/{bookId}', [FavoritesController::class, 'check']);

    // Cart
    Route::get('/cart', [CartController::class, 'index']);
    Route::post('/cart/add', [CartController::class, 'add']);
    Route::put('/cart/{id}', [CartController::class, 'update']);
    Route::delete('/cart/{id}', [CartController::class, 'remove']);
    Route::delete('/cart', [CartController::class, 'clear']);

    // Purchases
    Route::get('/purchases', [PurchasesController::class, 'index']);
    Route::post('/purchases', [PurchasesController::class, 'store']);
    Route::put('/purchases/{id}/status', [PurchasesController::class, 'updateStatus']);

    // Uploads
    Route::post('/upload', [UploadController::class, 'upload']);
    Route::delete('/upload', [UploadController::class, 'delete']);

    // Reviews (create/update require auth)
    Route::post('/books/{bookId}/reviews', [ReviewController::class, 'store']);
    Route::put('/reviews/{id}', [ReviewController::class, 'update']);

    // Admin routes
    Route::middleware('role:admin')->group(function () {
        Route::get('/admin/dashboard', [AdminController::class, 'dashboard']);
        Route::get('/admin/logs', [AdminController::class, 'logs']);
        Route::get('/admin/users', [AdminController::class, 'users']);
        Route::post('/admin/books', [BooksController::class, 'store']);
        Route::put('/admin/books/{id}', [BooksController::class, 'update']);
        Route::delete('/admin/books/{id}', [BooksController::class, 'destroy']);
        Route::get('/admin/reviews', [ReviewController::class, 'all']);
        Route::delete('/admin/reviews/{id}', [ReviewController::class, 'destroy']);
    });
});

Route::get('/books', [BooksController::class, 'index']);
Route::get('/books/{id}', [BooksController::class, 'show']);
Route::get('/books/{bookId}/reviews', [ReviewController::class, 'index']);
Route::get('/categories', [BooksController::class, 'categories']);

Route::get('/up', function () {
    return response()->json(['status' => 'ok']);
});
