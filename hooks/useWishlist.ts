
import { useState, useEffect, useCallback } from 'react';

const WISHLIST_STORAGE_KEY = 'swagat_wishlist';

export const useWishlist = () => {
    const [wishlist, setWishlist] = useState<number[]>(() => {
        try {
            const storedWishlist = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
            return storedWishlist ? JSON.parse(storedWishlist) : [];
        } catch (error) {
            console.error('Error reading wishlist from localStorage', error);
            return [];
        }
    });

    useEffect(() => {
        try {
            window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
        } catch (error) {
            console.error('Error writing wishlist to localStorage', error);
        }
    }, [wishlist]);

    const addToWishlist = useCallback((productId: number) => {
        setWishlist(prev => [...prev, productId]);
    }, []);

    const removeFromWishlist = useCallback((productId: number) => {
        setWishlist(prev => prev.filter(id => id !== productId));
    }, []);

    const isInWishlist = useCallback((productId: number) => {
        return wishlist.includes(productId);
    }, [wishlist]);

    const toggleWishlist = useCallback((productId: number) => {
        if (isInWishlist(productId)) {
            removeFromWishlist(productId);
        } else {
            addToWishlist(productId);
        }
    }, [isInWishlist, addToWishlist, removeFromWishlist]);

    return {
        wishlist,
        toggleWishlist,
        isInWishlist,
    };
};
