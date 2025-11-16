import React, { useState, useMemo, useCallback } from 'react';
import { Product, ActiveFilters, SortOption } from './types';
import { PRODUCTS, SIZES, COLORS, FITS } from './constants';
import Header from './components/Header';
import ProductGrid from './components/ProductGrid';
import Filters from './components/Filters';
import SortDropdown from './components/SortDropdown';
import { useWishlist } from './hooks/useWishlist';

const App: React.FC = () => {
    const [products] = useState<Product[]>(PRODUCTS);
    const [activeFilters, setActiveFilters] = useState<ActiveFilters>({
        sizes: [],
        colors: [],
        fits: [],
    });
    const [sortOption, setSortOption] = useState<SortOption>('newest');
    const { wishlist, toggleWishlist, isInWishlist } = useWishlist();
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

    const handleFilterChange = useCallback((filterType: keyof ActiveFilters, value: string) => {
        setActiveFilters(prev => {
            const currentValues = prev[filterType];
            const newValues = currentValues.includes(value)
                ? currentValues.filter(v => v !== value)
                : [...currentValues, value];
            return { ...prev, [filterType]: newValues };
        });
    }, []);

    const clearFilters = useCallback(() => {
        setActiveFilters({ sizes: [], colors: [], fits: [] });
    }, []);

    const filteredAndSortedProducts = useMemo(() => {
        let filtered = [...products];

        if (activeFilters.sizes.length > 0) {
            filtered = filtered.filter(p => p.sizes.some(s => activeFilters.sizes.includes(s)));
        }
        if (activeFilters.colors.length > 0) {
            filtered = filtered.filter(p => p.colors.some(c => activeFilters.colors.includes(c.name)));
        }
        if (activeFilters.fits.length > 0) {
            filtered = filtered.filter(p => activeFilters.fits.includes(p.fit));
        }

        switch (sortOption) {
            case 'price-asc':
                filtered.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                filtered.sort((a, b) => b.price - a.price);
                break;
            case 'newest':
            default:
                filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || a.id - b.id);
                break;
        }

        return filtered;
    }, [products, activeFilters, sortOption]);

    // FIX: Replaced Object.values().reduce() with direct property access. This avoids a typing issue
    // where `arr.length` was an error because `arr` was inferred as `unknown`, which also fixes
    // the subsequent error with `activeFilterCount` being `unknown`.
    const activeFilterCount = activeFilters.sizes.length + activeFilters.colors.length + activeFilters.fits.length;

    return (
        <div className="bg-white min-h-screen font-sans text-gray-800">
            <Header wishlistCount={wishlist.length} />

            <div className="relative h-[60vh] bg-gray-900">
                <img
                    src="https://images.unsplash.com/photo-1610398934945-827e8a3563b7?q=80&w=2070&auto=format&fit=crop"
                    alt="Man wearing a formal white shirt"
                    className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center p-4">
                    <div className="text-center">
                        <h1 className="text-4xl lg:text-5xl font-normal tracking-wider text-white">Men's Formal Shirts</h1>
                        <p className="mt-4 max-w-2xl mx-auto text-sm font-normal text-gray-200 tracking-wide">The new definition of everyday elegance. Crafted for the modern individual, our shirts combine timeless style with exceptional comfort and quality.</p>
                    </div>
                </div>
            </div>
            
            <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex items-center justify-between mb-6 border-b border-gray-200 pb-4">
                     <button
                        onClick={() => setMobileFiltersOpen(true)}
                        className="lg:hidden flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900"
                    >
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z" clipRule="evenodd" />
                        </svg>
                        Filters
                        {activeFilterCount > 0 && (
                             <span className="ml-1 text-xs bg-gray-800 text-white rounded-full w-5 h-5 flex items-center justify-center">{activeFilterCount}</span>
                        )}
                    </button>
                    <div className="hidden lg:block text-sm text-gray-600">
                        {filteredAndSortedProducts.length} Products
                    </div>
                    <SortDropdown sortOption={sortOption} setSortOption={setSortOption} />
                </div>
                
                <div className="lg:grid lg:grid-cols-4 lg:gap-x-8">
                    <aside className="hidden lg:block">
                        <Filters
                            sizes={SIZES}
                            colors={COLORS}
                            fits={FITS}
                            activeFilters={activeFilters}
                            onFilterChange={handleFilterChange}
                            onClearFilters={clearFilters}
                            activeFilterCount={activeFilterCount}
                        />
                    </aside>

                    <div className="lg:col-span-3">
                        {filteredAndSortedProducts.length > 0 ? (
                           <ProductGrid 
                                products={filteredAndSortedProducts} 
                                isInWishlist={isInWishlist}
                                onToggleWishlist={toggleWishlist}
                            />
                        ) : (
                            <div className="flex flex-col items-center justify-center h-96 bg-white rounded-lg">
                                <h3 className="text-2xl font-semibold text-gray-800">No Products Found</h3>
                                <p className="mt-2 text-gray-500">Try adjusting your filters.</p>
                                <button
                                    onClick={clearFilters}
                                    className="mt-4 px-4 py-2 bg-gray-800 text-white text-sm font-medium rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800"
                                >
                                    Clear All Filters
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </main>
            {/* Mobile Filters */}
            <div className={`fixed inset-0 z-40 lg:hidden ${mobileFiltersOpen ? 'block' : 'hidden'}`}>
                <div className="absolute inset-0 bg-black bg-opacity-25" onClick={() => setMobileFiltersOpen(false)}></div>
                <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white">
                    <div className="absolute top-0 right-0 -mr-12 pt-2">
                        <button
                            type="button"
                            className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                            onClick={() => setMobileFiltersOpen(false)}
                        >
                            <span className="sr-only">Close sidebar</span>
                            <svg className="h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                    <div className="flex-1 h-0 pt-5 pb-4 overflow-y-auto">
                        <Filters
                            sizes={SIZES}
                            colors={COLORS}
                            fits={FITS}
                            activeFilters={activeFilters}
                            onFilterChange={handleFilterChange}
                            onClearFilters={clearFilters}
                            activeFilterCount={activeFilterCount}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default App;