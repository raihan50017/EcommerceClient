
import { Link } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Product } from '@/types/product';
import { FrontendProductType } from '@/actions/product/product-action';
import useApiUrl from '@/hooks/use-ApiUrl';

interface ProductCardProps {
  product: FrontendProductType;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const discountPercentage = product.price
    ? Math.round(((product.price - 0) / product.price) * 100)
    : 0;

  const apiUrl = useApiUrl();

  return (
    <div className="group relative bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <Link to={`/product/${product.id}`}>
          <img
            src={`${apiUrl.ProductionRootUrl}/${product?.images?.length > 0 && product?.images[0]}`}
            alt={product?.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </Link>

        {/* Badges */}
        {/* <div className="absolute top-2 left-2 space-y-1">
          {product.isNew && (
            <Badge className="bg-green-500 hover:bg-green-600">New</Badge>
          )}
          {discountPercentage > 0 && (
            <Badge className="bg-red-500 hover:bg-red-600">
              -{discountPercentage}%
            </Badge>
          )}
          {!product.inStock && (
            <Badge variant="secondary">Out of Stock</Badge>
          )}
        </div> */}

        {/* Wishlist Button */}
        <Button
          variant="ghost"
          size="sm"
          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 hover:bg-white"
        >
          <Heart className="w-4 h-4" />
        </Button>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-gray-900 hover:text-amber-600 transition-colors line-clamp-2 mb-2">
            {product?.name}
          </h3>
        </Link>

        <p className="text-sm text-gray-500 mb-2">{product.colors}</p>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex items-center">
            {/* {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${i < Math.floor(product.rating)
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300'
                  }`}
              />
            ))} */}
          </div>
          {/* <span className="text-sm text-gray-500">({product.reviewCount})</span> */}
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg font-bold text-gray-900">
            ৳{product.price.toLocaleString()}
          </span>
          {/* {product.originalPrice && (
            <span className="text-sm text-gray-500 line-through">
              ৳{product.originalPrice.toLocaleString()}
            </span>
          )} */}
        </div>

        {/* Quick Add Button */}
        {/* <Button
          className="w-full bg-amber-500 hover:bg-amber-600 text-white"
          disabled={!product.inStock}
        >
          {product.inStock ? 'Quick Add' : 'Out of Stock'}
        </Button> */}
      </div>
    </div>
  );
};

export default ProductCard;
