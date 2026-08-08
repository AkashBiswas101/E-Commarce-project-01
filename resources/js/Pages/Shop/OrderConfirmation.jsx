import React from 'react';
import ShopLayout from '@/Layouts/ShopLayout';
import { Link } from '@inertiajs/react';
import { 
    CheckCircle2, Package, Truck, MapPin, 
    ArrowRight, Clock, ShieldCheck 
} from 'lucide-react';

export default function OrderConfirmation({ order }) {
    return (
        <ShopLayout>
            <div className="max-w-3xl mx-auto space-y-8 py-6">
                {/* Header Success Badge */}
                <div className="bg-slate-900 border border-emerald-500/30 rounded-3xl p-8 text-center space-y-4 shadow-2xl relative overflow-hidden">
                    <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/40 animate-bounce">
                        <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <div className="space-y-1">
                        <h1 className="text-3xl font-black text-white">Order Confirmed!</h1>
                        <p className="text-xs text-slate-400">Thank you for shopping with ShopEase. Payment has been verified & approved.</p>
                    </div>

                    <div className="inline-flex items-center space-x-2 bg-slate-950 px-4 py-2 rounded-xl border border-slate-800 text-xs text-slate-300 font-mono">
                        <span>Order #: <strong className="text-indigo-400">{order.order_number}</strong></span>
                    </div>
                </div>

                {/* Delivery Logistics Timeline */}
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
                    <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                        <Truck className="w-5 h-5 text-indigo-400" />
                        <span>Real-Time Logistics Status</span>
                    </h2>

                    <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-indigo-500/30">
                        {[
                            { title: 'Order Placed & Payment Approved', status: 'Completed', active: true },
                            { title: 'Merchant POS & Inventory Fulfillment', status: order.order_status !== 'pending' ? 'Completed' : 'Processing', active: order.order_status !== 'pending' },
                            { title: 'Picked Up by Speed Delivery Rider', status: ['shipped', 'delivered'].includes(order.order_status) ? 'Completed' : 'Pending', active: ['shipped', 'delivered'].includes(order.order_status) },
                            { title: 'Out for Delivery / Delivered', status: order.order_status === 'delivered' ? 'Delivered' : 'En Route', active: order.order_status === 'delivered' },
                        ].map((step, idx) => (
                            <div key={idx} className="relative flex items-center space-x-3">
                                <div className={`absolute -left-6 w-4 h-4 rounded-full border-2 ${
                                    step.active ? 'bg-indigo-500 border-indigo-400 shadow-md shadow-indigo-500/50' : 'bg-slate-800 border-slate-700'
                                }`}></div>
                                <div>
                                    <div className="text-xs font-bold text-white">{step.title}</div>
                                    <div className="text-[11px] text-slate-400">{step.status}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {order.delivery && (
                        <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs flex justify-between items-center font-mono">
                            <span className="text-slate-400">Tracking Code:</span>
                            <span className="text-indigo-400 font-bold">{order.delivery.tracking_code}</span>
                        </div>
                    )}
                </div>

                {/* Items Summary */}
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
                    <h2 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-3">Order Receipt</h2>

                    <div className="space-y-3">
                        {order.items?.map((item) => (
                            <div key={item.id} className="flex justify-between items-center text-xs">
                                <div className="space-y-0.5">
                                    <div className="font-semibold text-white">{item.product_name}</div>
                                    <div className="text-slate-400">${item.price} × {item.quantity}</div>
                                </div>
                                <div className="font-bold text-slate-200">${item.subtotal}</div>
                            </div>
                        ))}
                    </div>

                    <div className="pt-3 border-t border-slate-800 text-xs space-y-1">
                        <div className="flex justify-between text-slate-400">
                            <span>Subtotal:</span>
                            <span>${order.subtotal}</span>
                        </div>
                        <div className="flex justify-between text-slate-400">
                            <span>Shipping Fee:</span>
                            <span>${order.shipping_fee}</span>
                        </div>
                        <div className="flex justify-between text-sm font-black text-white pt-2">
                            <span>Total Paid:</span>
                            <span className="text-indigo-400">${order.total_amount}</span>
                        </div>
                    </div>
                </div>

                <div className="text-center pt-4">
                    <Link
                        href="/my-orders"
                        className="inline-flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs px-6 py-3 rounded-xl transition"
                    >
                        <span>View Order History</span>
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </ShopLayout>
    );
}
