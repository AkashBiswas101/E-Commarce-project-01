import React, { useRef } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Package, Save, ArrowLeft, Image as ImageIcon } from 'lucide-react';

export default function ProductsEdit({ product, categories, vendors }) {
    const fileInput = useRef(null);
    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        name: product.name,
        vendor_id: product.vendor_id,
        category_id: product.category_id,
        description: product.description || '',
        short_description: product.short_description || '',
        price: product.price,
        discount_price: product.discount_price || '',
        stock_quantity: product.stock_quantity,
        sku: product.sku,
        status: product.status,
        is_featured: product.is_featured ? true : false,
        image_file: null
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.products.update', product.id));
    };

    return (
        <AdminLayout>
            <Head title={`Edit Product: ${product.name}`} />
            
            <div className="max-w-4xl mx-auto space-y-6">
                <div className="flex justify-between items-center bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-amber-500/20 text-amber-400 rounded-xl flex items-center justify-center">
                            <Package className="w-6 h-6" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-black text-white">Edit Product</h1>
                            <p className="text-slate-400 text-sm">Update product details.</p>
                        </div>
                    </div>
                    
                    <Link 
                        href={route('admin.products.index')}
                        className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2.5 rounded-xl font-bold flex items-center gap-2 transition"
                    >
                        <ArrowLeft className="w-4 h-4" /> Back
                    </Link>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
                    <form onSubmit={submit} className="space-y-6" encType="multipart/form-data">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Left Column */}
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-300 mb-2">Product Name</label>
                                    <input
                                        type="text"
                                        value={data.name}
                                        onChange={e => setData('name', e.target.value)}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-xl text-white px-4 py-3 focus:ring-2 focus:ring-amber-500"
                                        required
                                    />
                                    {errors.name && <p className="mt-2 text-sm text-rose-400">{errors.name}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-300 mb-2">Vendor</label>
                                    <select
                                        value={data.vendor_id}
                                        onChange={e => setData('vendor_id', e.target.value)}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-xl text-white px-4 py-3 focus:ring-2 focus:ring-amber-500"
                                        required
                                    >
                                        <option value="">Select Vendor</option>
                                        {vendors.map(v => (
                                            <option key={v.id} value={v.id}>{v.store_name}</option>
                                        ))}
                                    </select>
                                    {errors.vendor_id && <p className="mt-2 text-sm text-rose-400">{errors.vendor_id}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-300 mb-2">Category</label>
                                    <select
                                        value={data.category_id}
                                        onChange={e => setData('category_id', e.target.value)}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-xl text-white px-4 py-3 focus:ring-2 focus:ring-amber-500"
                                        required
                                    >
                                        <option value="">Select Category</option>
                                        {categories.map(c => (
                                            <option key={c.id} value={c.id}>{c.name}</option>
                                        ))}
                                    </select>
                                    {errors.category_id && <p className="mt-2 text-sm text-rose-400">{errors.category_id}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-300 mb-2">SKU</label>
                                    <input
                                        type="text"
                                        value={data.sku}
                                        onChange={e => setData('sku', e.target.value)}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-xl text-white px-4 py-3 focus:ring-2 focus:ring-amber-500 font-mono"
                                        required
                                    />
                                    {errors.sku && <p className="mt-2 text-sm text-rose-400">{errors.sku}</p>}
                                </div>
                            </div>

                            {/* Right Column */}
                            <div className="space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-semibold text-slate-300 mb-2">Price ($)</label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            value={data.price}
                                            onChange={e => setData('price', e.target.value)}
                                            className="w-full bg-slate-950 border border-slate-800 rounded-xl text-white px-4 py-3 focus:ring-2 focus:ring-amber-500"
                                            required
                                        />
                                        {errors.price && <p className="mt-2 text-sm text-rose-400">{errors.price}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-slate-300 mb-2">Discount Price</label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            value={data.discount_price}
                                            onChange={e => setData('discount_price', e.target.value)}
                                            className="w-full bg-slate-950 border border-slate-800 rounded-xl text-white px-4 py-3 focus:ring-2 focus:ring-amber-500"
                                        />
                                        {errors.discount_price && <p className="mt-2 text-sm text-rose-400">{errors.discount_price}</p>}
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-semibold text-slate-300 mb-2">Stock Quantity</label>
                                        <input
                                            type="number"
                                            value={data.stock_quantity}
                                            onChange={e => setData('stock_quantity', e.target.value)}
                                            className="w-full bg-slate-950 border border-slate-800 rounded-xl text-white px-4 py-3 focus:ring-2 focus:ring-amber-500"
                                            required
                                        />
                                        {errors.stock_quantity && <p className="mt-2 text-sm text-rose-400">{errors.stock_quantity}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-slate-300 mb-2">Status</label>
                                        <select
                                            value={data.status}
                                            onChange={e => setData('status', e.target.value)}
                                            className="w-full bg-slate-950 border border-slate-800 rounded-xl text-white px-4 py-3 focus:ring-2 focus:ring-amber-500"
                                            required
                                        >
                                            <option value="active">Active</option>
                                            <option value="draft">Draft</option>
                                            <option value="out_of_stock">Out of Stock</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-300 mb-2">Product Image</label>
                                    {product.images && product.images[0] && !data.image_file && (
                                        <div className="mb-4">
                                            <img src={product.images[0]} alt="Current" className="h-24 rounded-lg border border-slate-700 object-cover" />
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
                                            {data.image_file ? data.image_file.name : 'Select a new image to replace'}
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
                                
                                <div className="flex items-center gap-2 pt-2">
                                    <input
                                        type="checkbox"
                                        id="is_featured"
                                        checked={data.is_featured}
                                        onChange={e => setData('is_featured', e.target.checked)}
                                        className="rounded bg-slate-950 border-slate-800 text-amber-500 focus:ring-amber-500 h-5 w-5"
                                    />
                                    <label htmlFor="is_featured" className="text-slate-300 font-semibold text-sm">
                                        Feature this product on homepage
                                    </label>
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-300 mb-2">Short Description</label>
                            <input
                                type="text"
                                value={data.short_description}
                                onChange={e => setData('short_description', e.target.value)}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl text-white px-4 py-3 focus:ring-2 focus:ring-amber-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-300 mb-2">Full Description</label>
                            <textarea
                                value={data.description}
                                onChange={e => setData('description', e.target.value)}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl text-white px-4 py-3 focus:ring-2 focus:ring-amber-500 min-h-[150px]"
                                required
                            />
                            {errors.description && <p className="mt-2 text-sm text-rose-400">{errors.description}</p>}
                        </div>

                        <div className="flex justify-end pt-6 border-t border-slate-800">
                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-amber-600 hover:bg-amber-500 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 transition disabled:opacity-50"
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
