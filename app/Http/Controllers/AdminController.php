<?php

namespace App\Http\Controllers;

use App\Models\Delivery;
use App\Models\Order;
use App\Models\Payment;
use App\Models\Product;
use App\Models\User;
use App\Models\Vendor;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminController extends Controller
{
    public function dashboard()
    {
        $totalRevenue = Payment::where('payment_status', 'completed')->sum('amount');
        $totalOrders = Order::count();
        $totalProducts = Product::count();
        $totalUsers = User::count();
        $pendingVendors = Vendor::where('status', 'pending')->count();

        $recentOrders = Order::with(['customer', 'payment', 'delivery'])->latest()->take(6)->get();
        $vendors = Vendor::with('user')->latest()->take(5)->get();

        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'totalRevenue' => $totalRevenue,
                'totalOrders' => $totalOrders,
                'totalProducts' => $totalProducts,
                'totalUsers' => $totalUsers,
                'pendingVendors' => $pendingVendors,
            ],
            'recentOrders' => $recentOrders,
            'vendors' => $vendors,
        ]);
    }

    public function vendors()
    {
        $vendors = Vendor::with(['user', 'products'])->latest()->paginate(15);

        return Inertia::render('Admin/Vendors', [
            'vendors' => $vendors,
        ]);
    }

    public function updateVendorStatus(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|in:pending,approved,suspended',
        ]);

        $vendor = Vendor::findOrFail($id);
        $vendor->update(['status' => $request->status]);

        return back()->with('success', "Vendor {$vendor->store_name} status updated to {$request->status}.");
    }

    public function users()
    {
        $users = User::latest()->paginate(20);

        return Inertia::render('Admin/Users', [
            'users' => $users,
        ]);
    }

    public function updateUserRole(Request $request, $id)
    {
        $request->validate([
            'role' => 'required|in:admin,vendor,delivery,customer',
        ]);

        $user = User::findOrFail($id);
        $user->update(['role' => $request->role]);

        return back()->with('success', "User {$user->name} role updated to {$request->role}.");
    }

    public function orders()
    {
        $orders = Order::with(['customer', 'items.product', 'payment', 'delivery'])->latest()->paginate(15);
        $deliveryRiders = User::where('role', 'delivery')->get();

        return Inertia::render('Admin/Orders', [
            'orders' => $orders,
            'deliveryRiders' => $deliveryRiders,
        ]);
    }

    public function assignDelivery(Request $request, $orderId)
    {
        $request->validate([
            'delivery_person_id' => 'required|exists:users,id',
        ]);

        $delivery = Delivery::where('order_id', $orderId)->first();
        if ($delivery) {
            $delivery->update(['delivery_person_id' => $request->delivery_person_id]);
        } else {
            Delivery::create([
                'order_id' => $orderId,
                'delivery_person_id' => $request->delivery_person_id,
                'delivery_status' => 'assigned',
                'tracking_code' => 'TRK-' . strtoupper(\Illuminate\Support\Str::random(8)),
            ]);
        }

        return back()->with('success', 'Delivery driver assigned successfully.');
    }
}
