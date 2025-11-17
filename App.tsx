import React, { useState, useMemo, useCallback } from 'react';
import { Product, ActiveFilters, SortOption, FilterCounts, PriceRange, CartItem } from './types.ts';
import { PRODUCTS, SIZES, COLORS, FITS, FABRICS, PRICE_RANGES, DISCOUNTS } from './constants.ts';
import Header from './components/Header.tsx';
import ProductGrid from './components/ProductGrid.tsx';
import Filters from './components/Filters.tsx';
import SortDropdown from './components/SortDropdown.tsx';
import { useWishlist } from './hooks/useWishlist.ts';
import { IconNoResults } from './components/Icons.tsx';
import ProductDetailPage from './components/ProductDetailPage.tsx';
import Footer from './components/Footer.tsx';
import ProductCarousel from './components/ProductCarousel.tsx';
import CartPage from './components/CartPage.tsx';
import CheckoutPage from './components/CheckoutPage.tsx';

type Page = 'grid' | 'product' | 'cart' | 'checkout';

const App: React.FC = () => {
    // Page state
    const [page, setPage] = useState<Page>('grid');
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    
    // Store state
    const [products] = useState<Product[]>(PRODUCTS);
    const { wishlist, toggleWishlist, isInWishlist } = useWishlist();
    const [shoppingBag, setShoppingBag] = useState<CartItem[]>([]);

    // Filter & Sort state
    const [activeFilters, setActiveFilters] = useState<ActiveFilters>({
        sizes: [], colors: [], fits: [], fabrics: [], price: null, discount: null,
    });
    const [sortOption, setSortOption] = useState<SortOption>('newest');
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

    // Navigation Handlers
    const handleNavigate = useCallback((targetPage: Page) => {
        setPage(targetPage);
        window.scrollTo(0, 0);
    }, []);

    const handleProductSelect = useCallback((product: Product) => {
        setSelectedProduct(product);
        handleNavigate('product');
    }, [handleNavigate]);

    const handleBackToGrid = useCallback(() => {
        setSelectedProduct(null);
        handleNavigate('grid');
    }, [handleNavigate]);

    // Shopping Bag Handlers
    const handleAddToBag = useCallback((product: Product, size: string, color: string) => {
        setShoppingBag(prevBag => {
            const existingItemIndex = prevBag.findIndex(
                item => item.id === product.id && item.selectedSize === size && item.selectedColor === color
            );

            if (existingItemIndex > -1) {
                const updatedBag = [...prevBag];
                updatedBag[existingItemIndex].quantity += 1;
                return updatedBag;
            } else {
                return [...prevBag, { ...product, selectedSize: size, selectedColor: color, quantity: 1 }];
            }
        });
    }, []);
    
    const handleUpdateQuantity = useCallback((itemId: number, selectedSize: string, selectedColor: string, newQuantity: number) => {
        setShoppingBag(prevBag => {
            if (newQuantity <= 0) {
                return prevBag.filter(item => !(item.id === itemId && item.selectedSize === selectedSize && item.selectedColor === selectedColor));
            }
            return prevBag.map(item => 
                item.id === itemId && item.selectedSize === selectedSize && item.selectedColor === selectedColor
                    ? { ...item, quantity: newQuantity } 
                    : item
            );
        });
    }, []);

    const handleRemoveFromBag = useCallback((itemId: number, selectedSize: string, selectedColor: string) => {
        setShoppingBag(prevBag => prevBag.filter(item => !(item.id === itemId && item.selectedSize === selectedSize && item.selectedColor === selectedColor)));
    }, []);

    const totalBagItems = useMemo(() => shoppingBag.reduce((total, item) => total + item.quantity, 0), [shoppingBag]);

    // Filter Handlers & Memoized calculations
    const handleFilterChange = useCallback((filterType: keyof ActiveFilters, value: string | number | PriceRange) => {
        setActiveFilters(prev => {
            const currentValues = prev[filterType as keyof Omit<ActiveFilters, 'price' | 'discount'>];
            if (Array.isArray(currentValues)) {
                 const newValues = currentValues.includes(value as string) ? currentValues.filter(v => v !== value) : [...currentValues, value as string];
                 return { ...prev, [filterType]: newValues };
            }
            return { ...prev, [filterType]: prev[filterType] === value ? null : value };
        });
    }, []);

    const clearFilters = useCallback(() => {
        setActiveFilters({ sizes: [], colors: [], fits: [], fabrics: [], price: null, discount: null });
    }, []);
    
    const filteredAndSortedProducts = useMemo(() => {
        let filtered = [...products];
        if (activeFilters.sizes.length > 0) filtered = filtered.filter(p => p.sizes.some(s => activeFilters.sizes.includes(s)));
        if (activeFilters.colors.length > 0) filtered = filtered.filter(p => p.colors.some(c => activeFilters.colors.includes(c.name)));
        if (activeFilters.fits.length > 0) filtered = filtered.filter(p => activeFilters.fits.includes(p.fit));
        if (activeFilters.fabrics.length > 0) filtered = filtered.filter(p => activeFilters.fabrics.includes(p.fabric));
        if (activeFilters.price) filtered = filtered.filter(p => p.price >= activeFilters.price!.min && p.price <= activeFilters.price!.max);
        if (activeFilters.discount) {
             filtered = filtered.filter(p => p.originalPrice ? (((p.originalPrice - p.price) / p.originalPrice) * 100) >= activeFilters.discount! : false);
        }
        switch (sortOption) {
            case 'price-asc': filtered.sort((a, b) => a.price - b.price); break;
            case 'price-desc': filtered.sort((a, b) => b.price - a.price); break;
            case 'newest': default: filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || a.id - b.id); break;
        }
        return filtered;
    }, [products, activeFilters, sortOption]);

    const filterCounts = useMemo<FilterCounts>(() => {
        const counts: FilterCounts = { fabrics: {}, colors: {} };
        const baseFilters = (product: Product, skipFilter: keyof ActiveFilters) => {
            if (skipFilter !== 'sizes' && activeFilters.sizes.length > 0 && !product.sizes.some(s => activeFilters.sizes.includes(s))) return false;
            if (skipFilter !== 'colors' && activeFilters.colors.length > 0 && !product.colors.some(c => activeFilters.colors.includes(c.name))) return false;
            if (skipFilter !== 'fits' && activeFilters.fits.length > 0 && !activeFilters.fits.includes(product.fit)) return false;
            if (skipFilter !== 'fabrics' && activeFilters.fabrics.length > 0 && !activeFilters.fabrics.includes(product.fabric)) return false;
            if (skipFilter !== 'price' && activeFilters.price && (product.price < activeFilters.price.min || product.price > activeFilters.price.max)) return false;
            if (skipFilter !== 'discount' && activeFilters.discount) {
                 if (!product.originalPrice || ((product.originalPrice - product.price) / product.originalPrice) * 100 < activeFilters.discount) return false;
            }
            return true;
        };
        FABRICS.forEach(fabric => { counts.fabrics[fabric] = products.filter(p => p.fabric === fabric && baseFilters(p, 'fabrics')).length; });
        COLORS.forEach(color => { counts.colors[color.name] = products.filter(p => p.colors.some(c => c.name === color.name) && baseFilters(p, 'colors')).length; });
        return counts;
    }, [products, activeFilters]);

    const activeFilterCount = Object.values(activeFilters).reduce((count: number, filterValue) => {
        if (Array.isArray(filterValue)) return count + filterValue.length;
        if (filterValue !== null) return count + 1;
        return count;
    }, 0);

    const bestSellers = useMemo(() => products.filter(p => p.isBestseller), [products]);
    const topTrending = useMemo(() => products.filter(p => p.isTrending), [products]);

    const renderPage = () => {
        switch (page) {
            case 'product':
                return selectedProduct && (
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                        <ProductDetailPage product={selectedProduct} onAddToBag={handleAddToBag} isInWishlist={isInWishlist} onToggleWishlist={toggleWishlist} onBackToGrid={handleBackToGrid} />
                    </div>
                );
            case 'cart':
                return <CartPage bag={shoppingBag} onUpdateQuantity={handleUpdateQuantity} onRemoveItem={handleRemoveFromBag} onNavigate={handleNavigate} />;
            case 'checkout':
                return <CheckoutPage bag={shoppingBag} onNavigate={handleNavigate} />;
            case 'grid':
            default:
                return (
                    <>
                         <div className="w-full h-[60vh] overflow-hidden relative bg-gray-800">
                             <img src="https://images.pexels.com/photos/837140/pexels-photo-837140.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2" alt="Man in a formal white shirt looking out a window" className="w-full h-full object-cover opacity-70" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <h1 className="text-white text-4xl md:text-6xl font-normal tracking-widest text-center">SWAGAT SHIRTS</h1>
                            </div>
                        </div>
                        <ProductCarousel title="Best Sellers" products={bestSellers} isInWishlist={isInWishlist} onToggleWishlist={toggleWishlist} onProductSelect={handleProductSelect} />
                        <ProductCarousel title="Top Trending" products={topTrending} isInWishlist={isInWishlist} onToggleWishlist={toggleWishlist} onProductSelect={handleProductSelect} />
                        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                            <div className="mb-6"><nav className="text-sm text-gray-500">Home / Clothing / Shirts</nav><h2 className="text-2xl font-normal text-gray-800 mt-2">All Formal Shirts<span className="text-base text-gray-500 ml-2">- {filteredAndSortedProducts.length} items</span></h2></div>
                            <div className="lg:grid lg:grid-cols-4 lg:gap-x-8">
                                <aside className="hidden lg:block"><Filters sizes={SIZES} colors={COLORS} fits={FITS} fabrics={FABRICS} priceRanges={PRICE_RANGES} discounts={DISCOUNTS} activeFilters={activeFilters} onFilterChange={handleFilterChange} onClearFilters={clearFilters} filterCounts={filterCounts} /></aside>
                                <div className="lg:col-span-3">
                                    <div className="flex items-center justify-between mb-6 border-b border-gray-200 pb-4">
                                        <button onClick={() => setMobileFiltersOpen(true)} className="lg:hidden flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z" clipRule="evenodd" /></svg>
                                            Filters
                                            {activeFilterCount > 0 && (<span className="ml-1 text-xs bg-gray-800 text-white rounded-full w-5 h-5 flex items-center justify-center">{activeFilterCount}</span>)}
                                        </button>
                                        <div className="hidden lg:flex items-center space-x-4 text-sm text-gray-500"></div>
                                        <SortDropdown sortOption={sortOption} setSortOption={setSortOption} />
                                    </div>
                                    {filteredAndSortedProducts.length > 0 ? (<ProductGrid products={filteredAndSortedProducts} isInWishlist={isInWishlist} onToggleWishlist={toggleWishlist} onProductSelect={handleProductSelect} />) : (
                                        <div className="flex flex-col items-center justify-center h-96 bg-white rounded-lg">
                                            <IconNoResults className="w-16 h-16 text-gray-400 mb-4" />
                                            <h3 className="text-2xl font-semibold text-gray-800">No Products Found</h3><p className="mt-2 text-gray-500">Try adjusting your filters.</p>
                                            <button onClick={clearFilters} className="mt-4 px-4 py-2 bg-gray-800 text-white text-sm font-medium rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800">Clear All Filters</button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </>
                );
        }
    };

    return (
        <div className="bg-white min-h-screen font-sans text-gray-800 flex flex-col">
            <Header wishlistCount={wishlist.length} bagCount={totalBagItems} onNavigate={handleNavigate} />
            <main className="flex-grow">{renderPage()}</main>
            <Footer />
            <div className={`fixed inset-0 z-40 lg:hidden ${mobileFiltersOpen && page === 'grid' ? 'block' : 'hidden'}`}>
                <div className="absolute inset-0 bg-black bg-opacity-25" onClick={() => setMobileFiltersOpen(false)}></div>
                <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white">
                    <div className="absolute top-0 right-0 -mr-12 pt-2"><button type="button" className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white" onClick={() => setMobileFiltersOpen(false)}><span className="sr-only">Close sidebar</span><svg className="h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg></button></div>
                    <div className="flex-1 h-0 pt-5 pb-4 overflow-y-auto"><Filters sizes={SIZES} colors={COLORS} fits={FITS} fabrics={FABRICS} priceRanges={PRICE_RANGES} discounts={DISCOUNTS} activeFilters={activeFilters} onFilterChange={handleFilterChange} onClearFilters={clearFilters} filterCounts={filterCounts} /></div>
                </div>
            </div>
        </div>
    );
};

export default App;