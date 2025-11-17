
import React from 'react';
import { Product } from '../types.ts';
import ProductCard from './ProductCard.tsx';

interface ProductGridProps {
    products: Product[];
    isInWishlist: (productId: number) => boolean;
    onToggleWishlist: (productId: number) => void;
    onProductSelect: (product: Product) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ products, isInWishlist, onToggleWishlist, onProductSelect }) => {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-8 sm:gap-x-6 lg:gap-x-8 lg:gap-y-10">
            {products.map(product => (
                <ProductCard 
                    key={product.id} 
                    product={product} 
                    isWishlisted={isInWishlist(product.id)}
                    onToggleWishlist={() => onToggleWishlist(product.id)}
                    onProductSelect={() => onProductSelect(product)}
                />
            ))}
        </div>
    );
};

export default ProductGrid;
