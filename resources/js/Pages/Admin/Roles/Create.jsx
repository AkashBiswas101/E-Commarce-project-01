import React from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Shield, Save, ArrowLeft } from 'lucide-react';

export default function RolesCreate() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.roles.store'));
    };

    return (
        <AdminLayout>
            <Head title="Create Role" />
            
            <div className="max-w-3xl mx-auto space-y-6">
                <div className="flex justify-between items-center bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-indigo-500/20 text-indigo-400 rounded-xl flex items-center justify-center">
                            <Shield className="w-6 h-6" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-black text-white">Create New Role</h1>
                            <p className="text-slate-400 text-sm">Define a custom system role.</p>
                        </div>
                    </div>
                    
                    <Link 
                        href={route('admin.roles.index')}
                        className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2.5 rounded-xl font-bold flex items-center gap-2 transition"
                    >
                        <ArrowLeft className="w-4 h-4" /> Back to Roles
                    </Link>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
                    <form onSubmit={submit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-semibold text-slate-300 mb-2">
                                Role Name
                            </label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={e => setData('name', e.target.value)}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl text-white px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                placeholder="e.g. Moderator"
                                required
                            />
                            {errors.name && (
                                <p className="mt-2 text-sm text-rose-400 font-medium">
                                    {errors.name}
                                </p>
                            )}
                            <p className="mt-2 text-xs text-slate-500">
                                This name will be used internally and displayed to users. Lowercase single words are recommended.
                            </p>
                        </div>

                        <div className="flex justify-end pt-4 border-t border-slate-800">
                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition disabled:opacity-50"
                            >
                                <Save className="w-5 h-5" />
                                {processing ? 'Creating...' : 'Save Role'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
