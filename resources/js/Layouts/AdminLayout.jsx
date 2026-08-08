import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { 
    LayoutDashboard, Users, Shield, Tag, Package, Store, 
    ShoppingCart, LogOut, Menu, X, ShoppingBag
} from 'lucide-react';

export default function AdminLayout({ children }) {
    const { auth, flash } = usePage().props;
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const navItems = [
        { name: 'Dashboard', icon: LayoutDashboard, href: '/admin/dashboard', active: route().current('admin.dashboard') },
        { name: 'Roles', icon: Shield, href: '/admin/roles', active: route().current('admin.roles.*') },
        { name: 'Users', icon: Users, href: '/admin/users', active: route().current('admin.users') },
        { name: 'Categories', icon: Tag, href: '/admin/categories', active: route().current('admin.categories.*') },
        { name: 'Vendors', icon: Store, href: '/admin/vendors', active: route().current('admin.vendors.*') },
        { name: 'Products', icon: Package, href: '/admin/products', active: route().current('admin.products.*') },
        { name: 'Orders', icon: ShoppingCart, href: '/admin/orders', active: route().current('admin.orders') },
    ];

    return (
        <div className="min-h-screen bg-slate-950 flex font-sans selection:bg-indigo-500 selection:text-white">
            {/* Mobile Sidebar Overlay */}
            {sidebarOpen && (
                <div 
                    className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-slate-900 border-r border-slate-800 flex flex-col transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:relative'}`}>
                {/* Brand */}
                <div className="h-20 flex items-center justify-between px-6 border-b border-slate-800">
                    <Link href="/admin/dashboard" className="flex items-center space-x-3 text-2xl font-black text-white hover:opacity-90 transition">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/30">
                            <ShoppingBag className="w-6 h-6 text-white" />
                        </div>
                        <span className="bg-gradient-to-r from-white via-slate-100 to-amber-200 bg-clip-text text-transparent">
                            AdminHub
                        </span>
                    </Link>
                    <button className="lg:hidden text-slate-400 hover:text-white" onClick={() => setSidebarOpen(false)}>
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Nav Links */}
                <nav className="flex-1 overflow-y-auto p-4 space-y-2">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <Link 
                                key={item.name} 
                                href={item.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition font-semibold ${
                                    item.active 
                                    ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' 
                                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                                }`}
                            >
                                <Icon className="w-5 h-5" />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                {/* Bottom User Area */}
                <div className="p-4 border-t border-slate-800">
                    <div className="flex items-center gap-3 mb-4 px-2">
                        <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-black text-slate-300">
                            {auth.user?.name?.charAt(0)}
                        </div>
                        <div className="flex-1 overflow-hidden">
                            <div className="text-sm font-bold text-white truncate">{auth.user?.name}</div>
                            <div className="text-xs text-slate-500 truncate">{auth.user?.email}</div>
                        </div>
                    </div>
                    <Link 
                        href="/logout" 
                        method="post" 
                        as="button"
                        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 font-bold transition"
                    >
                        <LogOut className="w-4 h-4" /> Sign Out
                    </Link>
                    
                    <div className="mt-4 pt-4 border-t border-slate-800/50">
                         <Link 
                            href="/" 
                            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white font-bold transition"
                        >
                            Return to Storefront
                        </Link>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
                {/* Mobile Header */}
                <header className="lg:hidden h-20 bg-slate-900 border-b border-slate-800 flex items-center px-4 justify-between">
                    <div className="flex items-center gap-3 text-white font-black text-xl">
                         <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center">
                            <ShoppingBag className="w-5 h-5 text-white" />
                        </div>
                        AdminHub
                    </div>
                    <button className="p-2 bg-slate-800 rounded-xl text-slate-300" onClick={() => setSidebarOpen(true)}>
                        <Menu className="w-6 h-6" />
                    </button>
                </header>

                <main className="flex-1 overflow-y-auto bg-slate-950 p-4 sm:p-6 lg:p-8">
                    {/* Flash Messages */}
                    {flash?.success && (
                        <div className="mb-6 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 p-4 rounded-xl text-sm flex items-center justify-between shadow-lg">
                            <span>✨ {flash.success}</span>
                        </div>
                    )}
                    {flash?.error && (
                        <div className="mb-6 bg-rose-500/10 border border-rose-500/30 text-rose-300 p-4 rounded-xl text-sm flex items-center justify-between shadow-lg">
                            <span>⚠️ {flash.error}</span>
                        </div>
                    )}

                    {children}
                </main>
            </div>
        </div>
    );
}
