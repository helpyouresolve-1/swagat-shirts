import React, { useState } from 'react';
import { Product } from '../types';
import { IconHeart } from './Icons';
import SizeChartModal from './SizeChartModal';

interface ProductCardProps {
    product: Product;
    isWishlisted: boolean;
    onToggleWishlist: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, isWishlisted, onToggleWishlist }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [isSizeChartOpen, setSizeChartOpen] = useState(false);

    const handleWishlistClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        onToggleWishlist();
    };

    return (
        <div className="group relative flex flex-col">
             <div 
                className="aspect-[4/5] w-full bg-gray-200 rounded-md overflow-hidden relative"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                <img
                    src={product.images[0]}
                    alt={product.name}
                    className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-300 ${isHovered && product.images.length > 1 ? 'opacity-0' : 'opacity-100'}`}
                />
                {product.images.length > 1 && (
                    <img
                        src={product.images[1]}
                        alt={`${product.name} view 2`}
                        className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
                    />
                )}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-colors duration-300"></div>

                <button
                    onClick={handleWishlistClick}
                    className="absolute top-2 right-2 p-1.5 bg-white/70 backdrop-blur-sm rounded-full text-gray-600 hover:text-red-500 hover:bg-white transition-all duration-200"
                    aria-label="Add to wishlist"
                >
                    <IconHeart className={`w-5 h-5 ${isWishlisted ? 'text-red-500 fill-current' : ''}`} />
                </button>

                {product.isNew && (
                    <span className="absolute top-2 left-2 bg-white text-gray-800 text-xs font-semibold px-2 py-1 rounded-full">New Arrival</span>
                )}
            </div>

            <div className="mt-4 flex flex-col flex-grow">
                <div className="flex justify-between items-start">
                    <h3 className="text-sm font-normal text-gray-700 pr-2">
                        <a href="#">
                            <span aria-hidden="true" className="absolute inset-0"></span>
                            {product.name}
                        </a>
                    </h3>
                    <p className="text-sm font-normal text-gray-900">${product.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center mt-2 space-x-1">
                    {product.colors.map(color => (
                        <span key={color.name} className="block h-4 w-4 rounded-full border border-gray-300" style={{ backgroundColor: color.hex }} title={color.name}></span>
                    ))}
                </div>
                <div className="mt-auto pt-4">
                     <button 
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setSizeChartOpen(true);
                        }}
                        className="text-xs text-gray-500 hover:text-gray-800 underline transition-colors"
                    >
                        Size Chart
                    </button>
                </div>
            </div>
             {isSizeChartOpen && <SizeChartModal onClose={() => setSizeChartOpen(false)} />}
        </div>
    );
};

export default ProductCard;