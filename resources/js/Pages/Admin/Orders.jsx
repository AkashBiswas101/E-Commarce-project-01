import React from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { router } from '@inertiajs/react';
import { ShoppingBag, Truck, UserCheck } from 'lucide-react';

export default function AdminOrders({ orders, deliveryRiders }) {
    const handleAssignDelivery = (orderId, riderId) => {
        if (!riderId) return;
        router.post(`/admin/orders/${orderId}/assign-delivery`, { delivery_person_id: riderId });
    };

    return (
        <AdminLayout>
            <div className="max-w-6xl mx-auto space-y-8">
                <div className="border-b border-slate-800 pb-4">
                    <h1 className="text-3xl font-black text-white flex items-center gap-3">
                        <ShoppingBag className="w-8 h-8 text-indigo-400" />
                        <span>Platform Global Order Overseer</span>
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">Monitor all store orders, track shipping logistics, and manually assign delivery riders.</p>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-950 text-slate-400 uppercase font-mono border-b border-slate-800">
                                <tr>
                                    <th className="p-4">Order #</th>
                                    <th className="p-4">Customer</th>
                                    <th className="p-4">Total Paid</th>
                                    <th className="p-4">Order Status</th>
                                    <th className="p-4">Assigned Delivery Rider</th>
                                    <th className="p-4 text-right">Assign Rider</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800 text-slate-300">
                                {orders.data.map((ord) => (
                                    <tr key={ord.id} className="hover:bg-slate-800/40 transition">
                                        <td className="p-4 font-mono font-bold text-indigo-400">{ord.order_number}</td>
                                        <td className="p-4 font-semibold text-white">{ord.customer?.name}</td>
                                        <td className="p-4 font-bold text-white">${ord.total_amount}</td>
                                        <td className="p-4">
                                            <span className="bg-indigo-500/20 text-indigo-300 px-2.5 py-0.5 rounded-full font-bold uppercase text-[10px]">
                                                {ord.order_status}
                                            </span>
                                        </td>
                                        <td className="p-4 font-semibold text-emerald-400">
                                            {ord.delivery?.delivery_person?.name || <span className="text-slate-500 italic">Unassigned</span>}
                                        </td>
                                        <td className="p-4 text-right">
                                            <select 
                                                defaultValue={ord.delivery?.delivery_person_id || ''}
                                                onChange={(e) => handleAssignDelivery(ord.id, e.target.value)}
                                                className="bg-slate-950 border border-slate-800 text-xs text-white rounded-xl px-3 py-1.5 focus:border-indigo-500 focus:outline-none"
                                            >
                                                <option value="">Select Rider...</option>
                                                {deliveryRiders.map((r) => (
                                                    <option key={r.id} value={r.id}>{r.name}</option>
                                                ))}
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
