import React from 'react';
import { Product } from '../types.ts';
import { IconHeart } from './Icons.tsx';

interface ProductCardProps {
    product: Product;
    isWishlisted: boolean;
    onToggleWishlist: () => void;
    onProductSelect: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, isWishlisted, onToggleWishlist, onProductSelect }) => {

    const handleWishlistClick = (e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent triggering onProductSelect
        onToggleWishlist();
    };

    return (
        <div 
            className="group relative flex flex-col cursor-pointer"
            onClick={onProductSelect}
        >
            <div 
                className="aspect-[4/5] w-full bg-gray-200 rounded-md overflow-hidden relative"
            >
                <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover object-center"
                />
                
                {product.isNew && (
                    <span className="absolute top-2 left-2 bg-white text-gray-800 text-xs font-semibold px-2 py-1 rounded-full z-10">New Arrival</span>
                )}
                 <button
                    onClick={handleWishlistClick}
                    className="absolute top-2 right-2 p-1.5 bg-white/70 backdrop-blur-sm rounded-full text-gray-600 hover:text-red-500 hover:bg-white transition-all duration-200 z-10 opacity-0 group-hover:opacity-100"
                    aria-label="Add to wishlist"
                >
                    <IconHeart className={`w-5 h-5 ${isWishlisted ? 'text-red-500 fill-current' : ''}`} />
                </button>
            </div>

            <div className="mt-4 flex flex-col flex-grow">
                <div className="flex justify-between items-start">
                    <h3 className="text-sm font-normal text-gray-700 pr-2">
                       {product.name}
                    </h3>
                    <p className="text-sm font-normal text-gray-900">${product.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center space-x-1 mt-1">
                    {product.colors.map(color => (
                        <span key={color.name} className="block h-4 w-4 rounded-full border border-gray-300" style={{ backgroundColor: color.hex }} title={color.name}></span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProductCard;