
import { Product, Color, PriceRange } from './types.ts';

export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export const COLORS: Color[] = [
    { name: 'White', hex: '#FFFFFF' },
    { name: 'Light Blue', hex: '#A7C7E7' },
    { name: 'Navy', hex: '#000080' },
    { name: 'Black', hex: '#000000' },
    { name: 'Gray', hex: '#808080' },
    { name: 'Pink', hex: '#FFC0CB' },
    { name: 'Green', hex: '#90EE90' },
    { name: 'Beige', hex: '#F5F5DC' },
];

export const FITS: ('Slim' | 'Regular' | 'Relaxed')[] = ['Slim', 'Regular', 'Relaxed'];

export const FABRICS = ['Oxford', 'Poplin', 'Twill', 'Linen', 'Flannel', 'Sateen', 'Performance'];

export const PRICE_RANGES: PriceRange[] = [
    { label: '$0 - $70', min: 0, max: 70 },
    { label: '$70 - $90', min: 70, max: 90 },
    { label: '$90 - $110', min: 90, max: 110 },
    { label: '$110+', min: 110, max: Infinity },
];

export const DISCOUNTS = [10, 20, 30, 40, 50, 60, 70, 80];


export const PRODUCTS: Product[] = [
    {
        id: 1,
        name: 'The Everyday Oxford',
        fabric: 'Oxford',
        price: 78.00,
        originalPrice: 90.00,
        images: ['https://images.pexels.com/photos/3772509/pexels-photo-3772509.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2', 'https://images.pexels.com/photos/298864/pexels-photo-298864.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2'],
        colors: [COLORS[0], COLORS[1], COLORS[2]],
        sizes: ['S', 'M', 'L', 'XL'],
        fit: 'Slim',
        isNew: true,
        isBestseller: true,
        isTrending: true,
        description: 'A timeless Oxford cloth button-down, perfected. Made with high-quality cotton for a soft yet durable feel.'
    },
    {
        id: 2,
        name: 'The Weekend Poplin',
        fabric: 'Poplin',
        price: 65.00,
        originalPrice: 85.00,
        images: ['https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2', 'https://images.pexels.com/photos/2215582/pexels-photo-2215582.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2'],
        colors: [COLORS[3], COLORS[4], COLORS[7]],
        sizes: ['XS', 'S', 'M', 'L'],
        fit: 'Regular',
        isNew: true,
        isBestseller: false,
        isTrending: true,
        description: 'Lightweight and breathable, our poplin shirt is your go-to for casual Fridays and relaxed weekends.'
    },
    {
        id: 3,
        name: 'Performance Dress Shirt',
        fabric: 'Performance',
        price: 95.00,
        originalPrice: 120.00,
        images: ['https://images.pexels.com/photos/3768131/pexels-photo-3768131.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2', 'https://images.pexels.com/photos/5928173/pexels-photo-5928173.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2'],
        colors: [COLORS[0], COLORS[1]],
        sizes: ['M', 'L', 'XL', 'XXL'],
        fit: 'Slim',
        isNew: false,
        isBestseller: true,
        isTrending: false,
        description: 'Stay sharp and comfortable all day with our wrinkle-resistant, moisture-wicking performance fabric.'
    },
    {
        id: 4,
        name: 'The Linen Breeze Shirt',
        fabric: 'Linen',
        price: 88.00,
        images: ['https://images.pexels.com/photos/3769432/pexels-photo-3769432.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2', 'https://images.pexels.com/photos/3771089/pexels-photo-3771089.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2'],
        colors: [COLORS[5], COLORS[6], COLORS[7]],
        sizes: ['S', 'M', 'L'],
        fit: 'Relaxed',
        isNew: false,
        isBestseller: false,
        isTrending: true,
        description: 'Effortlessly cool and comfortable, our 100% linen shirt is perfect for warm weather and vacation days.'
    },
    {
        id: 5,
        name: 'The Formal Twill',
        fabric: 'Twill',
        price: 110.00,
        originalPrice: 150.00,
        images: ['https://images.pexels.com/photos/3762828/pexels-photo-3762828.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2', 'https://images.pexels.com/photos/1300550/pexels-photo-1300550.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2'],
        colors: [COLORS[0], COLORS[2], COLORS[3]],
        sizes: ['M', 'L', 'XL'],
        fit: 'Regular',
        isNew: true,
        isBestseller: true,
        isTrending: false,
        description: 'Crafted from premium twill fabric, this shirt has a subtle texture and a beautiful drape for your most important occasions.'
    },
    {
        id: 6,
        name: 'The Brushed Flannel',
        fabric: 'Flannel',
        price: 41.00,
        originalPrice: 82.00,
        images: ['https://images.pexels.com/photos/5905710/pexels-photo-5905710.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2', 'https://images.pexels.com/photos/6626882/pexels-photo-6626882.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2'],
        colors: [COLORS[2], COLORS[4], COLORS[6]],
        sizes: ['L', 'XL', 'XXL'],
        fit: 'Regular',
        isNew: false,
        isBestseller: false,
        isTrending: false,
        description: 'Incredibly soft and warm, our brushed flannel is the perfect layer for crisp autumn days and cozy winter nights.'
    },
    {
        id: 7,
        name: 'The City Sateen Shirt',
        fabric: 'Sateen',
        price: 105.00,
        images: ['https://images.pexels.com/photos/1232459/pexels-photo-1232459.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2', 'https://images.pexels.com/photos/2080548/pexels-photo-2080548.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2'],
        colors: [COLORS[0], COLORS[3]],
        sizes: ['S', 'M', 'L', 'XL'],
        fit: 'Slim',
        isNew: true,
        isBestseller: true,
        isTrending: true,
        description: 'With a smooth finish and a subtle sheen, this sateen shirt transitions effortlessly from the office to a night out.'
    },
    {
        id: 8,
        name: 'Classic White Shirt',
        fabric: 'Poplin',
        price: 30.00,
        originalPrice: 60.00,
        images: ['https://images.pexels.com/photos/157675/fashion-men-s-individuality-black-and-white-157675.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2', 'https://images.pexels.com/photos/3771045/pexels-photo-3771045.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2'],
        colors: [COLORS[0], COLORS[1], COLORS[7]],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        fit: 'Relaxed',
        isNew: false,
        isBestseller: false,
        isTrending: false,
        description: 'A must-have staple. Our classic white shirt is versatile, comfortable, and always in style.'
    },
    {
        id: 9,
        name: 'Slim Fit Business Shirt',
        fabric: 'Twill',
        price: 85.00,
        originalPrice: 100.00,
        images: ['https://images.pexels.com/photos/3779760/pexels-photo-3779760.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2', 'https://images.pexels.com/photos/322207/pexels-photo-322207.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2'],
        colors: [COLORS[0], COLORS[1]],
        sizes: ['S', 'M', 'L'],
        fit: 'Slim',
        isNew: false,
        isBestseller: true,
        isTrending: false,
        description: 'A modern slim fit shirt made from comfortable stretch cotton for all-day wear in the office.'
    },
    {
        id: 10,
        name: 'Regular Fit Checkered Shirt',
        fabric: 'Oxford',
        price: 55.00,
        originalPrice: 75.00,
        images: ['https://images.pexels.com/photos/532220/pexels-photo-532220.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2', 'https://images.pexels.com/photos/2589653/pexels-photo-2589653.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2'],
        colors: [COLORS[2], COLORS[4]],
        sizes: ['M', 'L', 'XL', 'XXL'],
        fit: 'Regular',
        isNew: true,
        isBestseller: false,
        isTrending: true,
        description: 'A classic checkered pattern on a comfortable regular fit base. Perfect for a smart-casual look.'
    },
];
