import React, { useState } from 'react';
import ShopLayout from '@/Layouts/ShopLayout';
import { useCart } from '@/Context/CartContext';
import { useForm, usePage, router } from '@inertiajs/react';
import { 
    CreditCard, MapPin, Phone, User, ShieldCheck, 
    CheckCircle2, ArrowRight, Wallet, Banknote 
} from 'lucide-react';

export default function Checkout() {
    const { auth } = usePage().props;
    const { cart, cartSubtotal, clearCart } = useCart();

    const [paymentMethod, setPaymentMethod] = useState('bkash');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const shippingFee = cartSubtotal > 100 ? 0 : 5.00;
    const totalPayable = cartSubtotal + shippingFee;

    const { data, setData, errors } = useForm({
        shipping_name: auth.user?.name || '',
        shipping_phone: auth.user?.phone || '',
        shipping_address: auth.user?.address || '',
        notes: '',
        promo_code: '',
    });

    const handleSubmitOrder = (e) => {
        e.preventDefault();
        if (cart.length === 0) return;

        setIsSubmitting(true);

        const payload = {
            items: cart.map(item => ({
                product_id: item.product_id,
                quantity: item.quantity,
            })),
            shipping_name: data.shipping_name,
            shipping_phone: data.shipping_phone,
            shipping_address: data.shipping_address,
            payment_method: paymentMethod,
            notes: data.notes,
            promo_code: data.promo_code,
        };

        router.post('/place-order', payload, {
            onSuccess: () => {
                clearCart();
            },
            onFinish: () => setIsSubmitting(false),
        });
    };

    if (cart.length === 0) {
        return (
            <ShopLayout>
                <div className="max-w-xl mx-auto py-16 text-center space-y-4">
                    <h2 className="text-2xl font-bold text-white">Your cart is empty</h2>
                    <p className="text-xs text-slate-400">Please add items to cart before proceeding to checkout.</p>
                </div>
            </ShopLayout>
        );
    }

    return (
        <ShopLayout>
            <div className="max-w-5xl mx-auto space-y-8">
                <div className="border-b border-slate-800 pb-4">
                    <h1 className="text-3xl font-black text-white">Checkout & Merchant Payment</h1>
                    <p className="text-xs text-slate-400 mt-1">Complete your delivery address and choose payment method.</p>
                </div>

                <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: Form Fields */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Delivery Information */}
                        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
                            <h2 className="text-base font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
                                <MapPin className="w-5 h-5 text-indigo-400" />
                                <span>Shipping & Delivery Details</span>
                            </h2>

                            <div className="space-y-4 text-xs">
                                <div>
                                    <label className="block text-slate-300 font-semibold mb-1">Full Name</label>
                                    <input 
                                        type="text"
                                        value={data.shipping_name}
                                        onChange={(e) => setData('shipping_name', e.target.value)}
                                        required
                                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white focus:border-indigo-500 focus:outline-none"
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-slate-300 font-semibold mb-1">Phone Number</label>
                                        <input 
                                            type="text"
                                            value={data.shipping_phone}
                                            onChange={(e) => setData('shipping_phone', e.target.value)}
                                            required
                                            placeholder="+8801XXXXXXX"
                                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white focus:border-indigo-500 focus:outline-none"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-slate-300 font-semibold mb-1">Delivery Address</label>
                                        <input 
                                            type="text"
                                            value={data.shipping_address}
                                            onChange={(e) => setData('shipping_address', e.target.value)}
                                            required
                                            placeholder="House, Road, Area, City"
                                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white focus:border-indigo-500 focus:outline-none"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-slate-300 font-semibold mb-1">Special Delivery Notes (Optional)</label>
                                    <textarea 
                                        value={data.notes}
                                        onChange={(e) => setData('notes', e.target.value)}
                                        rows="2"
                                        placeholder="e.g. Leave package at gate or call upon arrival"
                                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                    ></textarea>
                                </div>
                            </div>
                        </div>

                        {/* Payment Options */}
                        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
                            <h2 className="text-base font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
                                <CreditCard className="w-5 h-5 text-indigo-400" />
                                <span>Payment Method Gateway</span>
                            </h2>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                {[
                                    { id: 'bkash', label: 'bKash Mobile', icon: Wallet, color: 'text-pink-400' },
                                    { id: 'nagad', label: 'Nagad Pay', icon: Wallet, color: 'text-orange-400' },
                                    { id: 'stripe', label: 'Credit Card', icon: CreditCard, color: 'text-indigo-400' },
                                    { id: 'cod', label: 'Cash on Delivery', icon: Banknote, color: 'text-emerald-400' },
                                ].map((method) => {
                                    const Icon = method.icon;
                                    const isSelected = paymentMethod === method.id;
                                    return (
                                        <button
                                            type="button"
                                            key={method.id}
                                            onClick={() => setPaymentMethod(method.id)}
                                            className={`p-4 rounded-2xl border text-center transition flex flex-col items-center space-y-2 ${
                                                isSelected 
                                                    ? 'bg-indigo-600/20 border-indigo-500 text-white' 
                                                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                                            }`}
                                        >
                                            <Icon className={`w-6 h-6 ${method.color}`} />
                                            <span className="text-xs font-bold">{method.label}</span>
                                        </button>
                                    );
                                })}
                            </div>

                            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs text-slate-400 space-y-1">
                                <div className="font-semibold text-white">Payment Processing Mode:</div>
                                <p>Simulating secure online merchant transaction approval for <span className="font-mono text-indigo-400 uppercase font-bold">{paymentMethod}</span>.</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Order Summary & Place Order */}
                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 self-start shadow-xl">
                        <h2 className="text-lg font-bold text-white border-b border-slate-800 pb-3">Items in Order</h2>

                        <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                            {cart.map((item) => (
                                <div key={item.product_id} className="flex items-center justify-between text-xs">
                                    <div className="flex items-center space-x-2">
                                        <span className="font-bold text-indigo-400">{item.quantity}x</span>
                                        <span className="text-slate-200 truncate max-w-[140px]">{item.name}</span>
                                    </div>
                                    <span className="font-mono text-white">${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>

                        <div className="space-y-2 text-xs text-slate-300 pt-3 border-t border-slate-800">
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>${cartSubtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Shipping Fee</span>
                                <span>${shippingFee.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-base font-black text-white pt-2 border-t border-slate-800">
                                <span>Total Amount</span>
                                <span className="text-indigo-400">${totalPayable.toFixed(2)}</span>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-sm rounded-2xl shadow-lg shadow-emerald-600/30 transition flex items-center justify-center space-x-2"
                        >
                            {isSubmitting ? (
                                <span>Processing Payment...</span>
                            ) : (
                                <>
                                    <span>Place Order & Pay</span>
                                    <CheckCircle2 className="w-5 h-5" />
                                </>
                            )}
                        </button>

                        <div className="text-[11px] text-center text-slate-500 flex items-center justify-center gap-1.5">
                            <ShieldCheck className="w-4 h-4 text-emerald-400" />
                            <span>100% Protected Transaction</span>
                        </div>
                    </div>
                </form>
            </div>
        </ShopLayout>
    );
}
