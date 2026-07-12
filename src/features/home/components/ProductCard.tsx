import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star, ShoppingCart, Eye } from 'lucide-react';
import { useCartStore } from '../../../store/useCartStore';
import { useToastStore } from '../../../store/useToastStore';

interface ProductCardProps {
  product: any;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCartStore();
  const { addToast } = useToastStore();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product.id, 1, null, product);
    addToast(`${product.name} has been added to your cart.`, 'success');
  };

  const discountPercent = product.discountPrice 
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100) 
    : 0;

  const isNew = new Date(product.createdAt).getTime() > Date.now() - 7 * 24 * 60 * 60 * 1000;
  
  // Mock rating and reviews count since they aren't in DB
  const rating = (4 + Math.random()).toFixed(1);
  const reviews = Math.floor(Math.random() * 500) + 10;

  return (
    <div className="group relative flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-xl transition-all duration-300">
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
        {discountPercent > 0 && (
          <span className="bg-rose-500 text-white text-[10px] font-bold uppercase tracking-wider py-1 px-2 rounded">
            -{discountPercent}%
          </span>
        )}
        {isNew && (
          <span className="bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider py-1 px-2 rounded">
            New
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      <button className="absolute top-3 right-3 z-10 p-2 bg-white/80 backdrop-blur rounded-full text-slate-400 hover:text-rose-500 hover:bg-white transition-all opacity-0 group-hover:opacity-100 -translate-y-2 group-hover:translate-y-0">
        <Heart className="w-4 h-4" />
      </button>

      {/* Image */}
      <Link to={`/product/${product.slug}`} className="relative aspect-[4/5] overflow-hidden bg-slate-100 block">
        <img
          src={product.images?.[0]?.url || 'https://via.placeholder.com/400x500?text=No+Image'}
          alt={product.name}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        
        {/* Quick View & Add to Cart Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-gradient-to-t from-black/60 to-transparent flex flex-col gap-2">
          <div className="flex gap-2">
            <button 
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="flex-1 bg-white text-slate-900 hover:bg-slate-100 disabled:opacity-50 disabled:hover:bg-white py-2 rounded-lg text-xs font-bold transition-colors flex justify-center items-center gap-1 shadow-sm"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              {product.stock === 0 ? 'Habis' : '+ Keranjang'}
            </button>
            <Link 
              to={`/product/${product.slug}`}
              className="w-8 bg-white/90 hover:bg-white text-slate-900 rounded-lg flex items-center justify-center transition-colors shadow-sm"
              title="Quick View"
            >
              <Eye className="w-4 h-4" />
            </Link>
          </div>
          <button 
            onClick={(e) => {
              handleAddToCart(e);
              // In a real app we'd navigate to checkout immediately
              window.location.href = '/checkout';
            }}
            disabled={product.stock === 0}
            className="w-full bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:hover:bg-blue-600 py-2 rounded-lg text-xs font-bold transition-colors shadow-sm"
          >
            Beli Sekarang
          </button>
        </div>
      </Link>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <div className="mb-2">
          {product.category && (
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-1 block">
              {product.category.name}
            </span>
          )}
          <Link to={`/product/${product.slug}`}>
            <h3 className="font-semibold text-slate-900 line-clamp-2 hover:text-blue-600 transition-colors">
              {product.name}
            </h3>
          </Link>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="text-xs font-bold text-slate-700">{rating}</span>
          <span className="text-xs text-slate-400">({reviews})</span>
        </div>

        <div className="mt-auto flex items-end justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-900">
                Rp {(product.discountPrice || product.price).toLocaleString('id-ID')}
              </span>
            </div>
            {product.discountPrice && (
              <span className="text-xs text-slate-400 line-through">
                Rp {product.price.toLocaleString('id-ID')}
              </span>
            )}
          </div>
          
          <div className="text-xs font-medium px-2 py-1 bg-slate-100 rounded text-slate-600">
            Stock: {product.stock}
          </div>
        </div>
      </div>
    </div>
  );
}
