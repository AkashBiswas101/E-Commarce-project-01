import React from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Shield, Plus, Edit2, Trash2, AlertCircle } from 'lucide-react';

export default function RolesIndex({ roles }) {
    const { delete: destroy } = useForm();

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this role?')) {
            destroy(route('admin.roles.destroy', id));
        }
    };

    return (
        <AdminLayout>
            <Head title="Role Management" />
            
            <div className="max-w-7xl mx-auto space-y-6">
                <div className="flex justify-between items-center bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-indigo-500/20 text-indigo-400 rounded-xl flex items-center justify-center">
                            <Shield className="w-6 h-6" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-black text-white">System Roles</h1>
                            <p className="text-slate-400 text-sm">Manage access control and permissions.</p>
                        </div>
                    </div>
                    
                    <Link 
                        href={route('admin.roles.create')}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 transition"
                    >
                        <Plus className="w-5 h-5" /> Create Role
                    </Link>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
                    <table className="w-full text-left text-sm text-slate-300">
                        <thead className="bg-slate-950 text-slate-400 uppercase text-xs font-bold">
                            <tr>
                                <th className="px-6 py-4">ID</th>
                                <th className="px-6 py-4">Role Name</th>
                                <th className="px-6 py-4">Assigned Users</th>
                                <th className="px-6 py-4">Created At</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                            {roles.map((role) => (
                                <tr key={role.id} className="hover:bg-slate-800/50 transition">
                                    <td className="px-6 py-4 font-mono text-slate-500">#{role.id}</td>
                                    <td className="px-6 py-4 font-bold text-white capitalize">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                                            {role.name}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 font-semibold text-indigo-400">
                                        {role.users_count} Users
                                    </td>
                                    <td className="px-6 py-4 text-slate-400">
                                        {new Date(role.created_at).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 text-right space-x-2">
                                        <Link 
                                            href={route('admin.roles.edit', role.id)}
                                            className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition"
                                        >
                                            <Edit2 className="w-4 h-4" />
                                        </Link>
                                        
                                        {!['admin', 'vendor', 'delivery', 'customer'].includes(role.name) ? (
                                            <button 
                                                onClick={() => handleDelete(role.id)}
                                                className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        ) : (
                                            <button 
                                                disabled
                                                title="System roles cannot be deleted"
                                                className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-800 text-slate-600 cursor-not-allowed"
                                            >
                                                <AlertCircle className="w-4 h-4" />
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
}
