import React, { useState } from 'react';
import ShopLayout from '@/Layouts/ShopLayout';
import { useForm, router } from '@inertiajs/react';
import { Package, Plus, Edit2, Trash2, X, CheckCircle2 } from 'lucide-react';

export default function VendorProducts({ products, categories }) {
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    const { data, setData, post, reset, errors, processing } = useForm({
        name: '',
        category_id: categories[0]?.id || '',
        price: '',
        discount_price: '',
        stock_quantity: '',
        description: '',
        image_url: '',
    });

    const handleCreateProduct = (e) => {
        e.preventDefault();
        post('/vendor/products', {
            onSuccess: () => {
                reset();
                setIsAddModalOpen(false);
            },
        });
    };

    const handleDeleteProduct = (id) => {
        if (confirm('Are you sure you want to remove this product from catalog?')) {
            router.delete(`/vendor/products/${id}`);
        }
    };

    return (
        <ShopLayout>
            <div className="max-w-6xl mx-auto space-y-8">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <div>
                        <h1 className="text-3xl font-black text-white flex items-center gap-3">
                            <Package className="w-8 h-8 text-indigo-400" />
                            <span>Product Inventory Management</span>
                        </h1>
                        <p className="text-xs text-slate-400 mt-1">Manage store products, price adjustments, and stock levels.</p>
                    </div>

                    <button
                        onClick={() => setIsAddModalOpen(true)}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs px-5 py-3 rounded-2xl shadow-lg shadow-indigo-600/30 transition flex items-center gap-2"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Add New Product</span>
                    </button>
                </div>

                {/* Products Table */}
                <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-950 text-slate-400 uppercase font-mono border-b border-slate-800">
                                <tr>
                                    <th className="p-4">Product Details</th>
                                    <th className="p-4">Category</th>
                                    <th className="p-4">Price</th>
                                    <th className="p-4">Stock</th>
                                    <th className="p-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800 text-slate-300">
                                {products.data.map((prod) => (
                                    <tr key={prod.id} className="hover:bg-slate-800/40 transition">
                                        <td className="p-4 flex items-center space-x-3">
                                            <img 
                                                src={Array.isArray(prod.images) ? prod.images[0] : prod.images} 
                                                alt="" 
                                                className="w-12 h-12 rounded-xl object-cover bg-slate-950 border border-slate-800"
                                            />
                                            <div>
                                                <div className="font-bold text-white text-sm">{prod.name}</div>
                                                <div className="text-[11px] text-slate-500 font-mono">SKU: {prod.sku}</div>
                                            </div>
                                        </td>
                                        <td className="p-4">{prod.category?.name || 'Uncategorized'}</td>
                                        <td className="p-4 font-bold text-white">${prod.price}</td>
                                        <td className="p-4">
                                            <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
                                                prod.stock_quantity > 5 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                                            }`}>
                                                {prod.stock_quantity} in stock
                                            </span>
                                        </td>
                                        <td className="p-4 text-right space-x-2">
                                            <button 
                                                onClick={() => handleDeleteProduct(prod.id)}
                                                className="p-2 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 rounded-xl transition"
                                                title="Delete Product"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Add Product Modal */}
            {isAddModalOpen && (
                <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-6 shadow-2xl relative">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                            <h3 className="text-lg font-bold text-white">Add Product to Inventory</h3>
                            <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-white">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleCreateProduct} className="space-y-4 text-xs">
                            <div>
                                <label className="block text-slate-300 font-semibold mb-1">Product Title</label>
                                <input 
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    required
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-slate-300 font-semibold mb-1">Category</label>
                                    <select 
                                        value={data.category_id}
                                        onChange={(e) => setData('category_id', e.target.value)}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                    >
                                        {categories.map(cat => (
                                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-slate-300 font-semibold mb-1">Price ($)</label>
                                    <input 
                                        type="number"
                                        step="0.01"
                                        value={data.price}
                                        onChange={(e) => setData('price', e.target.value)}
                                        required
                                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-slate-300 font-semibold mb-1">Discount Price ($)</label>
                                    <input 
                                        type="number"
                                        step="0.01"
                                        value={data.discount_price}
                                        onChange={(e) => setData('discount_price', e.target.value)}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-slate-300 font-semibold mb-1">Stock Quantity</label>
                                    <input 
                                        type="number"
                                        value={data.stock_quantity}
                                        onChange={(e) => setData('stock_quantity', e.target.value)}
                                        required
                                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-slate-300 font-semibold mb-1">Image URL (Unsplash or CDN)</label>
                                <input 
                                    type="url"
                                    value={data.image_url}
                                    onChange={(e) => setData('image_url', e.target.value)}
                                    placeholder="https://images.unsplash.com/photo-..."
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-slate-300 font-semibold mb-1">Description</label>
                                <textarea 
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    rows="3"
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                ></textarea>
                            </div>

                            <button 
                                type="submit"
                                disabled={processing}
                                className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-lg transition"
                            >
                                Save Product
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </ShopLayout>
    );
}
