import React from 'react';
import ShopLayout from '@/Layouts/ShopLayout';
import { Package, Truck, Clock, CheckCircle2 } from 'lucide-react';

export default function CustomerOrders({ orders }) {
    return (
        <ShopLayout>
            <div className="max-w-4xl mx-auto space-y-8">
                <div className="border-b border-slate-800 pb-4">
                    <h1 className="text-3xl font-black text-white flex items-center gap-3">
                        <Package className="w-8 h-8 text-indigo-400" />
                        <span>My Order History</span>
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">Track active deliveries and review previous purchases.</p>
                </div>

                {orders.length === 0 ? (
                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-12 text-center text-slate-400">
                        <Package className="w-12 h-12 mx-auto text-slate-700 mb-2" />
                        <h3 className="text-base font-bold text-white">No orders placed yet</h3>
                        <p className="text-xs text-slate-500">Your recent orders will appear here once placed.</p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <div key={order.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
                                <div className="flex flex-wrap items-center justify-between border-b border-slate-800 pb-3 gap-2">
                                    <div>
                                        <div className="text-sm font-bold text-white font-mono">{order.order_number}</div>
                                        <div className="text-[11px] text-slate-500">{new Date(order.created_at).toLocaleDateString()}</div>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <span className={`text-xs px-3 py-1 rounded-full font-bold uppercase ${
                                            order.order_status === 'delivered' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                                            order.order_status === 'shipped' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' :
                                            'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                                        }`}>
                                            {order.order_status}
                                        </span>
                                        <span className="text-sm font-black text-white">${order.total_amount}</span>
                                    </div>
                                </div>

                                {/* Items list */}
                                <div className="space-y-2">
                                    {order.items?.map((item) => (
                                        <div key={item.id} className="flex justify-between items-center text-xs text-slate-300">
                                            <span>{item.quantity}× {item.product_name}</span>
                                            <span className="font-mono text-slate-400">${item.subtotal}</span>
                                        </div>
                                    ))}
                                </div>

                                {order.delivery && (
                                    <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 flex items-center justify-between text-xs font-mono">
                                        <div className="flex items-center space-x-2 text-slate-400">
                                            <Truck className="w-4 h-4 text-indigo-400" />
                                            <span>Tracking: {order.delivery.tracking_code}</span>
                                        </div>
                                        <span className="text-indigo-300 capitalize">{order.delivery.delivery_status}</span>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </ShopLayout>
    );
}
