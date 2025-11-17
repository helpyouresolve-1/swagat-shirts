import React, { useState, useEffect } from 'react';
import { Product, Color } from '../types.ts';
import { IconHeart, IconChevronRight } from './Icons.tsx';
import SizeChartModal from './SizeChartModal.tsx';

interface ProductDetailPageProps {
    product: Product;
    onAddToBag: (product: Product, size: string, color: string) => void;
    isInWishlist: (productId: number) => boolean;
    onToggleWishlist: (productId: number) => void;
    onBackToGrid: () => void;
}

const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
    product,
    onAddToBag,
    isInWishlist,
    onToggleWishlist,
    onBackToGrid
}) => {
    const [activeImage, setActiveImage] = useState(product.images[0]);
    const [selectedColor, setSelectedColor] = useState<Color>(product.colors[0]);
    const [selectedSize, setSelectedSize] = useState<string | null>(null);
    const [addedToBag, setAddedToBag] = useState(false);
    const [isSizeChartOpen, setIsSizeChartOpen] = useState(false);

    useEffect(() => {
        // Reset state if product changes
        setActiveImage(product.images[0]);
        setSelectedColor(product.colors[0]);
        setSelectedSize(null);
        setAddedToBag(false);
    }, [product]);

    const handleAddToBagClick = () => {
        if (selectedSize && selectedColor) {
            onAddToBag(product, selectedSize, selectedColor.name);
            setAddedToBag(true);
            setTimeout(() => {
                setAddedToBag(false);
            }, 2000);
        }
    };

    return (
        <>
            <div>
                {/* Breadcrumbs */}
                <nav className="text-sm mb-8 flex items-center text-gray-500">
                    <button onClick={onBackToGrid} className="hover:text-gray-700">Men's Shirts</button>
                    <IconChevronRight className="h-4 w-4 mx-1" />
                    <span className="text-gray-700 font-medium">{product.name}</span>
                </nav>

                <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
                    {/* Image Gallery */}
                    <div className="flex flex-col-reverse md:flex-row gap-4">
                        <div className="flex md:flex-col gap-2 justify-center">
                            {product.images.map((img, index) => (
                                <button
                                    key={index}
                                    className={`w-16 h-20 rounded-md overflow-hidden cursor-pointer border-2 ${activeImage === img ? 'border-gray-800' : 'border-transparent'}`}
                                    onClick={() => setActiveImage(img)}
                                >
                                    <img src={img} alt={`${product.name} thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                        <div className="flex-1 aspect-[4/5] bg-gray-100 rounded-lg overflow-hidden">
                            <img src={activeImage} alt={product.name} className="w-full h-full object-cover" />
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="flex flex-col py-4">
                        <h1 className="text-3xl font-normal text-gray-900">{product.name}</h1>
                        <p className="text-2xl text-gray-800 mt-2">${product.price.toFixed(2)}</p>
                        
                        {/* Color Selector */}
                        <div className="mt-8">
                            <h3 className="text-sm font-medium text-gray-900">Color: <span className="text-gray-600 font-normal">{selectedColor.name}</span></h3>
                            <div className="flex items-center space-x-2 mt-2">
                                {product.colors.map(color => (
                                    <button
                                        key={color.name}
                                        onClick={() => setSelectedColor(color)}
                                        className={`w-8 h-8 rounded-full border-2 transition-transform transform
                                        ${selectedColor.name === color.name ? 'ring-2 ring-offset-2 ring-gray-800 scale-110' : 'border-gray-300 hover:scale-110'}`}
                                        style={{ backgroundColor: color.hex }}
                                        aria-label={`Select color ${color.name}`}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Size Selector */}
                        <div className="mt-8">
                            <div className="flex justify-between items-center">
                                <h3 className="text-sm font-medium text-gray-900">Size</h3>
                                <button onClick={() => setIsSizeChartOpen(true)} className="text-sm font-medium text-gray-600 hover:text-gray-900 underline">Size chart</button>
                            </div>
                            <div className="grid grid-cols-4 gap-2 mt-2">
                                {product.sizes.map(size => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`flex items-center justify-center p-3 text-sm border rounded-md cursor-pointer transition-colors
                                        ${selectedSize === size ? 'bg-gray-800 text-white border-gray-800' : 'bg-white text-gray-700 border-gray-300 hover:border-gray-800'}`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
                             <button
                                onClick={handleAddToBagClick}
                                disabled={!selectedSize || addedToBag}
                                className="w-full bg-gray-800 text-white py-3 px-8 rounded-md text-base font-medium hover:bg-gray-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                            >
                                {addedToBag ? 'Added!' : 'Add to Bag'}
                            </button>
                            <button 
                                onClick={() => onToggleWishlist(product.id)}
                                className="w-full flex items-center justify-center border border-gray-300 py-3 px-8 rounded-md text-base font-medium hover:bg-gray-100 transition-colors"
                            >
                               <IconHeart className={`w-5 h-5 mr-2 ${isInWishlist(product.id) ? 'text-red-500 fill-current' : 'text-gray-500'}`} />
                               {isInWishlist(product.id) ? 'In Wishlist' : 'Add to Wishlist'}
                            </button>
                        </div>

                        {/* Description */}
                        <div className="mt-10">
                             <h3 className="text-sm font-medium text-gray-900">Description</h3>
                             <div className="mt-2 text-sm text-gray-600 space-y-4">
                                <p>{product.description}</p>
                             </div>
                        </div>
                    </div>
                </div>
            </div>
            {isSizeChartOpen && <SizeChartModal onClose={() => setIsSizeChartOpen(false)} />}
        </>
    );
};

export default ProductDetailPage;