
export interface Color {
    name: string;
    hex: string;
}

export interface Product {
    id: number;
    name: string;
    price: number;
    images: string[];
    colors: Color[];
    sizes: string[];
    fit: 'Slim' | 'Regular' | 'Relaxed';
    isNew: boolean;
    description: string;
}

export interface ActiveFilters {
    sizes: string[];
    colors: string[];
    fits: string[];
}

export type SortOption = 'newest' | 'price-asc' | 'price-desc';
