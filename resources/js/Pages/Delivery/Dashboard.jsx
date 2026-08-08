import React from 'react';
import ShopLayout from '@/Layouts/ShopLayout';
import { router } from '@inertiajs/react';
import { Truck, MapPin, Phone, CheckCircle2, Clock, Navigation } from 'lucide-react';

export default function DeliveryDashboard({ myDeliveries, activeCount, completedCount }) {
    const handleStatusUpdate = (deliveryId, newStatus) => {
        router.put(`/delivery/status/${deliveryId}`, { delivery_status: newStatus });
    };

    return (
        <ShopLayout>
            <div className="max-w-5xl mx-auto space-y-8">
                {/* Header Banner */}
                <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-indigo-950 border border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
                    <div className="flex items-center space-x-4">
                        <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 rounded-2xl flex items-center justify-center border border-emerald-500/30 shadow-lg">
                            <Truck className="w-8 h-8" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-black text-white">Speed Delivery Partner Portal</h1>
                            <p className="text-xs text-slate-400 mt-0.5">Route assignment, real-time status updates, and customer confirmation.</p>
                        </div>
                    </div>

                    <div className="flex items-center space-x-4">
                        <div className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-2xl text-center">
                            <div className="text-xl font-black text-emerald-400">{activeCount}</div>
                            <div className="text-[10px] text-slate-400 uppercase font-mono">Active Jobs</div>
                        </div>
                        <div className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-2xl text-center">
                            <div className="text-xl font-black text-indigo-400">{completedCount}</div>
                            <div className="text-[10px] text-slate-400 uppercase font-mono">Completed</div>
                        </div>
                    </div>
                </div>

                {/* Delivery Assignments Cards List */}
                <div className="space-y-6">
                    <h2 className="text-lg font-bold text-white flex items-center gap-2">
                        <Navigation className="w-5 h-5 text-indigo-400" />
                        <span>Assigned Deliveries ({myDeliveries.length})</span>
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {myDeliveries.map((delivery) => (
                            <div 
                                key={delivery.id}
                                className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl flex flex-col justify-between"
                            >
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                                        <div>
                                            <div className="text-xs font-mono text-indigo-400 font-bold">
                                                {delivery.tracking_code}
                                            </div>
                                            <div className="text-[11px] text-slate-500">
                                                Order #: {delivery.order?.order_number}
                                            </div>
                                        </div>
                                        <span className={`px-3 py-1 rounded-full font-bold uppercase text-[10px] ${
                                            delivery.delivery_status === 'delivered' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                                            delivery.delivery_status === 'in_transit' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' :
                                            'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                                        }`}>
                                            {delivery.delivery_status}
                                        </span>
                                    </div>

                                    {/* Customer & Route info */}
                                    <div className="space-y-2 text-xs">
                                        <div className="flex items-start space-x-2 text-slate-200">
                                            <MapPin className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                                            <div>
                                                <div className="font-bold text-white">{delivery.order?.shipping_name}</div>
                                                <div className="text-slate-400 leading-tight">{delivery.order?.shipping_address}</div>
                                            </div>
                                        </div>

                                        <div className="flex items-center space-x-2 text-slate-300 pt-1">
                                            <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                                            <span className="font-mono">{delivery.order?.shipping_phone}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Status Update Controls */}
                                <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                                    <span className="text-[11px] text-slate-500">Update Status:</span>
                                    <div className="flex gap-2">
                                        {delivery.delivery_status !== 'picked_up' && delivery.delivery_status !== 'delivered' && (
                                            <button 
                                                onClick={() => handleStatusUpdate(delivery.id, 'picked_up')}
                                                className="bg-indigo-600/20 border border-indigo-500/40 hover:bg-indigo-600 text-indigo-300 hover:text-white text-xs font-semibold px-3 py-1.5 rounded-xl transition"
                                            >
                                                Picked Up
                                            </button>
                                        )}
                                        {delivery.delivery_status !== 'in_transit' && delivery.delivery_status !== 'delivered' && (
                                            <button 
                                                onClick={() => handleStatusUpdate(delivery.id, 'in_transit')}
                                                className="bg-purple-600/20 border border-purple-500/40 hover:bg-purple-600 text-purple-300 hover:text-white text-xs font-semibold px-3 py-1.5 rounded-xl transition"
                                            >
                                                In Transit
                                            </button>
                                        )}
                                        {delivery.delivery_status !== 'delivered' && (
                                            <button 
                                                onClick={() => handleStatusUpdate(delivery.id, 'delivered')}
                                                className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-1.5 rounded-xl shadow-lg shadow-emerald-600/30 transition flex items-center gap-1"
                                            >
                                                <CheckCircle2 className="w-3.5 h-3.5" />
                                                <span>Delivered</span>
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </ShopLayout>
    );
}
