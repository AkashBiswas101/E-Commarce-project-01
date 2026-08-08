import React from 'react';
import ShopLayout from '@/Layouts/ShopLayout';
import { Link } from '@inertiajs/react';
import { Store, Package, DollarSign, ShoppingCart, Plus, ArrowRight } from 'lucide-react';

export default function VendorDashboard({ vendor, stats, recentProducts, recentOrderItems }) {
    return (
        <ShopLayout>
            <div className="max-w-6xl mx-auto space-y-8">
                {/* Vendor Header Banner */}
                <div className="bg-gradient-to-r from-indigo-900 via-slate-900 to-purple-900 border border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
                    <div className="flex items-center space-x-5">
                        <img 
                            src={vendor.logo || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200'} 
                            alt={vendor.store_name}
                            className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-500/40 shadow-lg" 
                        />
                        <div>
                            <div className="inline-flex items-center gap-1.5 text-xs text-indigo-400 font-semibold bg-indigo-500/10 px-2.5 py-0.5 rounded-md border border-indigo-500/20 mb-1">
                                <Store className="w-3.5 h-3.5" /> Approved Vendor
                            </div>
                            <h1 className="text-2xl font-black text-white">{vendor.store_name}</h1>
                            <p className="text-xs text-slate-400 mt-0.5">{vendor.description}</p>
                        </div>
                    </div>

                    <div className="flex items-center space-x-3">
                        <Link 
                            href="/vendor/products"
                            className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-lg shadow-indigo-600/30 transition flex items-center gap-2"
                        >
                            <Plus className="w-4 h-4" />
                            <span>Add New Product</span>
                        </Link>
                        <Link 
                            href="/vendor/orders"
                            className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-4 py-2.5 rounded-xl transition"
                        >
                            <span>Manage Orders</span>
                        </Link>
                    </div>
                </div>

                {/* Stat Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-2 shadow-xl">
                        <div className="flex items-center justify-between text-slate-400">
                            <span className="text-xs font-semibold">Total Revenue</span>
                            <DollarSign className="w-5 h-5 text-emerald-400" />
                        </div>
                        <div className="text-3xl font-black text-white">${Number(stats.totalSales).toFixed(2)}</div>
                        <div className="text-[11px] text-emerald-400 font-medium">Verified store earnings</div>
                    </div>

                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-2 shadow-xl">
                        <div className="flex items-center justify-between text-slate-400">
                            <span className="text-xs font-semibold">Active Inventory</span>
                            <Package className="w-5 h-5 text-indigo-400" />
                        </div>
                        <div className="text-3xl font-black text-white">{stats.productCount}</div>
                        <div className="text-[11px] text-indigo-400 font-medium">Products listed in catalog</div>
                    </div>

                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-2 shadow-xl">
                        <div className="flex items-center justify-between text-slate-400">
                            <span className="text-xs font-semibold">Total Orders</span>
                            <ShoppingCart className="w-5 h-5 text-purple-400" />
                        </div>
                        <div className="text-3xl font-black text-white">{stats.orderCount}</div>
                        <div className="text-[11px] text-purple-400 font-medium">Customer orders containing items</div>
                    </div>
                </div>

                {/* Recent Products Grid */}
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                        <h2 className="text-base font-bold text-white">Recent Inventory Additions</h2>
                        <Link href="/vendor/products" className="text-xs text-indigo-400 hover:underline flex items-center gap-1">
                            <span>View All Products</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                    </div>

                    <div className="divide-y divide-slate-800">
                        {recentProducts.map((prod) => (
                            <div key={prod.id} className="py-3 flex items-center justify-between text-xs">
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 rounded-lg bg-slate-950 overflow-hidden border border-slate-800">
                                        <img 
                                            src={Array.isArray(prod.images) ? prod.images[0] : prod.images} 
                                            alt="" 
                                            className="w-full h-full object-cover" 
                                        />
                                    </div>
                                    <div>
                                        <div className="font-bold text-white">{prod.name}</div>
                                        <div className="text-slate-500 font-mono">SKU: {prod.sku}</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="font-bold text-indigo-400">${prod.price}</div>
                                    <div className="text-slate-400">{prod.stock_quantity} in stock</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </ShopLayout>
    );
}
