import React, { useState } from 'react';
import ShopLayout from '@/Layouts/ShopLayout';
import { useCart } from '@/Context/CartContext';
import { Link } from '@inertiajs/react';
import { ShoppingBag, Trash2, ArrowRight, ShieldCheck, Tag } from 'lucide-react';

export default function Cart() {
    const { cart, updateQuantity, removeFromCart, clearCart, cartSubtotal } = useCart();
    const [promoCode, setPromoCode] = useState('');
    const [appliedDiscount, setAppliedDiscount] = useState(0);
    const [promoMessage, setPromoMessage] = useState('');

    const handleApplyPromo = (e) => {
        e.preventDefault();
        if (promoCode.toUpperCase() === 'WELCOME10') {
            const discount = (cartSubtotal * 0.10);
            setAppliedDiscount(discount);
            setPromoMessage('✨ 10% Coupon WELCOME10 applied successfully!');
        } else if (promoCode.toUpperCase() === 'TECH50' && cartSubtotal >= 300) {
            setAppliedDiscount(50);
            setPromoMessage('✨ $50 Discount Coupon TECH50 applied!');
        } else {
            setAppliedDiscount(0);
            setPromoMessage('❌ Invalid coupon code or minimum order requirement not met.');
        }
    };

    const shippingFee = cartSubtotal > 100 ? 0 : 5.00;
    const finalTotal = Math.max(0, cartSubtotal - appliedDiscount + shippingFee);

    return (
        <ShopLayout>
            <div className="max-w-5xl mx-auto space-y-8">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <h1 className="text-3xl font-black text-white flex items-center gap-3">
                        <ShoppingBag className="w-8 h-8 text-indigo-400" />
                        <span>Shopping Cart</span>
                    </h1>
                    {cart.length > 0 && (
                        <button 
                            onClick={clearCart}
                            className="text-xs text-rose-400 hover:underline"
                        >
                            Clear Cart
                        </button>
                    )}
                </div>

                {cart.length === 0 ? (
                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-12 text-center space-y-4">
                        <ShoppingBag className="w-16 h-16 mx-auto text-slate-700" />
                        <h2 className="text-xl font-bold text-white">Your cart is currently empty</h2>
                        <p className="text-xs text-slate-400">Browse our storefront catalog and add your favorite products!</p>
                        <Link 
                            href="/"
                            className="inline-flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm px-6 py-3 rounded-xl transition shadow-lg shadow-indigo-600/30"
                        >
                            <span>Explore Storefront</span>
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Cart Item List */}
                        <div className="lg:col-span-2 space-y-4">
                            {cart.map((item) => (
                                <div 
                                    key={item.product_id}
                                    className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center justify-between gap-4"
                                >
                                    <div className="flex items-center space-x-4 flex-1">
                                        <img 
                                            src={item.image} 
                                            alt={item.name}
                                            className="w-16 h-16 rounded-xl object-cover bg-slate-950 border border-slate-800"
                                        />
                                        <div>
                                            <h3 className="font-bold text-sm text-white">{item.name}</h3>
                                            <p className="text-xs text-slate-400">{item.vendor_name}</p>
                                            <div className="text-sm font-black text-indigo-400 mt-1">${item.price}</div>
                                        </div>
                                    </div>

                                    {/* Quantity Stepper */}
                                    <div className="flex items-center space-x-3">
                                        <div className="flex items-center bg-slate-950 border border-slate-800 rounded-lg">
                                            <button 
                                                onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                                                className="px-2.5 py-1 text-slate-300 hover:bg-slate-800"
                                            >
                                                -
                                            </button>
                                            <span className="px-3 text-xs font-bold text-white">{item.quantity}</span>
                                            <button 
                                                onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                                                className="px-2.5 py-1 text-slate-300 hover:bg-slate-800"
                                            >
                                                +
                                            </button>
                                        </div>

                                        <button 
                                            onClick={() => removeFromCart(item.product_id)}
                                            className="p-2 text-slate-500 hover:text-rose-400 transition"
                                            title="Remove Item"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Order Summary Side Card */}
                        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 self-start shadow-xl">
                            <h2 className="text-lg font-bold text-white border-b border-slate-800 pb-3">Order Summary</h2>

                            {/* Promo Code Input */}
                            <form onSubmit={handleApplyPromo} className="space-y-2">
                                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                                    <Tag className="w-3.5 h-3.5 text-indigo-400" />
                                    <span>Promo / Coupon Code:</span>
                                </label>
                                <div className="flex gap-2">
                                    <input 
                                        type="text"
                                        value={promoCode}
                                        onChange={(e) => setPromoCode(e.target.value)}
                                        placeholder="e.g. WELCOME10"
                                        className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white uppercase focus:outline-none focus:border-indigo-500"
                                    />
                                    <button 
                                        type="submit"
                                        className="bg-slate-800 hover:bg-slate-700 text-xs text-white px-3 py-2 rounded-xl font-semibold transition"
                                    >
                                        Apply
                                    </button>
                                </div>
                                {promoMessage && (
                                    <div className="text-[11px] font-medium text-indigo-300">{promoMessage}</div>
                                )}
                            </form>

                            {/* Calculation Rows */}
                            <div className="space-y-2 text-xs text-slate-300 pt-2 border-t border-slate-800">
                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span className="font-semibold text-white">${cartSubtotal.toFixed(2)}</span>
                                </div>
                                {appliedDiscount > 0 && (
                                    <div className="flex justify-between text-rose-400">
                                        <span>Discount</span>
                                        <span>-${appliedDiscount.toFixed(2)}</span>
                                    </div>
                                )}
                                <div className="flex justify-between">
                                    <span>Estimated Shipping</span>
                                    <span>{shippingFee === 0 ? <span className="text-emerald-400 font-bold">FREE</span> : `$${shippingFee.toFixed(2)}`}</span>
                                </div>
                                <div className="flex justify-between text-sm font-black text-white pt-2 border-t border-slate-800">
                                    <span>Total Payable</span>
                                    <span className="text-indigo-400">${finalTotal.toFixed(2)}</span>
                                </div>
                            </div>

                            <Link 
                                href="/checkout"
                                className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm rounded-2xl flex items-center justify-center space-x-2 shadow-lg shadow-indigo-600/30 transition"
                            >
                                <span>Proceed to Checkout</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>

                            <div className="flex items-center justify-center space-x-2 text-[11px] text-slate-500 pt-2">
                                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                                <span>SSL Encrypted Checkout</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </ShopLayout>
    );
}
