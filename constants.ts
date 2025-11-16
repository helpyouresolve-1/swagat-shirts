import { Product, Color } from './types';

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

export const PRODUCTS: Product[] = [
    {
        id: 1,
        name: 'The Everyday Oxford',
        price: 78.00,
        images: ['https://images.unsplash.com/photo-1581655353564-df123a50493f?w=800&h=1000&fit=crop&q=80', 'https://images.unsplash.com/photo-1594938382245-35a24227bad7?w=800&h=1000&fit=crop&q=80'],
        colors: [COLORS[0], COLORS[1], COLORS[2]],
        sizes: ['S', 'M', 'L', 'XL'],
        fit: 'Slim',
        isNew: true,
        description: 'A timeless Oxford cloth button-down, perfected. Made with high-quality cotton for a soft yet durable feel.'
    },
    {
        id: 2,
        name: 'The Weekend Poplin',
        price: 65.00,
        images: ['https://images.unsplash.com/photo-1621072151268-e3e01b015a9e?w=800&h=1000&fit=crop&q=80', 'https://images.unsplash.com/photo-1552509425-219a0a049618?w=800&h=1000&fit=crop&q=80'],
        colors: [COLORS[3], COLORS[4], COLORS[7]],
        sizes: ['XS', 'S', 'M', 'L'],
        fit: 'Regular',
        isNew: true,
        description: 'Lightweight and breathable, our poplin shirt is your go-to for casual Fridays and relaxed weekends.'
    },
    {
        id: 3,
        name: 'The Performance Dress Shirt',
        price: 95.00,
        images: ['https://images.unsplash.com/photo-1596755094519-5b7d3b6a6a76?w=800&h=1000&fit=crop&q=80', 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&h=1000&fit=crop&q=80'],
        colors: [COLORS[0], COLORS[1]],
        sizes: ['M', 'L', 'XL', 'XXL'],
        fit: 'Slim',
        isNew: false,
        description: 'Stay sharp and comfortable all day with our wrinkle-resistant, moisture-wicking performance fabric.'
    },
    {
        id: 4,
        name: 'The Linen Breeze Shirt',
        price: 88.00,
        images: ['https://images.unsplash.com/photo-1599933583794-66c3c457c125?w=800&h=1000&fit=crop&q=80', 'https://images.unsplash.com/photo-1593032465422-d5073e2d83b5?w=800&h=1000&fit=crop&q=80'],
        colors: [COLORS[5], COLORS[6], COLORS[7]],
        sizes: ['S', 'M', 'L'],
        fit: 'Relaxed',
        isNew: false,
        description: 'Effortlessly cool and comfortable, our 100% linen shirt is perfect for warm weather and vacation days.'
    },
    {
        id: 5,
        name: 'The Formal Twill',
        price: 110.00,
        images: ['https://images.unsplash.com/photo-1564858124239-1d571f543a85?w=800&h=1000&fit=crop&q=80', 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800&h=1000&fit=crop&q=80'],
        colors: [COLORS[0], COLORS[2], COLORS[3]],
        sizes: ['M', 'L', 'XL'],
        fit: 'Regular',
        isNew: true,
        description: 'Crafted from premium twill fabric, this shirt has a subtle texture and a beautiful drape for your most important occasions.'
    },
    {
        id: 6,
        name: 'The Brushed Flannel',
        price: 82.00,
        images: ['https://images.unsplash.com/photo-1631049234840-3c1a8a25a045?w=800&h=1000&fit=crop&q=80', 'https://images.unsplash.com/photo-1617132929489-5374a55a82e9?w=800&h=1000&fit=crop&q=80'],
        colors: [COLORS[2], COLORS[4], COLORS[6]],
        sizes: ['L', 'XL', 'XXL'],
        fit: 'Regular',
        isNew: false,
        description: 'Incredibly soft and warm, our brushed flannel is the perfect layer for crisp autumn days and cozy winter nights.'
    },
    {
        id: 7,
        name: 'The City Sateen Shirt',
        price: 105.00,
        images: ['https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=800&h=1000&fit=crop&q=80', 'https://images.unsplash.com/photo-1595332152204-d39b89b3a03a?w=800&h=1000&fit=crop&q=80'],
        colors: [COLORS[0], COLORS[3]],
        sizes: ['S', 'M', 'L', 'XL'],
        fit: 'Slim',
        isNew: true,
        description: 'With a smooth finish and a subtle sheen, this sateen shirt transitions effortlessly from the office to a night out.'
    },
    {
        id: 8,
        name: 'The Vacation Short-Sleeve',
        price: 60.00,
        images: ['https://images.unsplash.com/photo-1507402202240-8f64b4454483?w=800&h=1000&fit=crop&q=80', 'https://images.unsplash.com/photo-1617058814224-1143a0883f3e?w=800&h=1000&fit=crop&q=80'],
        colors: [COLORS[1], COLORS[5], COLORS[7]],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        fit: 'Relaxed',
        isNew: false,
        description: 'Relaxed fit, breathable fabric, and a laid-back style. Pack this for your next getaway.'
    },
];