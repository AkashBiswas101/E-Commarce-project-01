<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\DeliveryController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ShopController;
use App\Http\Controllers\VendorController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Public Storefront Routes
Route::get('/', [ShopController::class, 'index'])->name('shop.index');
Route::get('/log-client-error', function (Illuminate\Http\Request $request) {
    \Illuminate\Support\Facades\Log::error('CLIENT ERROR: ' . $request->error . ' STACK: ' . $request->stack);
    return response()->json(['status' => 'logged']);
});
Route::get('/product/{slug}', [ShopController::class, 'show'])->name('shop.show');
Route::get('/cart', [ShopController::class, 'cart'])->name('shop.cart');

// Authenticated Customer Routes
Route::middleware('auth')->group(function () {
    Route::get('/checkout', [ShopController::class, 'checkout'])->name('shop.checkout');
    Route::post('/place-order', [ShopController::class, 'placeOrder'])->name('shop.place_order');
    Route::get('/order-confirmation/{id}', [ShopController::class, 'orderConfirmation'])->name('shop.order_confirmation');
    Route::get('/my-orders', [ShopController::class, 'orderHistory'])->name('customer.orders');

    // Role-based main dashboard router
    Route::get('/dashboard', function () {
        $user = auth()->user();
        if ($user->isAdmin()) {
            return redirect()->route('admin.dashboard');
        } elseif ($user->isVendor()) {
            return redirect()->route('vendor.dashboard');
        } elseif ($user->isDelivery()) {
            return redirect()->route('delivery.dashboard');
        }
        return redirect()->route('shop.index');
    })->name('dashboard');

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// Vendor Portal Routes
Route::middleware(['auth', 'role:vendor,admin'])->prefix('vendor')->name('vendor.')->group(function () {
    Route::get('/dashboard', [VendorController::class, 'dashboard'])->name('dashboard');
    Route::get('/products', [VendorController::class, 'products'])->name('products');
    Route::post('/products', [VendorController::class, 'storeProduct'])->name('products.store');
    Route::put('/products/{id}', [VendorController::class, 'updateProduct'])->name('products.update');
    Route::delete('/products/{id}', [VendorController::class, 'deleteProduct'])->name('products.destroy');
    Route::get('/orders', [VendorController::class, 'orders'])->name('orders');
    Route::put('/orders/{id}/status', [VendorController::class, 'updateOrderStatus'])->name('orders.update_status');
});

// Delivery Portal Routes
Route::middleware(['auth', 'role:delivery,admin'])->prefix('delivery')->name('delivery.')->group(function () {
    Route::get('/dashboard', [DeliveryController::class, 'dashboard'])->name('dashboard');
    Route::put('/status/{id}', [DeliveryController::class, 'updateStatus'])->name('update_status');
});

// Admin Login
Route::get('/admin/login', function () {
    return Inertia::render('Admin/Login');
})->middleware('guest')->name('admin.login');

// Admin Control Center Routes
Route::middleware(['auth', 'role:admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/dashboard', [AdminController::class, 'dashboard'])->name('dashboard');
    
    // Roles Management
    Route::resource('roles', \App\Http\Controllers\Admin\RoleController::class)->except(['show']);

    // Categories Management
    Route::resource('categories', \App\Http\Controllers\Admin\CategoryController::class)->except(['show']);

    // Products Management
    Route::resource('products', \App\Http\Controllers\Admin\ProductController::class)->except(['show']);

    // Vendors Management
    Route::put('/vendors/{id}/status', [\App\Http\Controllers\Admin\VendorController::class, 'updateStatus'])->name('vendors.update_status');
    Route::resource('vendors', \App\Http\Controllers\Admin\VendorController::class)->except(['show']);

    Route::get('/users', [AdminController::class, 'users'])->name('users');
    Route::put('/users/{id}/role', [AdminController::class, 'updateUserRole'])->name('users.update_role');
    Route::get('/orders', [AdminController::class, 'orders'])->name('orders');
    Route::post('/orders/{id}/assign-delivery', [AdminController::class, 'assignDelivery'])->name('orders.assign_delivery');
});

require __DIR__.'/auth.php';
