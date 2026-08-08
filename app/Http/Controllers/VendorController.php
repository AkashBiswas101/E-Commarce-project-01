<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\Promotion;
use App\Models\Vendor;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;

class VendorController extends Controller
{
    private function getVendor()
    {
        return auth()->user()->vendor ?? abort(403, 'Vendor profile not found.');
    }

    public function dashboard()
    {
        $vendor = $this->getVendor();

        $productCount = Product::where('vendor_id', $vendor->id)->count();
        
        $orderItems = OrderItem::where('vendor_id', $vendor->id)->with('order')->get();
        $totalSales = $orderItems->sum('subtotal');
        $orderCount = $orderItems->pluck('order_id')->unique()->count();

        $recentProducts = Product::where('vendor_id', $vendor->id)->latest()->take(5)->get();
        $recentOrderItems = OrderItem::with(['order.customer', 'product'])
            ->where('vendor_id', $vendor->id)
            ->latest()
            ->take(6)
            ->get();

        return Inertia::render('Vendor/Dashboard', [
            'vendor' => $vendor,
            'stats' => [
                'productCount' => $productCount,
                'totalSales' => $totalSales,
                'orderCount' => $orderCount,
            ],
            'recentProducts' => $recentProducts,
            'recentOrderItems' => $recentOrderItems,
        ]);
    }

    public function products()
    {
        $vendor = $this->getVendor();
        $products = Product::with('category')
            ->where('vendor_id', $vendor->id)
            ->latest()
            ->paginate(10);

        $categories = Category::all();

        return Inertia::render('Vendor/Products', [
            'products' => $products,
            'categories' => $categories,
        ]);
    }

    public function storeProduct(Request $request)
    {
        $vendor = $this->getVendor();

        $request->validate([
            'name' => 'required|string|max:255',
            'category_id' => 'required|exists:categories,id',
            'price' => 'required|numeric|min:0',
            'discount_price' => 'nullable|numeric|min:0',
            'stock_quantity' => 'required|integer|min:0',
            'description' => 'nullable|string',
            'image_url' => 'nullable|string',
        ]);

        $image = $request->image_url ?: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800';

        Product::create([
            'vendor_id' => $vendor->id,
            'category_id' => $request->category_id,
            'name' => $request->name,
            'slug' => Str::slug($request->name) . '-' . Str::random(5),
            'price' => $request->price,
            'discount_price' => $request->discount_price,
            'stock_quantity' => $request->stock_quantity,
            'sku' => 'SKU-' . strtoupper(Str::random(6)),
            'description' => $request->description,
            'images' => [$image],
            'status' => 'active',
        ]);

        return back()->with('success', 'Product added successfully to inventory.');
    }

    public function updateProduct(Request $request, $id)
    {
        $vendor = $this->getVendor();
        $product = Product::where('vendor_id', $vendor->id)->findOrFail($id);

        $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'stock_quantity' => 'required|integer|min:0',
        ]);

        $product->update([
            'name' => $request->name,
            'price' => $request->price,
            'discount_price' => $request->discount_price,
            'stock_quantity' => $request->stock_quantity,
            'description' => $request->description,
        ]);

        return back()->with('success', 'Product inventory updated successfully.');
    }

    public function deleteProduct($id)
    {
        $vendor = $this->getVendor();
        $product = Product::where('vendor_id', $vendor->id)->findOrFail($id);
        $product->delete();

        return back()->with('success', 'Product removed from catalog.');
    }

    public function orders()
    {
        $vendor = $this->getVendor();
        $orderItems = OrderItem::with(['order.customer', 'order.delivery', 'product'])
            ->where('vendor_id', $vendor->id)
            ->latest()
            ->paginate(15);

        return Inertia::render('Vendor/Orders', [
            'orderItems' => $orderItems,
        ]);
    }

    public function updateOrderStatus(Request $request, $orderId)
    {
        $request->validate([
            'order_status' => 'required|in:pending,processing,shipped,delivered,cancelled',
        ]);

        $order = Order::findOrFail($orderId);
        $order->update(['order_status' => $request->order_status]);

        return back()->with('success', 'Order status updated.');
    }
}
