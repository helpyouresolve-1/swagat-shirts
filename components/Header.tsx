import React from 'react';
import { IconHeart, IconSearch, IconShoppingBag } from './Icons.tsx';

interface HeaderProps {
    wishlistCount: number;
    bagCount: number;
    onNavigate: (page: 'grid' | 'cart') => void;
}

const Header: React.FC<HeaderProps> = ({ wishlistCount, bagCount, onNavigate }) => {
    return (
        <header className="bg-white sticky top-0 z-30 border-b border-gray-200">
            {/* Top promotional bar */}
            <div className="bg-brand-beige text-gray-700 text-xs text-center py-2 font-normal tracking-wider">
                ENJOY FREE SHIPPING ON ALL ORDERS OVER $100
            </div>

            <div className="border-b border-gray-200">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Main header: Nav, Logo, Icons */}
                    <div className="relative flex items-center justify-between h-20">
                        {/* Desktop Main Navigation (Left) */}
                        <nav className="hidden lg:flex items-center space-x-8">
                            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('grid'); }} className="text-sm font-normal text-gray-900 pb-1 border-b-2 border-black">MEN</a>
                            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('grid'); }} className="text-sm font-normal text-gray-500 hover:text-gray-900">NEW ARRIVALS</a>
                            <a href="#" className="text-sm font-normal text-gray-500 hover:text-gray-900">WOMEN</a>
                        </nav>

                        {/* Centered Logo */}
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('grid'); }} className="text-2xl font-normal tracking-widest text-gray-900">
                                SWAGAT SHIRTS
                            </a>
                        </div>
                        
                        {/* Mobile Logo */}
                        <div className="lg:hidden">
                             <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('grid'); }} className="text-xl font-normal tracking-wider text-gray-900">
                                SWAGAT SHIRTS
                            </a>
                        </div>

                        {/* Icons (Right) */}
                        <div className="flex items-center space-x-4">
                            <button className="text-gray-500 hover:text-gray-700">
                                <span className="sr-only">Search</span>
                                <IconSearch className="h-5 w-5" />
                            </button>
                            <button className="relative text-gray-500 hover:text-gray-700">
                                <span className="sr-only">Wishlist</span>
                                <IconHeart className="h-5 w-5" />
                                {wishlistCount > 0 && (
                                    <span className="absolute -top-1 -right-1 text-xs bg-brand-sale text-white rounded-full w-4 h-4 flex items-center justify-center">
                                        {wishlistCount}
                                    </span>
                                )}
                            </button>
                            <button onClick={() => onNavigate('cart')} className="relative text-gray-500 hover:text-gray-700">
                                <span className="sr-only">Shopping Bag</span>
                                <IconShoppingBag className="h-5 w-5" />
                                {bagCount > 0 && (
                                    <span className="absolute -top-1 -right-1 text-xs bg-gray-800 text-white rounded-full w-4 h-4 flex items-center justify-center">
                                        {bagCount}
                                    </span>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;