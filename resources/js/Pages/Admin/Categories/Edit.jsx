import React, { useRef } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Tag, Save, ArrowLeft, Image as ImageIcon } from 'lucide-react';

export default function CategoriesEdit({ category }) {
    const fileInput = useRef(null);
    // Inertia requires _method: 'PUT' for file uploads on update routes
    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        name: category.name,
        icon: category.icon || '',
        description: category.description || '',
        image_file: null
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.categories.update', category.id));
    };

    return (
        <AdminLayout>
            <Head title={`Edit Category: ${category.name}`} />
            
            <div className="max-w-3xl mx-auto space-y-6">
                <div className="flex justify-between items-center bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-pink-500/20 text-pink-400 rounded-xl flex items-center justify-center">
                            <Tag className="w-6 h-6" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-black text-white">Edit Category</h1>
                            <p className="text-slate-400 text-sm">Update category details.</p>
                        </div>
                    </div>
                    
                    <Link 
                        href={route('admin.categories.index')}
                        className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2.5 rounded-xl font-bold flex items-center gap-2 transition"
                    >
                        <ArrowLeft className="w-4 h-4" /> Back
                    </Link>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
                    <form onSubmit={submit} className="space-y-6" encType="multipart/form-data">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-slate-300 mb-2">Category Name</label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={e => setData('name', e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl text-white px-4 py-3 focus:ring-2 focus:ring-pink-500"
                                    required
                                />
                                {errors.name && <p className="mt-2 text-sm text-rose-400">{errors.name}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-300 mb-2">Lucide Icon Name</label>
                                <input
                                    type="text"
                                    value={data.icon}
                                    onChange={e => setData('icon', e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl text-white px-4 py-3 focus:ring-2 focus:ring-pink-500"
                                />
                                {errors.icon && <p className="mt-2 text-sm text-rose-400">{errors.icon}</p>}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-300 mb-2">Description</label>
                            <textarea
                                value={data.description}
                                onChange={e => setData('description', e.target.value)}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl text-white px-4 py-3 focus:ring-2 focus:ring-pink-500 min-h-[100px]"
                            />
                            {errors.description && <p className="mt-2 text-sm text-rose-400">{errors.description}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-300 mb-2">Cover Image</label>
                            {category.image && !data.image_file && (
                                <div className="mb-4">
                                    <img src={category.image} alt="Current" className="h-32 rounded-xl border border-slate-700" />
                                </div>
                            )}
                            <div className="flex items-center gap-4">
                                <button
                                    type="button"
                                    onClick={() => fileInput.current.click()}
                                    className="bg-slate-800 border border-slate-700 text-slate-300 px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-slate-700 transition"
                                >
                                    <ImageIcon className="w-5 h-5" /> Change Image
                                </button>
                                <span className="text-slate-400 text-sm">
                                    {data.image_file ? data.image_file.name : 'Select a new image to replace current'}
                                </span>
                            </div>
                            <input
                                type="file"
                                ref={fileInput}
                                onChange={e => setData('image_file', e.target.files[0])}
                                className="hidden"
                                accept="image/*"
                            />
                            {errors.image_file && <p className="mt-2 text-sm text-rose-400">{errors.image_file}</p>}
                        </div>

                        <div className="flex justify-end pt-4 border-t border-slate-800">
                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-pink-600 hover:bg-pink-500 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition disabled:opacity-50"
                            >
                                <Save className="w-5 h-5" /> Save Changes
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
