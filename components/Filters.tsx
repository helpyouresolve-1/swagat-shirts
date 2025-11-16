import React from 'react';
import { ActiveFilters, Color } from '../types';

interface FiltersProps {
    sizes: string[];
    colors: Color[];
    fits: string[];
    activeFilters: ActiveFilters;
    onFilterChange: (filterType: keyof ActiveFilters, value: string) => void;
    onClearFilters: () => void;
    activeFilterCount: number;
}

const FilterSection: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => (
    <div className="border-b border-gray-200 py-6">
        <h3 className="text-sm font-normal tracking-wider uppercase text-gray-800 mb-4">{title}</h3>
        <div className="space-y-4">{children}</div>
    </div>
);

const Filters: React.FC<FiltersProps> = ({ sizes, colors, fits, activeFilters, onFilterChange, onClearFilters, activeFilterCount }) => {
    return (
        <form className="p-4 lg:p-0">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-base font-normal tracking-widest text-gray-900 uppercase">Filters</h2>
                {activeFilterCount > 0 && (
                    <button
                        type="button"
                        onClick={onClearFilters}
                        className="text-sm font-medium text-gray-600 hover:text-gray-900"
                    >
                        Clear all
                    </button>
                )}
            </div>
            
            <FilterSection title="Size">
                <div className="grid grid-cols-3 gap-2">
                    {sizes.map(size => (
                        <label key={size} className={`
                            flex items-center justify-center p-2 text-sm border rounded-md cursor-pointer transition-colors
                            ${activeFilters.sizes.includes(size) ? 'bg-gray-800 text-white border-gray-800' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'}
                        `}>
                            <input
                                type="checkbox"
                                value={size}
                                checked={activeFilters.sizes.includes(size)}
                                onChange={() => onFilterChange('sizes', size)}
                                className="sr-only"
                            />
                            {size}
                        </label>
                    ))}
                </div>
            </FilterSection>

            <FilterSection title="Color">
                 <div className="grid grid-cols-5 gap-2">
                    {colors.map(color => (
                        <label key={color.name} className="relative flex items-center justify-center cursor-pointer">
                            <input
                                type="checkbox"
                                value={color.name}
                                checked={activeFilters.colors.includes(color.name)}
                                onChange={() => onFilterChange('colors', color.name)}
                                className="sr-only"
                            />
                            <span
                                className={`block w-8 h-8 rounded-full border border-gray-200 transition-transform transform
                                ${activeFilters.colors.includes(color.name) ? 'ring-2 ring-offset-1 ring-gray-800 scale-110' : 'hover:scale-110'}`}
                                style={{ backgroundColor: color.hex }}
                                title={color.name}
                            ></span>
                        </label>
                    ))}
                </div>
            </FilterSection>

            <FilterSection title="Fit">
                {fits.map(fit => (
                    <div key={fit} className="flex items-center">
                        <input
                            id={`filter-fit-${fit}`}
                            type="checkbox"
                            value={fit}
                            checked={activeFilters.fits.includes(fit)}
                            onChange={() => onFilterChange('fits', fit)}
                            className="h-4 w-4 border-gray-300 rounded text-gray-800 focus:ring-gray-700"
                        />
                        <label htmlFor={`filter-fit-${fit}`} className="ml-3 text-sm text-gray-600">
                            {fit}
                        </label>
                    </div>
                ))}
            </FilterSection>
        </form>
    );
};

export default Filters;