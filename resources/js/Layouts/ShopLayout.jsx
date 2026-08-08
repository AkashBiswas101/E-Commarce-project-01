import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { CartProvider, useCart } from '@/Context/CartContext';
import { 
    ShoppingBag, Search, User, LogOut, ShieldAlert, Store, 
    Truck, LayoutDashboard, Menu, X, ChevronRight, Sparkles 
} from 'lucide-react';

function Header() {
    const { auth, flash } = usePage().props;
    const { cartCount } = useCart();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white shadow-xl">
            {/* Top Promo Banner */}
            <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white text-xs font-semibold py-1.5 px-4 text-center tracking-wide flex items-center justify-center space-x-2">
                <Sparkles className="w-3.5 h-3.5 animate-spin" />
                <span>ShopEase Summer Super Sale: Use code <span className="bg-white/20 px-2 py-0.5 rounded text-amber-300 font-mono">WELCOME10</span> for 10% OFF!</span>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 gap-4">
                    {/* Brand Logo */}
                    <Link href="/" className="flex items-center space-x-2 text-2xl font-black tracking-tight text-white hover:opacity-90 transition">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                            <ShoppingBag className="w-6 h-6 text-white" />
                        </div>
                        <span className="bg-gradient-to-r from-white via-slate-100 to-indigo-300 bg-clip-text text-transparent">
                            ShopEase
                        </span>
                    </Link>

                    {/* Desktop Navigation Links */}
                    <nav className="hidden md:flex items-center space-x-6 text-sm font-medium text-slate-300">
                        <Link href="/" className="hover:text-indigo-400 transition-colors">Storefront</Link>
                        {auth.user?.role === 'customer' && (
                            <Link href="/my-orders" className="hover:text-indigo-400 transition-colors">My Orders</Link>
                        )}
                        {auth.user?.role === 'vendor' && (
                            <Link href="/vendor/dashboard" className="flex items-center gap-1.5 text-indigo-400 bg-indigo-500/10 px-3 py-1.5 rounded-lg border border-indigo-500/20 font-semibold hover:bg-indigo-500/20 transition">
                                <Store className="w-4 h-4" /> Vendor Hub
                            </Link>
                        )}
                        {auth.user?.role === 'delivery' && (
                            <Link href="/delivery/dashboard" className="flex items-center gap-1.5 text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/20 font-semibold hover:bg-emerald-500/20 transition">
                                <Truck className="w-4 h-4" /> Rider Portal
                            </Link>
                        )}
                        {auth.user?.role === 'admin' && (
                            <Link href="/admin/dashboard" className="flex items-center gap-1.5 text-amber-400 bg-amber-500/10 px-3 py-1.5 rounded-lg border border-amber-500/20 font-semibold hover:bg-amber-500/20 transition">
                                <LayoutDashboard className="w-4 h-4" /> Admin Center
                            </Link>
                        )}
                    </nav>

                    {/* Right User & Cart Action Bar */}
                    <div className="flex items-center space-x-4">
                        {/* Cart Button */}
                        <Link href="/cart" className="relative p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white transition-all shadow-inner group">
                            <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {/* Account Menu */}
                        {auth.user ? (
                            <div className="flex items-center space-x-3">
                                <div className="hidden lg:block text-right">
                                    <div className="text-sm font-semibold text-white">{auth.user.name}</div>
                                    <div className="text-xs font-mono uppercase text-indigo-400 font-bold">{auth.user.role}</div>
                                </div>
                                <Link 
                                    href="/logout" 
                                    method="post" 
                                    as="button"
                                    className="p-2 rounded-xl bg-slate-800/80 hover:bg-rose-500/20 hover:text-rose-400 text-slate-400 transition"
                                    title="Sign Out"
                                >
                                    <LogOut className="w-5 h-5" />
                                </Link>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-2">
                                <Link 
                                    href="/login" 
                                    className="text-sm font-semibold px-4 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition"
                                >
                                    Login
                                </Link>
                                <Link 
                                    href="/register" 
                                    className="text-sm font-semibold px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white shadow-lg shadow-indigo-500/25 transition-all"
                                >
                                    Register
                                </Link>
                            </div>
                        )}

                        {/* Mobile Toggle */}
                        <button 
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
                        >
                            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation Drawer */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 pt-2 pb-6 space-y-3">
                    <Link href="/" className="block py-2 text-slate-300 font-medium hover:text-white">Storefront</Link>
                    {auth.user?.role === 'customer' && (
                        <Link href="/my-orders" className="block py-2 text-slate-300 font-medium">My Orders</Link>
                    )}
                    {auth.user?.role === 'vendor' && (
                        <Link href="/vendor/dashboard" className="block py-2 text-indigo-400 font-medium">Vendor Hub</Link>
                    )}
                    {auth.user?.role === 'delivery' && (
                        <Link href="/delivery/dashboard" className="block py-2 text-emerald-400 font-medium">Rider Portal</Link>
                    )}
                    {auth.user?.role === 'admin' && (
                        <Link href="/admin/dashboard" className="block py-2 text-amber-400 font-medium">Admin Center</Link>
                    )}
                </div>
            )}
        </header>
    );
}

