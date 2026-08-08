<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Delivery;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Payment;
use App\Models\Product;
use App\Models\Promotion;
use App\Models\Review;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;

class ShopController extends Controller
{
    // Home & Catalog Page
    public function index(Request $request)
    {
        $query = Product::with(['vendor', 'category'])
            ->where('status', 'active');

        // Search
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%")
                  ->orWhere('short_description', 'like', "%{$search}%");
            });
        }

        // Category Filter
        if ($request->filled('category')) {
            $query->whereHas('category', function ($q) use ($request) {
                $q->where('slug', $request->category);
            });
        }

        // Sort
        if ($request->filled('sort')) {
            switch ($request->sort) {
                case 'price_low':
                    $query->orderBy('price', 'asc');
                    break;
                case 'price_high':
                    $query->orderBy('price', 'desc');
                    break;
                case 'latest':
                    $query->latest();
                    break;
            }
        } else {
            $query->latest();
        }

        $products = $query->paginate(12)->withQueryString();
        $categories = Category::withCount('products')->get();
        $featuredProducts = Product::with('vendor')->where('is_featured', true)->where('status', 'active')->take(6)->get();

        return Inertia::render('Shop/Index', [
            'products' => $products,
            'categories' => $categories,
            'featuredProducts' => $featuredProducts,
            'filters' => $request->only(['search', 'category', 'sort']),
        ]);
    }

    // Product Detail Page
    public function show($slug)
    {
        $product = Product::with(['vendor', 'category', 'reviews.user'])
            ->where('slug', $slug)
            ->where('status', 'active')
            ->firstOrFail();

        $relatedProducts = Product::where('category_id', $product->category_id)
            ->where('id', '!=', $product->id)
            ->where('status', 'active')
            ->take(4)
            ->get();

        return Inertia::render('Shop/Show', [
            'product' => $product,
            'relatedProducts' => $relatedProducts,
        ]);
    }

    // Cart View
    public function cart()
    {
        return Inertia::render('Shop/Cart');
    }

    // Checkout View
    public function checkout()
    {
        return Inertia::render('Shop/Checkout');
    }

    // Process Order (Checkout Payment Flow)
    public function placeOrder(Request $request)
    {
        $request->validate([
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1',
            'shipping_name' => 'required|string|max:255',
            'shipping_phone' => 'required|string|max:20',
            'shipping_address' => 'required|string',
            'payment_method' => 'required|in:stripe,bkash,nagad,cod',
            'promo_code' => 'nullable|string',
        ]);

        return DB::transaction(function () use ($request) {
            $subtotal = 0;
            $itemsData = [];

            foreach ($request->items as $item) {
                $product = Product::findOrFail($item['product_id']);
                if ($product->stock_quantity < $item['quantity']) {
                    return back()->with('error', "Product {$product->name} does not have enough stock available.");
                }

                $price = ($product->discount_price && $product->discount_price > 0) ? $product->discount_price : $product->price;
                $itemSubtotal = $price * $item['quantity'];
                $subtotal += $itemSubtotal;

                $itemsData[] = [
                    'product_id' => $product->id,
                    'vendor_id' => $product->vendor_id,
                    'product_name' => $product->name,
                    'price' => $price,
                    'quantity' => $item['quantity'],
                    'subtotal' => $itemSubtotal,
                ];

                // Deduct inventory stock
                $product->decrement('stock_quantity', $item['quantity']);
            }

            // Discount code processing
            $discountAmount = 0;
            if ($request->filled('promo_code')) {
                $promo = Promotion::where('code', $request->promo_code)->where('is_active', true)->first();
                if ($promo && ($promo->valid_until == null || $promo->valid_until > now())) {
                    if ($promo->discount_percentage) {
                        $discountAmount = ($subtotal * $promo->discount_percentage) / 100;
                    } elseif ($promo->fixed_discount) {
                        $discountAmount = $promo->fixed_discount;
                    }
                }
            }

            $shippingFee = $subtotal > 100 ? 0 : 5.00;
            $totalAmount = max(0, $subtotal - $discountAmount + $shippingFee);

            $order = Order::create([
                'order_number' => 'ORD-' . strtoupper(Str::random(8)),
                'customer_id' => $request->user()->id,
                'subtotal' => $subtotal,
                'discount_amount' => $discountAmount,
                'shipping_fee' => $shippingFee,
                'total_amount' => $totalAmount,
                'order_status' => 'pending',
                'shipping_name' => $request->shipping_name,
                'shipping_phone' => $request->shipping_phone,
                'shipping_address' => $request->shipping_address,
                'notes' => $request->notes,
            ]);

            foreach ($itemsData as $itemData) {
                $order->items()->create($itemData);
            }

            // Payment simulation
            $paymentStatus = 'completed'; // Simulating successful approval
            Payment::create([
                'order_id' => $order->id,
                'payment_method' => $request->payment_method,
                'transaction_id' => 'TXN-' . strtoupper(Str::random(10)),
                'payment_status' => $paymentStatus,
                'amount' => $totalAmount,
            ]);

            // Delivery Record
            Delivery::create([
                'order_id' => $order->id,
                'delivery_status' => 'assigned',
                'tracking_code' => 'TRK-' . strtoupper(Str::random(8)),
                'estimated_delivery' => now()->addDays(2),
            ]);

            return redirect()->route('shop.order_confirmation', $order->id)
                ->with('success', 'Order placed successfully! Payment approved.');
        });
    }

    // Order Confirmation
    public function orderConfirmation($id)
    {
        $order = Order::with(['items.product', 'payment', 'delivery'])
            ->where('customer_id', auth()->id())
            ->findOrFail($id);

        return Inertia::render('Shop/OrderConfirmation', [
            'order' => $order,
        ]);
    }

    // Customer Order History & Tracking
    public function orderHistory()
    {
        $orders = Order::with(['items.product', 'delivery', 'payment'])
            ->where('customer_id', auth()->id())
            ->latest()
            ->get();

        return Inertia::render('Customer/Orders', [
            'orders' => $orders,
        ]);
    }
}
