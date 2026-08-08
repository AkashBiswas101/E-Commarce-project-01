import React from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Tag, Plus, Edit2, Trash2 } from 'lucide-react';
import { createLucideIcon } from '@/lib/utils';

export default function CategoriesIndex({ categories }) {
    const { delete: destroy } = useForm();

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this category?')) {
            destroy(route('admin.categories.destroy', id));
        }
    };

    return (
        <AdminLayout>
            <Head title="Categories Management" />
            
            <div className="max-w-7xl mx-auto space-y-6">
                <div className="flex justify-between items-center bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-pink-500/20 text-pink-400 rounded-xl flex items-center justify-center">
                            <Tag className="w-6 h-6" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-black text-white">Categories</h1>
                            <p className="text-slate-400 text-sm">Manage product categories.</p>
                        </div>
                    </div>
                    
                    <Link 
                        href={route('admin.categories.create')}
                        className="bg-pink-600 hover:bg-pink-500 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 transition"
                    >
                        <Plus className="w-5 h-5" /> New Category
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categories.map((category) => (
                        <div key={category.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden group">
                            {/* Actions */}
                            <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition">
                                <Link 
                                    href={route('admin.categories.edit', category.id)}
                                    className="bg-slate-800 p-2 rounded-lg text-emerald-400 hover:bg-slate-700 transition"
                                >
                                    <Edit2 className="w-4 h-4" />
                                </Link>
                                <button 
                                    onClick={() => handleDelete(category.id)}
                                    className="bg-slate-800 p-2 rounded-lg text-rose-400 hover:bg-slate-700 transition"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                            
                            <div className="flex flex-col items-center text-center space-y-4">
                                {category.image ? (
                                    <img src={category.image} alt={category.name} className="w-24 h-24 object-cover rounded-2xl shadow-lg border border-slate-700" />
                                ) : (
                                    <div className="w-24 h-24 bg-slate-800 rounded-2xl flex items-center justify-center border border-slate-700">
                                        {createLucideIcon(category.icon || 'Folder', 'w-10 h-10 text-slate-500')}
                                    </div>
                                )}
                                <div>
                                    <h3 className="text-lg font-black text-white">{category.name}</h3>
                                    <p className="text-xs text-slate-500 font-mono mt-1">/{category.slug}</p>
                                </div>
                                <div className="bg-slate-800/50 px-4 py-2 rounded-xl border border-slate-800">
                                    <span className="text-xs font-bold text-slate-300">
                                        <span className="text-pink-400">{category.products_count}</span> Products
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </AdminLayout>
    );
}