function Footer() {
    return (
        <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 py-12 px-4 sm:px-6 lg:px-8 mt-20">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="space-y-4">
                    <div className="flex items-center space-x-2 text-xl font-bold text-white">
                        <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center text-white">
                            <ShoppingBag className="w-5 h-5" />
                        </div>
                        <span>ShopEase</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                        Next-generation multi-role e-commerce platform offering smooth storefront browsing, vendor inventory tracking, delivery logistics, and administrative insights.
                    </p>
                </div>
                <div>
                    <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Quick Links</h4>
                    <ul className="space-y-2 text-xs">
                        <li><Link href="/" className="hover:text-indigo-400 transition">Storefront</Link></li>
                        <li><Link href="/cart" className="hover:text-indigo-400 transition">Shopping Cart</Link></li>
                        <li><Link href="/login" className="hover:text-indigo-400 transition">Customer Login</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Seller & Partner</h4>
                    <ul className="space-y-2 text-xs">
                        <li><Link href="/register" className="hover:text-indigo-400 transition">Become a Vendor</Link></li>
                        <li><Link href="/register" className="hover:text-indigo-400 transition">Delivery Partner Join</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Supported Payments</h4>
                    <p className="text-xs text-slate-400 mb-3">Secure, encrypted transactions guaranteed.</p>
                    <div className="flex space-x-2">
                        <span className="bg-slate-800 text-slate-200 text-xs px-2.5 py-1 rounded font-mono">bKash</span>
                        <span className="bg-slate-800 text-slate-200 text-xs px-2.5 py-1 rounded font-mono">Nagad</span>
                        <span className="bg-slate-800 text-slate-200 text-xs px-2.5 py-1 rounded font-mono">Stripe</span>
                        <span className="bg-slate-800 text-slate-200 text-xs px-2.5 py-1 rounded font-mono">COD</span>
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-slate-900 text-center text-xs text-slate-500">
                © {new Date().getFullYear()} ShopEase E-Commerce Inc. All rights reserved. Built with Laravel + React + MySQL.
            </div>
        </footer>
    );
}

export default function ShopLayout({ children }) {
    const { flash } = usePage().props;

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
            <Header />

            {/* Flash Messages */}
            {flash?.success && (
                <div className="max-w-7xl mx-auto w-full px-4 mt-4">
                    <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 p-4 rounded-xl text-sm flex items-center justify-between shadow-lg">
                        <span>✨ {flash.success}</span>
                    </div>
                </div>
            )}
            {flash?.error && (
                <div className="max-w-7xl mx-auto w-full px-4 mt-4">
                    <div className="bg-rose-500/10 border border-rose-500/30 text-rose-300 p-4 rounded-xl text-sm flex items-center justify-between shadow-lg">
                        <span>⚠️ {flash.error}</span>
                    </div>
                </div>
            )}

            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {children}
            </main>

            <Footer />
        </div>
    );
}
