import { useState, useEffect } from 'react';
import { Filter, Grid, List, SortAsc } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import ProductCard from '@/components/ProductCard';
import useAxiosInstance from '@/lib/axios-instance';
import React from 'react';
import { FrontendProductType, GetAllProduct, ProductType } from '@/actions/product/product-action';



// Mock products data
const allProducts = [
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
  {
    id: '5',
    name: 'Designer Panjabi',
    price: 3800,
    originalPrice: 4200,
    images: ['/placeholder.svg'],
    category: 'Designer',
    material: 'Cotton Silk',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Navy', 'Maroon'],
    description: 'Modern designer panjabi with contemporary styling',
    careInstructions: 'Dry clean recommended',
    inStock: true,
    rating: 4.6,
    reviewCount: 92,
    isNew: false,
    isFeatured: false,
  },
  {
    id: '6',
    name: 'Traditional Kurta',
    price: 2200,
    images: ['/placeholder.svg'],
    category: 'Traditional',
    material: 'Cotton',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Cream', 'Beige'],
    description: 'Classic traditional kurta with timeless appeal',
    careInstructions: 'Machine washable',
    inStock: false,
    rating: 4.4,
    reviewCount: 167,
    isNew: false,
    isFeatured: false,
  },
];

const categories = ['All', 'Traditional', 'Premium', 'Casual', 'Festive', 'Designer'];
const materials = ['Cotton', 'Silk', 'Cotton Blend', 'Cotton Silk', 'Premium Cotton', 'Pure Silk'];
const sizes = ['S', 'M', 'L', 'XL', 'XXL'];


const Products = () => {


  const axios = useAxiosInstance();
  const [data, setData] = React.useState<ProductType[] | null>(null);

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await GetAllProduct(axios);
        setData(res?.data?.items ?? []);
      } catch (err) {
        console.error(err);
        setData([]);
      }
    };

    fetchData();
  }, []);



  function transformProducts(apiData: ProductType[]): FrontendProductType[] {
    return apiData.map((product) => {
      const variants = product.variants || [];

      const prices = variants.map((v) => v.price);
      const price = prices.length > 0 ? Math.min(...prices) : 0;
      const originalPrice = prices.length > 0 ? Math.max(...prices) : price;

      const sizes = Array.from(
        new Set(variants.map((v) => v.sizeName).filter(Boolean) as string[])
      );

      const colors = Array.from(
        new Set(variants.map((v) => v.colorName).filter(Boolean) as string[])
      );

      const images = product.images
        ?.sort((a, b) => (b.isPrimary ? 1 : 0) - (a.isPrimary ? 1 : 0))
        .map((img) => img.imageUrl) || [];

      const inStock = variants.some((v) => v.stock > 0);

      return {
        id: product.id,
        name: product.name,
        price,
        originalPrice,
        images: images.length > 0 ? images : ["/placeholder.svg"],
        category: product.categoryName || "Unknown",
        material: "Premium Cotton", 
        sizes,
        colors,
        description: product.description || "No description available",
        careInstructions: product.careInstructions || "Hand wash or gentle machine wash",
        inStock,
        rating: parseFloat((Math.random() * (5 - 4) + 4).toFixed(1)), 
        reviewCount: Math.floor(Math.random() * 200) + 50,
        isNew: Math.random() > 0.5,
        isFeatured: Math.random() > 0.5,
      };
    });
  }


  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    if (data && data.length > 0) {
      const frontProductData = transformProducts(data);
      setProducts(frontProductData);
      setFilteredProducts(frontProductData);
    }
  }, [data]);


  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 6000]);
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  const handleFilterChange = () => {
    let filtered = products.filter(product => {
      const categoryMatch = selectedCategory === 'All' || product.category === selectedCategory;
      const materialMatch = selectedMaterials.length === 0 || selectedMaterials.includes(product.material);
      const sizeMatch = selectedSizes.length === 0 || product.sizes.some(size => selectedSizes.includes(size));
      const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1];

      return categoryMatch && materialMatch && sizeMatch && priceMatch;
    });

    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      default:
        break;
    }

    setFilteredProducts(filtered);
  };

  useEffect(() => {
    handleFilterChange();
  }, [selectedCategory, selectedMaterials, selectedSizes, priceRange, sortBy, products]);


  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">All Products</h1>
            <p className="text-gray-600 mt-1">{filteredProducts.length} products found</p>
          </div>

          <div className="flex items-center gap-4">
            {/* Sort */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
              </SelectContent>
            </Select>

            {/* View Mode */}
            <div className="flex items-center border rounded-lg">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>

            {/* Filter Toggle */}
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden"
            >
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className={`lg:col-span-1 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <Card>
              <CardContent className="p-6 space-y-6">
                {/* Categories */}
                <div>
                  <h3 className="font-semibold mb-3">Categories</h3>
                  <div className="space-y-2">
                    {categories.map(category => (
                      <div key={category} className="flex items-center space-x-2">
                        <Checkbox
                          id={category}
                          checked={selectedCategory === category}
                          onCheckedChange={() => setSelectedCategory(category)}
                        />
                        <label htmlFor={category} className="text-sm">{category}</label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <h3 className="font-semibold mb-3">Price Range</h3>
                  <div className="space-y-3">
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      max={6000}
                      min={0}
                      step={100}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>৳{priceRange[0]}</span>
                      <span>৳{priceRange[1]}</span>
                    </div>
                  </div>
                </div>

                {/* Materials */}
                <div>
                  <h3 className="font-semibold mb-3">Materials</h3>
                  <div className="space-y-2">
                    {materials.map(material => (
                      <div key={material} className="flex items-center space-x-2">
                        <Checkbox
                          id={material}
                          checked={selectedMaterials.includes(material)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedMaterials([...selectedMaterials, material]);
                            } else {
                              setSelectedMaterials(selectedMaterials.filter(m => m !== material));
                            }
                          }}
                        />
                        <label htmlFor={material} className="text-sm">{material}</label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sizes */}
                <div>
                  <h3 className="font-semibold mb-3">Sizes</h3>
                  <div className="flex flex-wrap gap-2">
                    {sizes.map(size => (
                      <Button
                        key={size}
                        variant={selectedSizes.includes(size) ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => {
                          if (selectedSizes.includes(size)) {
                            setSelectedSizes(selectedSizes.filter(s => s !== size));
                          } else {
                            setSelectedSizes([...selectedSizes, size]);
                          }
                        }}
                      >
                        {size}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className={`grid gap-6 ${viewMode === 'grid'
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
              : 'grid-cols-1'
              }`}>
              {filteredProducts?.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSelectedMaterials([]);
                    setSelectedSizes([]);
                    setPriceRange([0, 6000]);
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
