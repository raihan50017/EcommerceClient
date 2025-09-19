
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Truck, Shield, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import ProductCard from '@/components/ProductCard';

// Mock data for featured products
const featuredProducts = [
  {
    id: '1',
    name: 'Premium Cotton Panjabi',
    price: 2500,
    originalPrice: 3000,
    images: ['/placeholder.svg'],
    category: 'Traditional',
    material: 'Premium Cotton',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['White', 'Cream', 'Light Blue'],
    description: 'Elegant premium cotton panjabi perfect for special occasions',
    careInstructions: 'Hand wash or gentle machine wash',
    inStock: true,
    rating: 4.8,
    reviewCount: 124,
    isNew: true,
    isFeatured: true,
  },
  {
    id: '2',
    name: 'Silk Embroidered Panjabi',
    price: 4500,
    originalPrice: 5500,
    images: ['/placeholder.svg'],
    category: 'Premium',
    material: 'Pure Silk',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Gold', 'Maroon', 'Navy'],
    description: 'Luxurious silk panjabi with intricate embroidery',
    careInstructions: 'Dry clean only',
    inStock: true,
    rating: 4.9,
    reviewCount: 87,
    isNew: false,
    isFeatured: true,
  },
  {
    id: '3',
    name: 'Casual Cotton Panjabi',
    price: 1800,
    images: ['/placeholder.svg'],
    category: 'Casual',
    material: 'Cotton',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Blue', 'Gray'],
    description: 'Comfortable cotton panjabi for everyday wear',
    careInstructions: 'Machine washable',
    inStock: true,
    rating: 4.5,
    reviewCount: 203,
    isNew: false,
    isFeatured: true,
  },
  {
    id: '4',
    name: 'Festive Panjabi Set',
    price: 3200,
    originalPrice: 3800,
    images: ['/placeholder.svg'],
    category: 'Festive',
    material: 'Cotton Blend',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['White', 'Cream', 'Light Pink'],
    description: 'Complete festive panjabi set with matching accessories',
    careInstructions: 'Hand wash recommended',
    inStock: true,
    rating: 4.7,
    reviewCount: 156,
    isNew: true,
    isFeatured: true,
  },
];

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-amber-50 to-orange-50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Premium
                <span className="text-amber-600"> Panjabi</span>
                <br />
                Collection
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Discover our exquisite collection of traditional Panjabis crafted with premium materials and authentic designs. Perfect for every occasion.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white" asChild>
                  <Link to="/products">
                    Shop Collection
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/products">View Catalog</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center">
                <img
                  src="/placeholder.svg"
                  alt="Featured Panjabi"
                  className="w-80 h-80 object-cover rounded-lg shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Free Shipping</h3>
              <p className="text-gray-600">Free delivery on orders above ৳2000</p>
            </div>
            <div className="text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Quality Guarantee</h3>
              <p className="text-gray-600">Premium quality assured with every purchase</p>
            </div>
            <div className="text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Secure Payment</h3>
              <p className="text-gray-600">Safe and secure payment options</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Products</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our handpicked selection of premium Panjabis, crafted with attention to detail and traditional excellence.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button size="lg" variant="outline" asChild>
              <Link to="/products">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-amber-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Stay Updated</h2>
          <p className="text-amber-100 mb-8 text-lg">
            Subscribe to our newsletter for exclusive offers and new collection updates.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white focus:outline-none"
            />
            <Button className="bg-white text-amber-600 hover:bg-gray-100 px-8 py-3">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
