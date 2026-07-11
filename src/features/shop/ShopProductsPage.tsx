import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import api from '../../lib/axios';
import { Button } from '../../components/ui/Button';

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  category: { name: string };
  images: { url: string }[];
}

export default function ShopProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await api.get('/products');
      if (response.data.success) {
        setProducts(response.data.data);
      }
    } catch (error) {
      console.error('Failed to fetch products', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">All Products</h1>
          <p className="mt-2 text-slate-500">Discover our latest collection of premium clothing.</p>
        </div>
        {/* Filters placeholder */}
        <div className="flex gap-2">
          <select className="border border-slate-200 rounded-md px-3 py-2 text-sm bg-white">
            <option>Sort by: Featured</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Newest Arrivals</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="group relative">
              <div className="aspect-h-4 aspect-w-3 bg-slate-100 rounded-lg overflow-hidden h-80">
                <div className="w-full h-full bg-slate-200 animate-pulse"></div>
              </div>
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-24 text-slate-500">
          <ShoppingBag className="w-12 h-12 mx-auto text-slate-300 mb-4" />
          <h3 className="text-lg font-medium text-slate-900">No products found</h3>
          <p>We are currently restocking our inventory.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <Link key={product.id} to={`/products/${product.slug}`} className="group relative block">
              <div className="aspect-h-4 aspect-w-3 bg-slate-100 rounded-lg overflow-hidden h-80 mb-4 relative">
                {product.images?.[0] ? (
                  <img 
                    src={product.images[0].url} 
                    alt={product.name} 
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-300">
                    <ShoppingBag className="w-12 h-12" />
                  </div>
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Button variant="outline" className="bg-white/90 text-slate-900 hover:bg-white border-none">
                    View Details
                  </Button>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-sm font-medium text-slate-900 group-hover:text-blue-600 transition-colors">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">{product.category?.name}</p>
                </div>
                <p className="text-sm font-medium text-slate-900">${product.price.toFixed(2)}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
