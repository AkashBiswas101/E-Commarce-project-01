import React from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Package, Plus, Edit2, Trash2, Search } from 'lucide-react';

export default function ProductsIndex({ products }) {
    const { delete: destroy } = useForm();

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this product?')) {
            destroy(route('admin.products.destroy', id));
        }
    };

    return (
        <AdminLayout>
            <Head title="Products Management" />
            
            <div className="max-w-7xl mx-auto space-y-6">
                <div className="flex justify-between items-center bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-amber-500/20 text-amber-400 rounded-xl flex items-center justify-center">
                            <Package className="w-6 h-6" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-black text-white">Platform Products</h1>
                            <p className="text-slate-400 text-sm">Manage entire catalog across all vendors.</p>
                        </div>
                    </div>
                    
                    <Link 
                        href={route('admin.products.create')}
                        className="bg-amber-600 hover:bg-amber-500 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 transition"
                    >
                        <Plus className="w-5 h-5" /> Add Product
                    </Link>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-slate-300">
                            <thead className="bg-slate-950 text-slate-400 uppercase text-xs font-bold">
                                <tr>
                                    <th className="px-6 py-4">Product</th>
                                    <th className="px-6 py-4">Vendor</th>
                                    <th className="px-6 py-4">Category</th>
                                    <th className="px-6 py-4">Price</th>
                                    <th className="px-6 py-4">Stock</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800">
                                {products.data.map((product) => (
                                    <tr key={product.id} className="hover:bg-slate-800/50 transition">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                {product.images && product.images[0] ? (
                                                    <img src={product.images[0]} alt={product.name} className="w-10 h-10 rounded-lg object-cover border border-slate-700" />
                                                ) : (
                                                    <div className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center">
                                                        <Package className="w-5 h-5 text-slate-500" />
                                                    </div>
                                                )}
                                                <div>
                                                    <div className="font-bold text-white max-w-[200px] truncate" title={product.name}>
                                                        {product.name}
                                                    </div>
                                                    <div className="text-xs font-mono text-slate-500">{product.sku}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 font-semibold text-indigo-400">
                                            {product.vendor?.store_name || 'N/A'}
                                        </td>
                                        <td className="px-6 py-4 text-pink-400 font-medium">
                                            {product.category?.name || 'N/A'}
                                        </td>
                                        <td className="px-6 py-4 font-bold text-white">
                                            ${product.discount_price || product.price}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded text-xs font-bold ${product.stock_quantity > 10 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                                                {product.stock_quantity} in stock
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`uppercase text-[10px] font-black px-2 py-1 rounded ${
                                                product.status === 'active' ? 'bg-emerald-500/20 text-emerald-400' :
                                                product.status === 'draft' ? 'bg-amber-500/20 text-amber-400' :
                                                'bg-rose-500/20 text-rose-400'
                                            }`}>
                                                {product.status.replace('_', ' ')}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right space-x-2 whitespace-nowrap">
                                            <Link 
                                                href={route('admin.products.edit', product.id)}
                                                className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition"
                                            >
                                                <Edit2 className="w-4 h-4" />
                                            </Link>
                                            <button 
                                                onClick={() => handleDelete(product.id)}
                                                className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition"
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
        </AdminLayout>
    );
}
