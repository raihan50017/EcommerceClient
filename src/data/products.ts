
import { Product } from '@/types/product';

export const categories = [
  { id: 'cotton', name: 'Cotton Panjabis', image: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=300&fit=crop' },
  { id: 'silk', name: 'Silk Panjabis', image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&h=300&fit=crop' },
  { id: 'festive', name: 'Festive Collection', image: 'https://images.unsplash.com/photo-1506629905135-bb5eff2b5dac?w=400&h=300&fit=crop' },
  { id: 'casual', name: 'Casual Wear', image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=300&fit=crop' }
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Premium Cotton Panjabi - White',
    price: 2500,
    originalPrice: 3000,
    images: [
      'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&h=800&fit=crop'
    ],
    category: 'cotton',
    material: '100% Cotton',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Cream', 'Light Blue'],
    description: 'Elegant premium cotton Panjabi perfect for any occasion. Crafted with the finest cotton fabric for maximum comfort and style.',
    careInstructions: 'Machine wash cold, hang dry, iron on medium heat',
    inStock: true,
    rating: 4.8,
    reviewCount: 24,
    isNew: true,
    isFeatured: true
  },
  {
    id: '2',
    name: 'Silk Embroidered Panjabi - Royal Blue',
    price: 4500,
    originalPrice: 5500,
    images: [
      'https://images.unsplash.com/photo-1506629905135-bb5eff2b5dac?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&h=800&fit=crop'
    ],
    category: 'silk',
    material: 'Pure Silk',
    sizes: ['M', 'L', 'XL'],
    colors: ['Royal Blue', 'Maroon', 'Golden'],
    description: 'Luxurious silk Panjabi with intricate embroidery work. Perfect for weddings and special occasions.',
    careInstructions: 'Dry clean only',
    inStock: true,
    rating: 4.9,
    reviewCount: 18,
    isFeatured: true
  },
  {
    id: '3',
    name: 'Festive Collection - Golden Border',
    price: 3500,
    images: [
      'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&h=800&fit=crop'
    ],
    category: 'festive',
    material: 'Cotton Silk Blend',
    sizes: ['L', 'XL', 'XXL'],
    colors: ['Cream', 'Off White'],
    description: 'Traditional festive Panjabi with golden border detailing. Ideal for religious ceremonies and celebrations.',
    careInstructions: 'Hand wash recommended, dry clean for best results',
    inStock: true,
    rating: 4.7,
    reviewCount: 12
  },
  {
    id: '4',
    name: 'Casual Cotton Panjabi - Sky Blue',
    price: 1800,
    images: [
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&h=800&fit=crop'
    ],
    category: 'casual',
    material: '100% Cotton',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Sky Blue', 'White', 'Grey'],
    description: 'Comfortable casual Panjabi for everyday wear. Made with breathable cotton fabric.',
    careInstructions: 'Machine wash, tumble dry low',
    inStock: true,
    rating: 4.5,
    reviewCount: 31,
    isNew: true
  },
  {
    id: '5',
    name: 'Designer Silk Panjabi - Burgundy',
    price: 5200,
    images: [
      'https://images.unsplash.com/photo-1506629905135-bb5eff2b5dac?w=600&h=800&fit=crop'
    ],
    category: 'silk',
    material: 'Pure Silk',
    sizes: ['M', 'L', 'XL'],
    colors: ['Burgundy', 'Navy', 'Black'],
    description: 'Designer silk Panjabi with contemporary cut and traditional styling. Perfect for formal events.',
    careInstructions: 'Dry clean only',
    inStock: false,
    rating: 4.8,
    reviewCount: 8
  },
  {
    id: '6',
    name: 'Printed Cotton Panjabi - Floral',
    price: 2200,
    images: [
      'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=600&h=800&fit=crop'
    ],
    category: 'cotton',
    material: '100% Cotton',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Multi', 'Blue Print', 'Green Print'],
    description: 'Stylish printed cotton Panjabi with modern floral patterns. Comfortable for daily wear.',
    careInstructions: 'Machine wash cold, hang dry',
    inStock: true,
    rating: 4.4,
    reviewCount: 15
  }
];

export const testimonials = [
  {
    id: '1',
    name: 'Ahmed Rahman',
    text: 'Excellent quality Panjabis! The fabric is premium and the fit is perfect. Highly recommend!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
  },
  {
    id: '2',
    name: 'Karim Ali',
    text: 'Beautiful collection of traditional wear. Fast delivery and great customer service.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
  },
  {
    id: '3',
    name: 'Rashid Hassan',
    text: 'Love the silk collection! Perfect for special occasions. Will definitely order again.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face'
  }
];
