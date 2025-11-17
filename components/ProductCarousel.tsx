import React from 'react';
import { Product } from '../types.ts';
import ProductCard from './ProductCard.tsx';

interface ProductCarouselProps {
    title: string;
    products: Product[];
    isInWishlist: (productId: number) => boolean;
    onToggleWishlist: (productId: number) => void;
    onProductSelect: (product: Product) => void;
}

const ProductCarousel: React.FC<ProductCarouselProps> = ({ title, products, isInWishlist, onToggleWishlist, onProductSelect }) => {
    return (
        <section className="py-12 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-2xl font-normal text-gray-800 mb-6">{title}</h2>
                <div className="flex space-x-8 overflow-x-auto pb-4 -mx-4 px-4">
                    {products.map(product => (
                        <div key={product.id} className="flex-shrink-0 w-64 md:w-72">
                            <ProductCard 
                                product={product} 
                                isWishlisted={isInWishlist(product.id)}
                                onToggleWishlist={() => onToggleWishlist(product.id)}
                                onProductSelect={() => onProductSelect(product)}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductCarousel;
