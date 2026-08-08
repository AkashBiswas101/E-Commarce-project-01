<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Category;
use App\Models\Vendor;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    public function index()
    {
        $products = Product::with(['category', 'vendor'])->latest()->paginate(20);
        return Inertia::render('Admin/Products/Index', [
            'products' => $products
        ]);
    }

    public function create()
    {
        $categories = Category::all();
        $vendors = Vendor::all();
        
        return Inertia::render('Admin/Products/Create', [
            'categories' => $categories,
            'vendors' => $vendors,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'vendor_id' => 'required|exists:vendors,id',
            'category_id' => 'required|exists:categories,id',
            'description' => 'required|string',
            'short_description' => 'nullable|string|max:500',
            'price' => 'required|numeric|min:0',
            'discount_price' => 'nullable|numeric|min:0',
            'stock_quantity' => 'required|integer|min:0',
            'sku' => 'required|string|unique:products,sku',
            'is_featured' => 'boolean',
            'status' => 'required|in:active,draft,out_of_stock',
            'image_file' => 'nullable|image|max:2048'
        ]);

        $data = $request->except('image_file');
        $data['slug'] = Str::slug($request->name) . '-' . uniqid();
        $data['images'] = [];

        if ($request->hasFile('image_file')) {
            $path = $request->file('image_file')->store('products', 'public');
            $data['images'] = ['/storage/' . $path];
        }

        Product::create($data);

        return redirect()->route('admin.products.index')->with('success', 'Product created successfully.');
    }

    public function edit(Product $product)
    {
        $categories = Category::all();
        $vendors = Vendor::all();
        
        return Inertia::render('Admin/Products/Edit', [
            'product' => $product,
            'categories' => $categories,
            'vendors' => $vendors,
        ]);
    }

    public function update(Request $request, Product $product)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'vendor_id' => 'required|exists:vendors,id',
            'category_id' => 'required|exists:categories,id',
            'description' => 'required|string',
            'short_description' => 'nullable|string|max:500',
            'price' => 'required|numeric|min:0',
            'discount_price' => 'nullable|numeric|min:0',
            'stock_quantity' => 'required|integer|min:0',
            'sku' => 'required|string|unique:products,sku,' . $product->id,
            'is_featured' => 'boolean',
            'status' => 'required|in:active,draft,out_of_stock',
            'image_file' => 'nullable|image|max:2048'
        ]);

        $data = $request->except('image_file');
        $data['slug'] = Str::slug($request->name) . '-' . uniqid();

        if ($request->hasFile('image_file')) {
            // Delete old image if it was uploaded to storage
            if (isset($product->images[0]) && Str::startsWith($product->images[0], '/storage/')) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $product->images[0]));
            }
            $path = $request->file('image_file')->store('products', 'public');
            $data['images'] = ['/storage/' . $path];
        } else {
            $data['images'] = $product->images;
        }

        $product->update($data);

        return redirect()->route('admin.products.index')->with('success', 'Product updated successfully.');
    }

    public function destroy(Product $product)
    {
        if (isset($product->images[0]) && Str::startsWith($product->images[0], '/storage/')) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $product->images[0]));
        }

        $product->delete();

        return back()->with('success', 'Product deleted successfully.');
    }
}
