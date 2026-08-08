import React from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Link } from '@inertiajs/react';
import { 
    LayoutDashboard, DollarSign, ShoppingBag, Users, Store, 
    Truck, ArrowRight, ShieldAlert, CheckCircle 
} from 'lucide-react';

export default function AdminDashboard({ stats, recentOrders, vendors }) {
    return (
        <AdminLayout>
            <div className="max-w-6xl mx-auto space-y-8">
                {/* Admin Header */}
                <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-indigo-950 border border-slate-800 rounded-3xl p-6 sm:p-8 flex items-center justify-between shadow-2xl">
                    <div className="flex items-center space-x-4">
                        <div className="w-14 h-14 bg-amber-500/20 text-amber-400 rounded-2xl flex items-center justify-center border border-amber-500/30 shadow-lg">
                            <LayoutDashboard className="w-8 h-8" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-black text-white">Admin Control Center</h1>
                            <p className="text-xs text-slate-400 mt-0.5">Platform monitoring, vendor approvals, role RBAC, and revenue insights.</p>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        <Link 
                            href="/admin/vendors" 
                            className="bg-amber-600/20 border border-amber-500/40 text-amber-300 hover:bg-amber-600 hover:text-white text-xs font-bold px-4 py-2.5 rounded-xl transition"
                        >
                            Vendors ({stats.pendingVendors} Pending)
                        </Link>
                        <Link 
                            href="/admin/categories" 
                            className="bg-pink-600/20 border border-pink-500/40 text-pink-300 hover:bg-pink-600 hover:text-white text-xs font-bold px-4 py-2.5 rounded-xl transition"
                        >
                            Categories
                        </Link>
                        <Link 
                            href="/admin/products" 
                            className="bg-indigo-600/20 border border-indigo-500/40 text-indigo-300 hover:bg-indigo-600 hover:text-white text-xs font-bold px-4 py-2.5 rounded-xl transition"
                        >
                            Products
                        </Link>
                        <Link 
                            href="/admin/roles" 
                            className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-4 py-2.5 rounded-xl transition"
                        >
                            Roles
                        </Link>
                    </div>
                </div>

                {/* Stat Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-2 shadow-xl">
                        <div className="flex items-center justify-between text-slate-400">
                            <span className="text-xs font-semibold">Total Revenue</span>
                            <DollarSign className="w-5 h-5 text-emerald-400" />
                        </div>
                        <div className="text-3xl font-black text-white">${Number(stats.totalRevenue).toFixed(2)}</div>
                        <div className="text-[11px] text-emerald-400 font-medium">Completed payments</div>
                    </div>

                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-2 shadow-xl">
                        <div className="flex items-center justify-between text-slate-400">
                            <span className="text-xs font-semibold">Total Orders</span>
                            <ShoppingBag className="w-5 h-5 text-indigo-400" />
                        </div>
                        <div className="text-3xl font-black text-white">{stats.totalOrders}</div>
                        <div className="text-[11px] text-indigo-400 font-medium">Orders placed</div>
                    </div>

                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-2 shadow-xl">
                        <div className="flex items-center justify-between text-slate-400">
                            <span className="text-xs font-semibold">Platform Users</span>
                            <Users className="w-5 h-5 text-purple-400" />
                        </div>
                        <div className="text-3xl font-black text-white">{stats.totalUsers}</div>
                        <div className="text-[11px] text-purple-400 font-medium">Registered accounts</div>
                    </div>

                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-2 shadow-xl">
                        <div className="flex items-center justify-between text-slate-400">
                            <span className="text-xs font-semibold">Total Products</span>
                            <Store className="w-5 h-5 text-amber-400" />
                        </div>
                        <div className="text-3xl font-black text-white">{stats.totalProducts}</div>
                        <div className="text-[11px] text-amber-400 font-medium">Active catalog items</div>
                    </div>
                </div>

                {/* Recent Platform Orders Table */}
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                        <h2 className="text-base font-bold text-white">Recent Platform Orders</h2>
                        <Link href="/admin/orders" className="text-xs text-indigo-400 hover:underline flex items-center gap-1">
                            <span>Manage All Orders</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-950 text-slate-400 uppercase font-mono">
                                <tr>
                                    <th className="p-3">Order Number</th>
                                    <th className="p-3">Customer</th>
                                    <th className="p-3">Total Amount</th>
                                    <th className="p-3">Status</th>
                                    <th className="p-3">Payment</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800 text-slate-300">
                                {recentOrders.map((ord) => (
                                    <tr key={ord.id} className="hover:bg-slate-800/40">
                                        <td className="p-3 font-mono font-bold text-indigo-400">{ord.order_number}</td>
                                        <td className="p-3 font-semibold text-white">{ord.customer?.name}</td>
                                        <td className="p-3 font-bold text-white">${ord.total_amount}</td>
                                        <td className="p-3">
                                            <span className="bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded text-[10px] font-bold uppercase">
                                                {ord.order_status}
                                            </span>
                                        </td>
                                        <td className="p-3 font-mono text-emerald-400 uppercase">{ord.payment?.payment_method}</td>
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
