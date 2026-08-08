<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Delivery;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Payment;
use App\Models\Product;
use App\Models\Promotion;
use App\Models\Review;
use App\Models\User;
use App\Models\Vendor;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 0. Create Spatie Roles
        \Spatie\Permission\Models\Role::create(['name' => 'admin']);
        \Spatie\Permission\Models\Role::create(['name' => 'vendor']);
        \Spatie\Permission\Models\Role::create(['name' => 'delivery']);
        \Spatie\Permission\Models\Role::create(['name' => 'customer']);

        // 1. Create Admin
        $admin = User::create([
            'name' => 'ShopEase Admin',
            'email' => 'admin@shopease.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
            'phone' => '+8801700000001',
            'address' => 'Dhaka HQ, Bangladesh',
            'avatar' => 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
        ]);

        $admin->assignRole('admin');

        // 2. Create Vendors
        $v1User = User::create([
            'name' => 'TechVerse Electronics',
            'email' => 'vendor@shopease.com',
            'password' => Hash::make('password'),
            'role' => 'vendor',
            'phone' => '+8801700000002',
            'address' => 'IDB Bhaban, Agargaon, Dhaka',
            'avatar' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        ]);
        $v1User->assignRole('vendor');
        $vendor1 = Vendor::create([
            'user_id' => $v1User->id,
            'store_name' => 'TechVerse Official Store',
            'slug' => 'techverse-official-store',
            'logo' => 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200',
            'banner' => 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800',
            'description' => 'Premium gadgets, laptops, smartphones, and audio accessories.',
            'phone' => '+8801700000002',
            'status' => 'approved',
        ]);

        $v2User = User::create([
            'name' => 'Urban Vogue Fashion',
            'email' => 'fashion@shopease.com',
            'password' => Hash::make('password'),
            'role' => 'vendor',
            'phone' => '+8801700000003',
            'address' => 'Banani Road 11, Dhaka',
            'avatar' => 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
        ]);
        $v2User->assignRole('vendor');
        $vendor2 = Vendor::create([
            'user_id' => $v2User->id,
            'store_name' => 'Urban Vogue Apparels',
            'slug' => 'urban-vogue-apparels',
            'logo' => 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200',
            'banner' => 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800',
            'description' => 'Trending minimalist clothing, jackets, sneakers, and accessories.',
            'phone' => '+8801700000003',
            'status' => 'approved',
        ]);

        // 3. Create Delivery Rider
        $deliveryRider = User::create([
            'name' => 'Rahim Speed Express',
            'email' => 'delivery@shopease.com',
            'password' => Hash::make('password'),
            'role' => 'delivery',
            'phone' => '+8801800000009',
            'address' => 'Gulshan Hub, Dhaka',
            'avatar' => 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
        ]);
        $deliveryRider->assignRole('delivery');

        // 4. Create Customers
        $customer1 = User::create([
            'name' => 'Tanvir Hasan',
            'email' => 'customer@shopease.com',
            'password' => Hash::make('password'),
            'role' => 'customer',
            'phone' => '+8801900000005',
            'address' => 'House 42, Road 7, Dhanmondi, Dhaka',
            'avatar' => 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150',
        ]);
        $customer1->assignRole('customer');

        // 5. Create Categories
        $catElectronics = Category::create([
            'name' => 'Electronics & Gadgets',
            'slug' => 'electronics-gadgets',
            'icon' => 'Cpu',
            'image' => 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
            'description' => 'Headphones, Smartwatches, Laptops, Audio Gear.',
        ]);

        $catFashion = Category::create([
            'name' => 'Fashion & Wearables',
            'slug' => 'fashion-wearables',
            'icon' => 'Shirt',
            'image' => 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600',
            'description' => 'Shirts, Denim, Sneakers, Watches, Bags.',
        ]);

        $catHome = Category::create([
            'name' => 'Home & Decor',
            'slug' => 'home-decor',
            'icon' => 'Home',
            'image' => 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600',
            'description' => 'Lamps, Minimalist Furniture, Smart Lighting.',
        ]);

        // 6. Create Products
        $p1 = Product::create([
            'vendor_id' => $vendor1->id,
            'category_id' => $catElectronics->id,
            'name' => 'Sony WH-1000XM5 Wireless Headphones',
            'slug' => 'sony-wh-1000xm5-wireless-headphones',
            'description' => 'Industry leading noise cancellation with two processors and 8 microphones. Crystal clear hands-free calling with 4 beamforming microphones.',
            'short_description' => 'Active Noise Cancellation Wireless ANC Headphones',
            'price' => 389.99,
            'discount_price' => 349.99,
            'stock_quantity' => 25,
            'sku' => 'SNY-WHXM5-BLK',
            'is_featured' => true,
            'status' => 'active',
            'images' => [
                'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
                'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800',
            ],
        ]);

        $p2 = Product::create([
            'vendor_id' => $vendor1->id,
            'category_id' => $catElectronics->id,
            'name' => 'Apple Watch Series 9 GPS 45mm',
            'slug' => 'apple-watch-series-9-gps-45mm',
            'description' => 'Powerful S9 SiP chip, double tap gesture, brighter display, precise finding for iPhone.',
            'short_description' => 'Smartwatch with ECG, Blood Oxygen & Fitness Tracker',
            'price' => 429.00,
            'discount_price' => 399.00,
            'stock_quantity' => 18,
            'sku' => 'APL-WCH9-SLV',
            'is_featured' => true,
            'status' => 'active',
            'images' => [
                'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800',
                'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
            ],
        ]);

        $p3 = Product::create([
            'vendor_id' => $vendor2->id,
            'category_id' => $catFashion->id,
            'name' => 'Vintage Leather Bomber Jacket',
            'slug' => 'vintage-leather-bomber-jacket',
            'description' => 'Authentic genuine lambskin leather bomber jacket with thermal lining and heavy duty brass YKK zippers.',
            'short_description' => 'Classic Lambskin Leather Jacket for Men',
            'price' => 199.99,
            'discount_price' => 159.99,
            'stock_quantity' => 12,
            'sku' => 'VRG-JKT-BRN',
            'is_featured' => true,
            'status' => 'active',
            'images' => [
                'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800',
                'https://images.unsplash.com/photo-1520975954732-35dd22299614?w=800',
            ],
        ]);

        $p4 = Product::create([
            'vendor_id' => $vendor2->id,
            'category_id' => $catFashion->id,
            'name' => 'Minimalist Canvas Sneaker Shoes',
            'slug' => 'minimalist-canvas-sneaker-shoes',
            'description' => 'Breathable cotton canvas sneakers with cushioned memory foam insoles and rubber traction soles.',
            'short_description' => 'Unisex Casual Low-Top Sneakers',
            'price' => 79.99,
            'discount_price' => 64.99,
            'stock_quantity' => 50,
            'sku' => 'UGV-SNK-WHT',
            'is_featured' => false,
            'status' => 'active',
            'images' => [
                'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800',
                'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800',
            ],
        ]);

        $p5 = Product::create([
            'vendor_id' => $vendor1->id,
            'category_id' => $catHome->id,
            'name' => 'Smart LED Ambient Desk Lamp',
            'slug' => 'smart-led-ambient-desk-lamp',
            'description' => 'Wireless charging pad built-in base, app control, color temperature adjustments from 2700K to 6500K.',
            'short_description' => 'App-Controlled Desk Lamp with Wireless Charging',
            'price' => 89.00,
            'discount_price' => 69.00,
            'stock_quantity' => 30,
            'sku' => 'SMT-LMP-BLK',
            'is_featured' => true,
            'status' => 'active',
            'images' => [
                'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800',
            ],
        ]);

        // 7. Create Promotions
        Promotion::create([
            'vendor_id' => null,
            'code' => 'WELCOME10',
            'discount_percentage' => 10.00,
            'min_order_value' => 50.00,
            'valid_until' => now()->addDays(30),
            'is_active' => true,
        ]);

        Promotion::create([
            'vendor_id' => $vendor1->id,
            'code' => 'TECH50',
            'fixed_discount' => 50.00,
            'min_order_value' => 300.00,
            'valid_until' => now()->addDays(15),
            'is_active' => true,
        ]);

        // 8. Create Reviews
        Review::create([
            'product_id' => $p1->id,
            'user_id' => $customer1->id,
            'rating' => 5,
            'comment' => 'Astonishing sound quality and noise cancellation! Worth every single penny.',
        ]);

        // 9. Create Sample Order & Delivery
        $order1 = Order::create([
            'order_number' => 'ORD-' . strtoupper(Str::random(8)),
            'customer_id' => $customer1->id,
            'subtotal' => 349.99,
            'discount_amount' => 10.00,
            'shipping_fee' => 5.00,
            'total_amount' => 344.99,
            'order_status' => 'shipped',
            'shipping_name' => $customer1->name,
            'shipping_phone' => $customer1->phone,
            'shipping_address' => $customer1->address,
            'notes' => 'Please deliver between 2 PM and 5 PM.',
        ]);

        OrderItem::create([
            'order_id' => $order1->id,
            'product_id' => $p1->id,
            'vendor_id' => $vendor1->id,
            'product_name' => $p1->name,
            'price' => 349.99,
            'quantity' => 1,
            'subtotal' => 349.99,
        ]);

        Payment::create([
            'order_id' => $order1->id,
            'payment_method' => 'bkash',
            'transaction_id' => 'TRX884920194',
            'payment_status' => 'completed',
            'amount' => 344.99,
        ]);

        Delivery::create([
            'order_id' => $order1->id,
            'delivery_person_id' => $deliveryRider->id,
            'delivery_status' => 'in_transit',
            'tracking_code' => 'TRK-SE-90812',
            'estimated_delivery' => now()->addHours(4),
            'notes' => 'On the way to Dhanmondi Branch.',
        ]);
    }
}
