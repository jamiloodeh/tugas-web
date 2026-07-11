import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { useAuthStore } from '../../store/useAuthStore';
import { Button } from '../../components/ui/Button';
import api from '../../lib/axios';
import { useState } from 'react';

export default function CartPage() {
  const { items, updateQuantity, removeItem, getTotal, clearCart } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const subtotal = getTotal();
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      navigate('/login?redirect=/cart');
      return;
    }

    setIsCheckingOut(true);
    try {
      const response = await api.post('/orders', {
        items: items.map(i => ({ productId: i.productId, quantity: i.quantity, price: i.price })),
        totalAmount: total,
        paymentMethod: 'TRANSFER', // Mock payment method
        orderType: 'ONLINE'
      });

      if (response.data.success) {
        clearCart();
        alert('Order placed successfully!');
        navigate('/profile'); // Could navigate to order success page
      }
    } catch (error) {
      console.error('Checkout failed', error);
      alert('Checkout failed. Please try again.');
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 max-w-4xl text-center">
        <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShoppingBag className="w-10 h-10 text-slate-400" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Your cart is empty</h2>
        <p className="text-slate-500 mb-8 max-w-md mx-auto">Looks like you haven't added anything to your cart yet. Discover our latest collections.</p>
        <Link to="/products">
          <Button size="lg" className="px-8">Start Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-8">Shopping Cart</h1>
      
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Cart Items */}
        <div className="flex-1 space-y-6">
          <div className="hidden md:grid grid-cols-12 text-sm font-medium text-slate-500 border-b border-slate-200 pb-4">
            <div className="col-span-6">Product</div>
            <div className="col-span-2 text-center">Quantity</div>
            <div className="col-span-2 text-right">Price</div>
            <div className="col-span-2 text-right">Total</div>
          </div>
          
          {items.map((item) => (
            <div key={item.id} className="flex flex-col md:grid md:grid-cols-12 gap-4 items-center border-b border-slate-200 pb-6">
              <div className="col-span-6 flex gap-4 w-full">
                <div className="w-24 h-24 bg-slate-100 rounded-md overflow-hidden shrink-0">
                  {item.image ? (
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center"><ShoppingBag className="text-slate-300 w-8 h-8"/></div>
                  )}
                </div>
                <div className="flex flex-col justify-center">
                  <Link to={`/products/${item.productId}`} className="font-medium text-slate-900 hover:text-blue-600 transition-colors">
                    {item.name}
                  </Link>
                  <p className="text-sm text-slate-500 mt-1">
                    {item.color && `Color: ${item.color}`} {item.color && item.size && '|'} {item.size && `Size: ${item.size}`}
                  </p>
                  <button onClick={() => removeItem(item.id)} className="text-sm text-red-500 hover:text-red-700 flex items-center gap-1 mt-2 md:hidden">
                    <Trash2 className="w-3 h-3" /> Remove
                  </button>
                </div>
              </div>
              
              <div className="col-span-2 flex justify-center w-full md:w-auto">
                <div className="flex items-center border border-slate-200 rounded-md">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 hover:bg-slate-50 text-slate-600">
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-medium">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 hover:bg-slate-50 text-slate-600">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="col-span-2 text-right text-slate-600 hidden md:block">
                ${item.price.toFixed(2)}
              </div>
              
              <div className="col-span-2 text-right font-medium text-slate-900 flex justify-between md:block w-full md:w-auto">
                <span className="md:hidden text-slate-500">Total:</span>
                ${(item.price * item.quantity).toFixed(2)}
              </div>
              
              <div className="absolute right-4 hidden md:block">
                <button onClick={() => removeItem(item.id)} className="text-slate-400 hover:text-red-500 p-2">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-96 shrink-0">
          <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 sticky top-24">
            <h2 className="text-lg font-bold text-slate-900 mb-6">Order Summary</h2>
            
            <div className="space-y-4 text-sm mb-6">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-medium text-slate-900">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Tax (10%)</span>
                <span className="font-medium text-slate-900">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span className="font-medium text-slate-900">Calculated at checkout</span>
              </div>
              <div className="pt-4 border-t border-slate-200 flex justify-between">
                <span className="text-base font-bold text-slate-900">Estimated Total</span>
                <span className="text-base font-bold text-slate-900">${total.toFixed(2)}</span>
              </div>
            </div>

            <Button 
              className="w-full gap-2 py-6 text-base" 
              onClick={handleCheckout}
              disabled={isCheckingOut}
            >
              {isCheckingOut ? 'Processing...' : isAuthenticated ? 'Proceed to Checkout' : 'Login to Checkout'}
              <ArrowRight className="w-4 h-4" />
            </Button>
            
            {!isAuthenticated && (
              <p className="text-xs text-center text-slate-500 mt-4">
                You need to log in to complete your purchase.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
