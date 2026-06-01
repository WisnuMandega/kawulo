<?php

use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\Owner;
use App\Http\Controllers\Barista;
use Illuminate\Support\Facades\Route;

// Public Auth Routes
Route::post('/auth/login', [AuthController::class, 'login']);

// Authenticated Routes
Route::middleware('auth:sanctum')->group(function () {

    // Auth
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/me', [AuthController::class, 'me']);

    // ─── OWNER ROUTES ───────────────────────────────────────
    Route::middleware('role:owner')->prefix('owner')->group(function () {

        // Dashboard
        Route::get('/dashboard', [Owner\DashboardController::class, 'index']);

        // Categories
        Route::get('/categories/all', [Owner\CategoryController::class, 'all']);
        Route::apiResource('/categories', Owner\CategoryController::class);

        // Menus
        Route::apiResource('/menus', Owner\MenuController::class);

        // Ingredients
        Route::post('/ingredients/{ingredient}/add-stock', [Owner\IngredientController::class, 'addStock']);
        Route::get('/stock-history', [Owner\IngredientController::class, 'stockHistory']);
        Route::apiResource('/ingredients', Owner\IngredientController::class);

        // Suppliers
        Route::get('/suppliers/all', [Owner\SupplierController::class, 'all']);
        Route::apiResource('/suppliers', Owner\SupplierController::class);

        // Promotions
        Route::apiResource('/promotions', Owner\PromotionController::class);

        // Baristas
        Route::apiResource('/baristas', Owner\BaristaController::class)->except('show');

        // Reports
        Route::get('/reports/daily', [Owner\ReportController::class, 'daily']);
        Route::get('/reports/monthly', [Owner\ReportController::class, 'monthly']);

        // Activity Logs
        Route::get('/activity-logs', function (\Illuminate\Http\Request $request) {
            return \App\Models\ActivityLog::with('user')
                ->latest()
                ->paginate($request->input('per_page', 20));
        });
    });

    // ─── BARISTA ROUTES ─────────────────────────────────────
    Route::middleware('role:barista')->prefix('barista')->group(function () {

        // Dashboard
        Route::get('/dashboard', [Barista\DashboardController::class, 'index']);

        // Menus (read only for POS)
        Route::get('/menus', [Owner\MenuController::class, 'index']);

        // Transactions (POS)
        Route::get('/transactions', [Barista\TransactionController::class, 'index']);
        Route::post('/transactions', [Barista\TransactionController::class, 'store']);
        Route::get('/transactions/{transaction}', [Barista\TransactionController::class, 'show']);
        Route::put('/transactions/{transaction}/status', [Barista\TransactionController::class, 'updateStatus']);

        // Promotions (read only)
        Route::get('/promotions', function (\Illuminate\Http\Request $request) {
            return \App\Models\Promotion::where('is_active', true)
                ->whereDate('end_date', '>=', today())
                ->get();
        });

        // Inventory (read only)
        Route::get('/inventory', [Barista\InventoryController::class, 'index']);
        Route::get('/inventory/low-stock', [Barista\InventoryController::class, 'lowStock']);
    });
});
