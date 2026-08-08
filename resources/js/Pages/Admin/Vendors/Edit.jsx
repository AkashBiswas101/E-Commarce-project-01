import React from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Store, Save, ArrowLeft } from 'lucide-react';

export default function VendorsEdit({ vendor }) {
    const { data, setData, put, processing, errors } = useForm({
        name: vendor.user?.name || '',
        email: vendor.user?.email || '',
        password: '',
        store_name: vendor.store_name,
        description: vendor.description || '',
        contact_email: vendor.contact_email || '',
        contact_phone: vendor.contact_phone || '',
        address: vendor.address || '',
        status: vendor.status
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('admin.vendors.update', vendor.id));
    };

    return (
        <AdminLayout>
            <Head title={`Edit Vendor: ${vendor.store_name}`} />
            
            <div className="max-w-4xl mx-auto space-y-6">
                <div className="flex justify-between items-center bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-amber-500/20 text-amber-400 rounded-xl flex items-center justify-center">
                            <Store className="w-6 h-6" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-black text-white">Edit Vendor</h1>
                            <p className="text-slate-400 text-sm">Update seller account and store details.</p>
                        </div>
                    </div>
                    
                    <Link 
                        href={route('admin.vendors.index')}
                        className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2.5 rounded-xl font-bold flex items-center gap-2 transition"
                    >
                        <ArrowLeft className="w-4 h-4" /> Back
                    </Link>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
                    <form onSubmit={submit} className="space-y-8">
                        {/* User Details */}
                        <div className="space-y-4">
                            <h2 className="text-lg font-black text-white border-b border-slate-800 pb-2">User Account Details</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-300 mb-2">Owner Name</label>
                                    <input
                                        type="text"
                                        value={data.name}
                                        onChange={e => setData('name', e.target.value)}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-xl text-white px-4 py-3 focus:ring-2 focus:ring-amber-500"
                                        required
                                    />
                                    {errors.name && <p className="mt-2 text-sm text-rose-400">{errors.name}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-300 mb-2">Login Email</label>
                                    <input
                                        type="email"
                                        value={data.email}
                                        onChange={e => setData('email', e.target.value)}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-xl text-white px-4 py-3 focus:ring-2 focus:ring-amber-500"
                                        required
                                    />
                                    {errors.email && <p className="mt-2 text-sm text-rose-400">{errors.email}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-300 mb-2">Password (Leave blank to keep current)</label>
                                    <input
                                        type="password"
                                        value={data.password}
                                        onChange={e => setData('password', e.target.value)}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-xl text-white px-4 py-3 focus:ring-2 focus:ring-amber-500"
                                        minLength="8"
                                    />
                                    {errors.password && <p className="mt-2 text-sm text-rose-400">{errors.password}</p>}
                                </div>
                            </div>
                        </div>

                        {/* Store Details */}
                        <div className="space-y-4">
                            <h2 className="text-lg font-black text-white border-b border-slate-800 pb-2">Store Details</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-300 mb-2">Store Name</label>
                                    <input
                                        type="text"
                                        value={data.store_name}
                                        onChange={e => setData('store_name', e.target.value)}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-xl text-white px-4 py-3 focus:ring-2 focus:ring-amber-500"
                                        required
                                    />
                                    {errors.store_name && <p className="mt-2 text-sm text-rose-400">{errors.store_name}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-300 mb-2">Store Contact Email</label>
                                    <input
                                        type="email"
                                        value={data.contact_email}
                                        onChange={e => setData('contact_email', e.target.value)}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-xl text-white px-4 py-3 focus:ring-2 focus:ring-amber-500"
                                        required
                                    />
                                    {errors.contact_email && <p className="mt-2 text-sm text-rose-400">{errors.contact_email}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-300 mb-2">Store Contact Phone</label>
                                    <input
                                        type="text"
                                        value={data.contact_phone}
                                        onChange={e => setData('contact_phone', e.target.value)}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-xl text-white px-4 py-3 focus:ring-2 focus:ring-amber-500"
                                        required
                                    />
                                    {errors.contact_phone && <p className="mt-2 text-sm text-rose-400">{errors.contact_phone}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-300 mb-2">Store Status</label>
                                    <select
                                        value={data.status}
                                        onChange={e => setData('status', e.target.value)}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-xl text-white px-4 py-3 focus:ring-2 focus:ring-amber-500"
                                        required
                                    >
                                        <option value="active">Active/Approved</option>
                                        <option value="pending">Pending Approval</option>
                                        <option value="suspended">Suspended</option>
                                    </select>
                                    {errors.status && <p className="mt-2 text-sm text-rose-400">{errors.status}</p>}
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-semibold text-slate-300 mb-2">Store Address</label>
                                    <textarea
                                        value={data.address}
                                        onChange={e => setData('address', e.target.value)}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-xl text-white px-4 py-3 focus:ring-2 focus:ring-amber-500 min-h-[80px]"
                                        required
                                    />
                                    {errors.address && <p className="mt-2 text-sm text-rose-400">{errors.address}</p>}
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-semibold text-slate-300 mb-2">Store Description</label>
                                    <textarea
                                        value={data.description}
                                        onChange={e => setData('description', e.target.value)}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-xl text-white px-4 py-3 focus:ring-2 focus:ring-amber-500 min-h-[120px]"
                                        required
                                    />
                                    {errors.description && <p className="mt-2 text-sm text-rose-400">{errors.description}</p>}
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end pt-6 border-t border-slate-800">
                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-amber-600 hover:bg-amber-500 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 transition disabled:opacity-50"
                            >
                                <Save className="w-5 h-5" /> Save Changes
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
