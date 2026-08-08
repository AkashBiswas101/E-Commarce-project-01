import React from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { Store, Plus, Edit2, Trash2 } from 'lucide-react';

export default function VendorsIndex({ vendors }) {
    const { delete: destroy } = useForm();

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this vendor and their user account? This action cannot be undone.')) {
            destroy(route('admin.vendors.destroy', id));
        }
    };

    const handleStatusChange = (id, newStatus) => {
        router.put(route('admin.vendors.update_status', id), { status: newStatus }, { preserveScroll: true });
    };

    return (
        <AdminLayout>
            <Head title="Vendors Management" />
            
            <div className="max-w-7xl mx-auto space-y-6">
                <div className="flex justify-between items-center bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-amber-500/20 text-amber-400 rounded-xl flex items-center justify-center">
                            <Store className="w-6 h-6" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-black text-white">Vendors</h1>
                            <p className="text-slate-400 text-sm">Manage seller accounts and stores.</p>
                        </div>
                    </div>
                    
                    <Link 
                        href={route('admin.vendors.create')}
                        className="bg-amber-600 hover:bg-amber-500 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 transition"
                    >
                        <Plus className="w-5 h-5" /> Add Vendor
                    </Link>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-slate-300">
                            <thead className="bg-slate-950 text-slate-400 uppercase text-xs font-bold">
                                <tr>
                                    <th className="px-6 py-4">Store Details</th>
                                    <th className="px-6 py-4">Owner Info</th>
                                    <th className="px-6 py-4">Products</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800">
                                {vendors.data.map((vendor) => (
                                    <tr key={vendor.id} className="hover:bg-slate-800/50 transition">
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="font-bold text-white text-base">{vendor.store_name}</span>
                                                <span className="text-xs font-mono text-slate-500">/{vendor.slug}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="font-semibold text-indigo-400">{vendor.user?.name}</span>
                                                <span className="text-xs text-slate-400">{vendor.user?.email}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="font-bold text-white">{vendor.products_count}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <select
                                                value={vendor.status}
                                                onChange={(e) => handleStatusChange(vendor.id, e.target.value)}
                                                className={`text-xs font-bold px-2 py-1 rounded border-0 outline-none cursor-pointer uppercase ${
                                                    vendor.status === 'active' || vendor.status === 'approved' ? 'bg-emerald-500/20 text-emerald-400' :
                                                    vendor.status === 'pending' ? 'bg-amber-500/20 text-amber-400' :
                                                    'bg-rose-500/20 text-rose-400'
                                                }`}
                                            >
                                                <option value="active">Active/Approved</option>
                                                <option value="pending">Pending</option>
                                                <option value="suspended">Suspended</option>
                                            </select>
                                        </td>
                                        <td className="px-6 py-4 text-right space-x-2 whitespace-nowrap">
                                            <Link 
                                                href={route('admin.vendors.edit', vendor.id)}
                                                className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition"
                                            >
                                                <Edit2 className="w-4 h-4" />
                                            </Link>
                                            <button 
                                                onClick={() => handleDelete(vendor.id)}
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
