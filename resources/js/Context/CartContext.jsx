import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
    const [cart, setCart] = useState(() => {
        try {
            const localData = localStorage.getItem('shopease_cart');
            if (localData) {
                const parsed = JSON.parse(localData);
                return Array.isArray(parsed) ? parsed : [];
            }
            return [];
        } catch (e) {
            return [];
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem('shopease_cart', JSON.stringify(cart));
        } catch (e) {
            console.error('Failed to save cart to localStorage', e);
        }
    }, [cart]);

    const addToCart = (product, quantity = 1) => {
        setCart(prev => {
            const existingIndex = prev.findIndex(item => item.product_id === product.id);
            const price = (product.discount_price && product.discount_price > 0) ? Number(product.discount_price) : Number(product.price);
            const image = Array.isArray(product.images) ? product.images[0] : product.images;

            if (existingIndex > -1) {
                const updated = [...prev];
                updated[existingIndex].quantity += quantity;
                return updated;
            } else {
                return [...prev, {
                    product_id: product.id,
                    name: product.name,
                    price: price,
                    image: image,
                    quantity: quantity,
                    stock_quantity: product.stock_quantity,
                    vendor_name: product.vendor ? product.vendor.store_name : 'ShopEase Seller',
                }];
            }
        });
    };

    const updateQuantity = (productId, newQuantity) => {
        if (newQuantity <= 0) {
            removeFromCart(productId);
            return;
        }
        setCart(prev => prev.map(item => item.product_id === productId ? { ...item, quantity: newQuantity } : item));
    };

    const removeFromCart = (productId) => {
        setCart(prev => prev.filter(item => item.product_id !== productId));
    };

    const clearCart = () => {
        setCart([]);
    };

    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartSubtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

    return (
        <CartContext.Provider value={{
            cart,
            addToCart,
            updateQuantity,
            removeFromCart,
            clearCart,
            cartCount,
            cartSubtotal
        }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    return useContext(CartContext);
}
