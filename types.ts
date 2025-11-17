export interface Color {
    name: string;
    hex: string;
}

export interface Product {
    id: number;
    name: string;
    fabric: string;
    price: number;
    originalPrice?: number;
    images: string[];
    colors: Color[];
    sizes: string[];
    fit: 'Slim' | 'Regular' | 'Relaxed';
    isNew: boolean;
    isBestseller: boolean;
    isTrending: boolean;
    description: string;
}

export interface CartItem extends Product {
    quantity: number;
    selectedSize: string;
    selectedColor: string;
}

export interface PriceRange {
    label: string;
    min: number;
    max: number;
}

export interface ActiveFilters {
    sizes: string[];
    colors: string[];
    fits: string[];
    fabrics: string[];
    price: PriceRange | null;
    discount: number | null;
}

export interface FilterCounts {
    fabrics: { [key: string]: number };
    colors: { [key: string]: number };
}

export type SortOption = 'newest' | 'price-asc' | 'price-desc';