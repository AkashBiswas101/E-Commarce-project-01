import React from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { router } from '@inertiajs/react';
import { Users, ShieldCheck, UserCheck } from 'lucide-react';

export default function AdminUsers({ users }) {
    const handleRoleChange = (id, newRole) => {
        router.put(`/admin/users/${id}/role`, { role: newRole });
    };

    return (
        <AdminLayout>
            <div className="max-w-6xl mx-auto space-y-8">
                <div className="border-b border-slate-800 pb-4">
                    <h1 className="text-3xl font-black text-white flex items-center gap-3">
                        <Users className="w-8 h-8 text-purple-400" />
                        <span>User Role & RBAC Management</span>
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">Assign system roles (Admin, Vendor, Delivery Rider, Customer) to platform accounts.</p>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-950 text-slate-400 uppercase font-mono border-b border-slate-800">
                                <tr>
                                    <th className="p-4">User Name</th>
                                    <th className="p-4">Email</th>
                                    <th className="p-4">Phone</th>
                                    <th className="p-4">Current Role</th>
                                    <th className="p-4 text-right">Update Role</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800 text-slate-300">
                                {users.data.map((u) => (
                                    <tr key={u.id} className="hover:bg-slate-800/40 transition">
                                        <td className="p-4 flex items-center space-x-3">
                                            <img 
                                                src={u.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'} 
                                                alt="" 
                                                className="w-9 h-9 rounded-full object-cover border border-slate-800" 
                                            />
                                            <div className="font-bold text-white text-sm">{u.name}</div>
                                        </td>
                                        <td className="p-4 font-mono text-slate-400">{u.email}</td>
                                        <td className="p-4 font-mono text-slate-400">{u.phone || 'N/A'}</td>
                                        <td className="p-4">
                                            <span className={`px-2.5 py-0.5 rounded-full font-bold uppercase text-[10px] ${
                                                u.role === 'admin' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                                                u.role === 'vendor' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' :
                                                u.role === 'delivery' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                                                'bg-slate-800 text-slate-300'
                                            }`}>
                                                {u.role}
                                            </span>
                                        </td>
                                        <td className="p-4 text-right">
                                            <select 
                                                value={u.role}
                                                onChange={(e) => handleRoleChange(u.id, e.target.value)}
                                                className="bg-slate-950 border border-slate-800 text-xs text-white rounded-xl px-3 py-1.5 focus:border-indigo-500 focus:outline-none"
                                            >
                                                <option value="customer">Customer</option>
                                                <option value="vendor">Vendor</option>
                                                <option value="delivery">Delivery Rider</option>
                                                <option value="admin">Administrator</option>
                                            </select>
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
