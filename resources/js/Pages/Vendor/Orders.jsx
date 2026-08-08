import React from 'react';
import ShopLayout from '@/Layouts/ShopLayout';
import { router } from '@inertiajs/react';
import { ShoppingCart, CheckCircle, Clock, Truck } from 'lucide-react';

export default function VendorOrders({ orderItems }) {
    const handleStatusChange = (orderId, newStatus) => {
        router.put(`/vendor/orders/${orderId}/status`, { order_status: newStatus });
    };

    return (
        <ShopLayout>
            <div className="max-w-6xl mx-auto space-y-8">
                <div className="border-b border-slate-800 pb-4">
                    <h1 className="text-3xl font-black text-white flex items-center gap-3">
                        <ShoppingCart className="w-8 h-8 text-indigo-400" />
                        <span>Vendor Order Fulfillment Center</span>
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">Verify incoming customer orders and transition to processing / ready for delivery.</p>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-950 text-slate-400 uppercase font-mono border-b border-slate-800">
                                <tr>
                                    <th className="p-4">Order #</th>
                                    <th className="p-4">Customer Details</th>
                                    <th className="p-4">Item Name</th>
                                    <th className="p-4">Amount</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4 text-right">Update Order Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800 text-slate-300">
                                {orderItems.data.map((item) => (
                                    <tr key={item.id} className="hover:bg-slate-800/40 transition">
                                        <td className="p-4 font-mono font-bold text-indigo-400">
                                            {item.order?.order_number}
                                        </td>
                                        <td className="p-4">
                                            <div className="font-bold text-white">{item.order?.customer?.name || 'Customer'}</div>
                                            <div className="text-slate-500 text-[11px]">{item.order?.shipping_phone}</div>
                                        </td>
                                        <td className="p-4 font-semibold text-white">
                                            {item.product_name} <span className="text-indigo-400">×{item.quantity}</span>
                                        </td>
                                        <td className="p-4 font-bold text-white">${item.subtotal}</td>
                                        <td className="p-4">
                                            <span className={`px-2.5 py-0.5 rounded-full font-bold uppercase text-[10px] ${
                                                item.order?.order_status === 'delivered' ? 'bg-emerald-500/20 text-emerald-300' :
                                                item.order?.order_status === 'shipped' ? 'bg-indigo-500/20 text-indigo-300' :
                                                'bg-amber-500/20 text-amber-300'
                                            }`}>
                                                {item.order?.order_status}
                                            </span>
                                        </td>
                                        <td className="p-4 text-right">
                                            <select 
                                                value={item.order?.order_status}
                                                onChange={(e) => handleStatusChange(item.order_id, e.target.value)}
                                                className="bg-slate-950 border border-slate-800 text-xs text-white rounded-xl px-3 py-1.5 focus:border-indigo-500 focus:outline-none"
                                            >
                                                <option value="pending">Pending</option>
                                                <option value="processing">Processing / POS Verified</option>
                                                <option value="shipped">Shipped / Dispatched</option>
                                                <option value="delivered">Delivered</option>
                                            </select>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </ShopLayout>
    );
}
