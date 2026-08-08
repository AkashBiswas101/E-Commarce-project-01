import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import { ShieldCheck, Mail, Lock, LogIn, ArrowRight } from 'lucide-react';

export default function AdminLogin({ status }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: 'admin@shopease.com',
        password: 'password',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <div className="min-h-screen bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans selection:bg-amber-500 selection:text-white">
            <Head title="Admin Secure Login" />

            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="flex justify-center">
                    <div className="w-16 h-16 bg-gradient-to-tr from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center shadow-[0_0_40px_-10px_rgba(245,158,11,0.5)]">
                        <ShieldCheck className="w-8 h-8 text-white" />
                    </div>
                </div>
                <h2 className="mt-6 text-center text-3xl font-black tracking-tight text-white">
                    Admin Access
                </h2>
                <p className="mt-2 text-center text-sm text-slate-400">
                    Restricted Area. Authorized personnel only.
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative">
                {/* Decorative background glow */}
                <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-orange-600 rounded-[2rem] blur opacity-20"></div>
                
                <div className="relative bg-slate-900 border border-slate-800 py-10 px-4 shadow-2xl sm:rounded-[2rem] sm:px-10">
                    {status && <div className="mb-4 font-medium text-sm text-emerald-400 text-center">{status}</div>}

                    <form className="space-y-6" onSubmit={submit}>
                        <div>
                            <label className="block text-sm font-semibold text-slate-300">
                                Email Address
                            </label>
                            <div className="mt-2 relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-slate-500" />
                                </div>
                                <input
                                    type="email"
                                    value={data.email}
                                    onChange={e => setData('email', e.target.value)}
                                    className="block w-full pl-10 bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 sm:text-sm transition-all py-3"
                                    placeholder="admin@shopease.com"
                                    required
                                    autoFocus
                                />
                            </div>
                            {errors.email && (
                                <p className="mt-2 text-sm text-rose-400 font-medium flex items-center gap-1">
                                    <span>⚠️</span> {errors.email}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-300">
                                Security Password
                            </label>
                            <div className="mt-2 relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-slate-500" />
                                </div>
                                <input
                                    type="password"
                                    value={data.password}
                                    onChange={e => setData('password', e.target.value)}
                                    className="block w-full pl-10 bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 sm:text-sm transition-all py-3"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                            {errors.password && (
                                <p className="mt-2 text-sm text-rose-400 font-medium">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <input
                                    id="remember-me"
                                    type="checkbox"
                                    checked={data.remember}
                                    onChange={e => setData('remember', e.target.checked)}
                                    className="h-4 w-4 text-amber-500 focus:ring-amber-500 border-slate-700 bg-slate-950 rounded"
                                />
                                <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-400">
                                    Remember me
                                </label>
                            </div>

                            <div className="text-sm">
                                <Link href="/" className="font-semibold text-indigo-400 hover:text-indigo-300 transition">
                                    Back to Store
                                </Link>
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 focus:ring-offset-slate-900 transition-all disabled:opacity-50"
                            >
                                <LogIn className="w-5 h-5" />
                                Authenticate
                            </button>
                        </div>
                    </form>
                </div>
            </div>
            
            {/* Minimal footer */}
            <div className="mt-12 text-center text-xs text-slate-600 font-mono">
                ShopEase Admin Portal v1.0.0 &copy; 2026
            </div>
        </div>
    );
}
