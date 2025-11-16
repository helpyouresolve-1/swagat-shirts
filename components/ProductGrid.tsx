
import React from 'react';
import { Product } from '../types';
import ProductCard from './ProductCard';

interface ProductGridProps {
    products: Product[];
    isInWishlist: (productId: number) => boolean;
    onToggleWishlist: (productId: number) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ products, isInWishlist, onToggleWishlist }) => {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-8 sm:gap-x-6 lg:gap-x-8 lg:gap-y-10">
            {products.map(product => (
                <ProductCard 
                    key={product.id} 
                    product={product} 
                    isWishlisted={isInWishlist(product.id)}
                    onToggleWishlist={() => onToggleWishlist(product.id)}
                />
            ))}
        </div>
    );
};

export default ProductGrid;
