import React, { useState } from 'react';
import ShopLayout from '@/Layouts/ShopLayout';
import { useCart } from '@/Context/CartContext';
import { router, Link } from '@inertiajs/react';
import { 
    Search, Filter, ShoppingBag, Star, Zap, ChevronRight, 
    ArrowRight, Check, Tag, Cpu, Shirt, Home, Sparkles 
} from 'lucide-react';

export default function Index({ products, categories, featuredProducts, filters }) {
    const { addToCart } = useCart();
    const [searchTerm, setSearchTerm] = useState(filters.search || '');
    const [selectedCategory, setSelectedCategory] = useState(filters.category || '');
    const [addedIds, setAddedIds] = useState({});

    const handleSearch = (e) => {
        e.preventDefault();
        router.get('/', { search: searchTerm, category: selectedCategory }, { preserveState: true });
    };

    const handleCategorySelect = (slug) => {
        const newCat = selectedCategory === slug ? '' : slug;
        setSelectedCategory(newCat);
        router.get('/', { search: searchTerm, category: newCat }, { preserveState: true });
    };

    const handleAddToCart = (product) => {
        addToCart(product);
        setAddedIds(prev => ({ ...prev, [product.id]: true }));
        setTimeout(() => {
            setAddedIds(prev => ({ ...prev, [product.id]: false }));
        }, 1500);
    };

    return (
        <ShopLayout>
            {/* Hero Section Banner */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900 border border-slate-800 p-8 sm:p-12 mb-12 shadow-2xl">
                <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
                <div className="relative z-10 max-w-2xl">
                    <div className="inline-flex items-center space-x-2 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-semibold px-3 py-1 rounded-full mb-4">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Discover Next-Gen E-Commerce Experience</span>
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-tight mb-4">
                        Shop Smart. Move Fast. <br />
                        <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">
                            Everything You Need.
                        </span>
                    </h1>
                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8">
                        Explore thousands of top-tier products from verified vendors. Real-time delivery logistics, instant order tracking, and seamless payments.
                    </p>

                    {/* Integrated Search Bar */}
                    <form onSubmit={handleSearch} className="flex items-center gap-2 bg-slate-900/90 border border-slate-700/80 p-2 rounded-2xl shadow-xl backdrop-blur-md max-w-xl">
                        <div className="flex-1 flex items-center pl-3">
                            <Search className="w-5 h-5 text-slate-400 mr-2" />
                            <input 
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Search products, brands, gadgets..."
                                className="w-full bg-transparent border-none text-white text-sm focus:outline-none placeholder-slate-500"
                            />
                        </div>
                        <button 
                            type="submit"
                            className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm px-6 py-3 rounded-xl shadow-lg shadow-indigo-600/30 transition flex items-center gap-2"
                        >
                            <span>Search</span>
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </form>
                </div>
            </div>

            {/* Categories Navigation Bar */}
            <div className="mb-12">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Filter className="w-5 h-5 text-indigo-400" />
                        <span>Categories</span>
                    </h2>
                    {selectedCategory && (
                        <button 
                            onClick={() => handleCategorySelect('')} 
                            className="text-xs text-indigo-400 hover:underline"
                        >
                            Reset Filter
                        </button>
                    )}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {categories.map((cat) => {
                        const isSelected = selectedCategory === cat.slug;
                        return (
                            <button
                                key={cat.id}
                                onClick={() => handleCategorySelect(cat.slug)}
                                className={`flex items-center p-4 rounded-2xl border transition-all text-left group ${
                                    isSelected 
                                        ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-lg shadow-indigo-500/10' 
                                        : 'bg-slate-900/60 border-slate-800/80 text-slate-300 hover:border-slate-700 hover:bg-slate-900'
                                }`}
                            >
                                <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform mr-4 overflow-hidden">
                                    {cat.image ? (
                                        <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <Tag className="w-6 h-6" />
                                    )}
                                </div>
                                <div>
                                    <div className="font-semibold text-sm text-white">{cat.name}</div>
                                    <div className="text-xs text-slate-400">{cat.products_count} items</div>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Main Product Catalog Grid */}
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-black text-white tracking-tight">
                        {selectedCategory ? `Category Results` : `Featured Catalog`}
                    </h2>
                    <span className="text-xs text-slate-400 font-mono">
                        Showing {products.data.length} products
                    </span>
                </div>

                {products.data.length === 0 ? (
                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-12 text-center text-slate-400">
                        <ShoppingBag className="w-12 h-12 mx-auto text-slate-600 mb-3" />
                        <h3 className="text-lg font-bold text-white mb-1">No products found</h3>
                        <p className="text-xs text-slate-500">Try adjusting your search terms or clearing category filters.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {products.data.map((product) => {
                            const mainImg = Array.isArray(product.images) && product.images.length > 0 
                                ? product.images[0] 
                                : 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800';

                            const isAdded = addedIds[product.id];
                            const hasDiscount = product.discount_price && product.discount_price > 0;

                            return (
                                <div 
                                    key={product.id}
                                    className="group bg-slate-900/80 rounded-2xl border border-slate-800/80 overflow-hidden hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 flex flex-col"
                                >
                                    {/* Image & Badges */}
                                    <div className="relative aspect-square bg-slate-950 overflow-hidden">
                                        <img 
                                            src={mainImg} 
                                            alt={product.name}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                                        />
                                        {hasDiscount && (
                                            <span className="absolute top-3 left-3 bg-rose-500 text-white text-[10px] font-black tracking-wider uppercase px-2.5 py-1 rounded-full shadow">
                                                SALE
                                            </span>
                                        )}
                                        {product.vendor && (
                                            <span className="absolute bottom-3 left-3 bg-slate-900/90 backdrop-blur-md text-slate-300 text-[10px] font-medium px-2 py-0.5 rounded-md border border-slate-700">
                                                {product.vendor.store_name}
                                            </span>
                                        )}
                                    </div>

                                    {/* Product Meta */}
                                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                                        <div>
                                            <Link 
                                                href={`/product/${product.slug}`}
                                                className="font-bold text-slate-100 group-hover:text-indigo-400 transition-colors line-clamp-2 text-sm leading-snug"
                                            >
                                                {product.name}
                                            </Link>
                                            <p className="text-xs text-slate-400 line-clamp-2 mt-1">
                                                {product.short_description || product.description}
                                            </p>
                                        </div>

                                        <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                                            <div>
                                                {hasDiscount ? (
                                                    <div className="flex items-baseline space-x-2">
                                                        <span className="text-lg font-black text-white">${product.discount_price}</span>
                                                        <span className="text-xs text-slate-500 line-through">${product.price}</span>
                                                    </div>
                                                ) : (
                                                    <span className="text-lg font-black text-white">${product.price}</span>
                                                )}
                                            </div>

                                            <button
                                                onClick={() => handleAddToCart(product)}
                                                disabled={product.stock_quantity <= 0}
                                                className={`p-2.5 rounded-xl font-medium transition flex items-center justify-center ${
                                                    isAdded 
                                                        ? 'bg-emerald-500 text-white' 
                                                        : product.stock_quantity <= 0 
                                                            ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                                                            : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/20'
                                                }`}
                                                title={product.stock_quantity <= 0 ? 'Out of Stock' : 'Add to Cart'}
                                            >
                                                {isAdded ? <Check className="w-5 h-5" /> : <ShoppingBag className="w-5 h-5" />}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </ShopLayout>
    );
}
