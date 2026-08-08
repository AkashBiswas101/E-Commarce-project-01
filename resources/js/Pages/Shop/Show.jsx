import React, { useState } from 'react';
import ShopLayout from '@/Layouts/ShopLayout';
import { useCart } from '@/Context/CartContext';
import { Link } from '@inertiajs/react';
import { 
    ShoppingBag, Star, ShieldCheck, Truck, RefreshCw, 
    Check, ArrowLeft, Store, Tag 
} from 'lucide-react';

export default function Show({ product, relatedProducts }) {
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);
    const [added, setAdded] = useState(false);

    const images = Array.isArray(product.images) && product.images.length > 0
        ? product.images
        : ['https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800'];

    const [selectedImage, setSelectedImage] = useState(images[0]);

    const handleAddToCart = () => {
        addToCart(product, quantity);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    const hasDiscount = product.discount_price && product.discount_price > 0;

    return (
        <ShopLayout>
            <div className="mb-6">
                <Link href="/" className="inline-flex items-center text-xs font-semibold text-slate-400 hover:text-white transition">
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Storefront
                </Link>
            </div>

            {/* Product Master Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-slate-900/60 border border-slate-800 rounded-3xl p-6 sm:p-10 mb-16 shadow-xl">
                {/* Image Gallery */}
                <div className="space-y-4">
                    <div className="aspect-square bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 flex items-center justify-center">
                        <img 
                            src={selectedImage} 
                            alt={product.name}
                            className="w-full h-full object-cover" 
                        />
                    </div>
                    {images.length > 1 && (
                        <div className="flex space-x-3 overflow-x-auto pb-2">
                            {images.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setSelectedImage(img)}
                                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition ${
                                        selectedImage === img ? 'border-indigo-500 scale-105' : 'border-slate-800 opacity-60 hover:opacity-100'
                                    }`}
                                >
                                    <img src={img} alt="" className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Info Column */}
                <div className="flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                        {product.vendor && (
                            <div className="inline-flex items-center space-x-2 bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-xs px-3 py-1 rounded-lg">
                                <Store className="w-3.5 h-3.5" />
                                <span>Seller: {product.vendor.store_name}</span>
                            </div>
                        )}

                        <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">
                            {product.name}
                        </h1>

                        {/* Price Display */}
                        <div className="flex items-baseline space-x-3">
                            {hasDiscount ? (
                                <>
                                    <span className="text-3xl font-black text-white">${product.discount_price}</span>
                                    <span className="text-lg text-slate-500 line-through">${product.price}</span>
                                    <span className="bg-rose-500/20 text-rose-300 text-xs font-bold px-2.5 py-0.5 rounded-full border border-rose-500/30">
                                        SAVE ${(product.price - product.discount_price).toFixed(2)}
                                    </span>
                                </>
                            ) : (
                                <span className="text-3xl font-black text-white">${product.price}</span>
                            )}
                        </div>

                        <p className="text-slate-300 text-sm leading-relaxed border-t border-b border-slate-800 py-4">
                            {product.description || product.short_description}
                        </p>

                        {/* Stock & SKU status */}
                        <div className="flex items-center space-x-6 text-xs text-slate-400">
                            <div>
                                Status: {' '}
                                {product.stock_quantity > 0 ? (
                                    <span className="text-emerald-400 font-bold">In Stock ({product.stock_quantity} available)</span>
                                ) : (
                                    <span className="text-rose-400 font-bold">Out of Stock</span>
                                )}
                            </div>
                            <div>SKU: <span className="font-mono text-slate-300">{product.sku}</span></div>
                        </div>
                    </div>

                    {/* Quantity & Action */}
                    <div className="space-y-4 pt-4 border-t border-slate-800">
                        <div className="flex items-center space-x-4">
                            <label className="text-xs font-bold text-slate-300 uppercase">Quantity:</label>
                            <div className="flex items-center bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                                <button 
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="px-3 py-1.5 text-slate-300 hover:bg-slate-800"
                                >
                                    -
                                </button>
                                <span className="px-4 py-1 text-sm font-bold text-white">{quantity}</span>
                                <button 
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="px-3 py-1.5 text-slate-300 hover:bg-slate-800"
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <button
                                onClick={handleAddToCart}
                                disabled={product.stock_quantity <= 0}
                                className={`flex-1 py-4 rounded-2xl font-bold transition flex items-center justify-center space-x-2 shadow-xl ${
                                    added 
                                        ? 'bg-emerald-600 text-white' 
                                        : product.stock_quantity <= 0
                                            ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                                            : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-indigo-600/30'
                                }`}
                            >
                                {added ? (
                                    <>
                                        <Check className="w-5 h-5" />
                                        <span>Added to Cart!</span>
                                    </>
                                ) : (
                                    <>
                                        <ShoppingBag className="w-5 h-5" />
                                        <span>Add to Cart (${((hasDiscount ? product.discount_price : product.price) * quantity).toFixed(2)})</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Highlights */}
                    <div className="grid grid-cols-3 gap-3 text-center pt-2">
                        <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 text-[11px] text-slate-400">
                            <ShieldCheck className="w-5 h-5 mx-auto text-indigo-400 mb-1" />
                            100% Genuine
                        </div>
                        <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 text-[11px] text-slate-400">
                            <Truck className="w-5 h-5 mx-auto text-emerald-400 mb-1" />
                            Fast Delivery
                        </div>
                        <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 text-[11px] text-slate-400">
                            <RefreshCw className="w-5 h-5 mx-auto text-purple-400 mb-1" />
                            7-Day Replacement
                        </div>
                    </div>
                </div>
            </div>

            {/* Reviews Section */}
            {product.reviews && product.reviews.length > 0 && (
                <div className="mb-16">
                    <h3 className="text-xl font-bold text-white mb-6">Customer Reviews</h3>
                    <div className="space-y-4">
                        {product.reviews.map((rev) => (
                            <div key={rev.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2">
                                <div className="flex items-center justify-between">
                                    <div className="text-sm font-semibold text-white">{rev.user?.name || 'Customer'}</div>
                                    <div className="flex items-center text-amber-400">
                                        {[...Array(rev.rating)].map((_, i) => (
                                            <Star key={i} className="w-4 h-4 fill-amber-400" />
                                        ))}
                                    </div>
                                </div>
                                <p className="text-xs text-slate-300">{rev.comment}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </ShopLayout>
    );
}
