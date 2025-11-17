import React from 'react';
import { ActiveFilters, Color, PriceRange, FilterCounts } from '../types.ts';
import { IconSearch } from './Icons.tsx';

interface FiltersProps {
    sizes: string[];
    colors: Color[];
    fits: string[];
    fabrics: string[];
    priceRanges: PriceRange[];
    discounts: number[];
    activeFilters: ActiveFilters;
    onFilterChange: (filterType: keyof ActiveFilters, value: any) => void;
    onClearFilters: () => void;
    filterCounts: FilterCounts;
}

const FilterSection: React.FC<{ title: string, children: React.ReactNode, searchable?: boolean }> = ({ title, children, searchable }) => (
    <div className="border-b border-gray-200 py-6">
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-semibold tracking-wide text-gray-800 uppercase">{title}</h3>
            {searchable && <IconSearch className="h-4 w-4 text-gray-500" />}
        </div>
        <div className="space-y-4">{children}</div>
    </div>
);

const Filters: React.FC<FiltersProps> = ({ fabrics, priceRanges, discounts, colors, activeFilters, onFilterChange, onClearFilters, filterCounts }) => {
    return (
        <form className="p-4 lg:p-0">
            <div className="flex justify-between items-center mb-4 border-b border-gray-200 pb-6">
                <h2 className="text-base font-semibold tracking-wide text-gray-900 uppercase">Filters</h2>
                {Object.values(activeFilters).some(v => (Array.isArray(v) ? v.length > 0 : v !== null)) && (
                     <button
                        type="button"
                        onClick={onClearFilters}
                        className="text-sm font-medium text-pink-600 hover:text-pink-800"
                    >
                        Clear all
                    </button>
                )}
            </div>
            
            <FilterSection title="Fabric" searchable>
                {fabrics.map(fabric => (
                    <div key={fabric} className="flex items-center">
                        <input
                            id={`filter-fabric-${fabric}`}
                            type="checkbox"
                            value={fabric}
                            checked={activeFilters.fabrics.includes(fabric)}
                            onChange={() => onFilterChange('fabrics', fabric)}
                            className="h-4 w-4 border-gray-300 rounded text-pink-600 focus:ring-pink-500"
                        />
                        <label htmlFor={`filter-fabric-${fabric}`} className="ml-3 text-sm text-gray-600">
                            {fabric} <span className="text-gray-400 text-xs">({filterCounts.fabrics[fabric] || 0})</span>
                        </label>
                    </div>
                ))}
            </FilterSection>

             <FilterSection title="Price">
                {priceRanges.map(range => (
                    <div key={range.label} className="flex items-center">
                        <input
                            id={`filter-price-${range.label}`}
                            type="radio"
                            name="price-range"
                            checked={activeFilters.price?.label === range.label}
                            onChange={() => onFilterChange('price', range)}
                            className="h-4 w-4 border-gray-300 text-pink-600 focus:ring-pink-500"
                        />
                        <label htmlFor={`filter-price-${range.label}`} className="ml-3 text-sm text-gray-600">
                            {range.label}
                        </label>
                    </div>
                ))}
            </FilterSection>

            <FilterSection title="Color" searchable>
                {colors.map(color => (
                     <div key={color.name} className="flex items-center">
                        <input
                            id={`filter-color-${color.name}`}
                            type="checkbox"
                            value={color.name}
                            checked={activeFilters.colors.includes(color.name)}
                            onChange={() => onFilterChange('colors', color.name)}
                            className="h-4 w-4 border-gray-300 rounded text-pink-600 focus:ring-pink-500"
                        />
                         <label htmlFor={`filter-color-${color.name}`} className="ml-3 flex items-center text-sm text-gray-600 cursor-pointer">
                            <span className="w-4 h-4 rounded-full border border-gray-300 mr-2" style={{ backgroundColor: color.hex }}></span>
                            {color.name} <span className="text-gray-400 text-xs ml-1">({filterCounts.colors[color.name] || 0})</span>
                        </label>
                    </div>
                ))}
            </FilterSection>
            
            <FilterSection title="Discount Range">
                {discounts.map(discount => (
                    <div key={discount} className="flex items-center">
                        <input
                            id={`filter-discount-${discount}`}
                            type="radio"
                            name="discount-range"
                            checked={activeFilters.discount === discount}
                            onChange={() => onFilterChange('discount', discount)}
                            className="h-4 w-4 border-gray-300 text-pink-600 focus:ring-pink-500"
                        />
                        <label htmlFor={`filter-discount-${discount}`} className="ml-3 text-sm text-gray-600">
                            {discount}% and above
                        </label>
                    </div>
                ))}
            </FilterSection>
        </form>
    );
};

export default Filters;
