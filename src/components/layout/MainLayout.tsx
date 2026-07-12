import React, { useEffect, useState, useRef } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, LogIn, User, LogOut, ShoppingCart, Search, Heart, Bell, Menu, X, ChevronDown } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { useCartStore } from '../../store/useCartStore';
import { Button } from '../ui/Button';
import api from '../../lib/axios';

export default function MainLayout() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const { items, fetchCart } = useCartStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const searchRef = useRef<HTMLFormElement>(null);
  
  const navigate = useNavigate();
  
  const cartItemCount = items.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    fetchCart();
  }, [fetchCart, isAuthenticated]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (searchQuery.trim().length > 2) {
        setIsSearching(true);
        try {
          const res = await api.get(`/products?search=${encodeURIComponent(searchQuery)}&limit=5`);
          if (res.data.success) {
            setSearchResults(res.data.data);
            setShowSearchDropdown(true);
          }
        } catch (error) {
          console.error('Search error', error);
        } finally {
          setIsSearching(false);
        }
      } else {
        setSearchResults([]);
        setShowSearchDropdown(false);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [searchRef]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowSearchDropdown(false);
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col">
      {/* Top Bar - Notification / Promos */}
      <div className="bg-slate-900 text-white py-1.5 px-4 text-xs font-medium text-center">
        Free shipping on all orders over Rp 500.000. <span className="underline cursor-pointer font-semibold ml-1">Shop Now</span>
      </div>

      {/* Main Sticky Navbar */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="h-16 flex items-center justify-between gap-4 lg:gap-8">
            
            {/* Logo */}
            <div className="flex items-center gap-3">
              <button 
                className="lg:hidden p-1 text-slate-600 hover:text-blue-600"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              <Link to="/" className="flex items-center gap-2 font-bold text-xl lg:text-2xl tracking-tight shrink-0">
                <ShoppingBag className="w-7 h-7 text-blue-600" />
                <span>Luxe<span className="text-blue-600">Store</span></span>
              </Link>
            </div>

            {/* Desktop Navigation & Search */}
            <div className="hidden lg:flex items-center flex-1 gap-6">
              <div className="group relative">
                <button className="flex items-center gap-1 font-medium hover:text-blue-600 transition-colors py-5">
                  Categories <ChevronDown className="w-4 h-4" />
                </button>
                <div className="absolute top-full left-0 bg-white shadow-xl border border-slate-100 rounded-b-lg w-48 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <Link to="/shop?category=Pakaian Pria" className="block px-4 py-2 hover:bg-slate-50 text-sm">Men's Clothing</Link>
                  <Link to="/shop?category=Pakaian Wanita" className="block px-4 py-2 hover:bg-slate-50 text-sm">Women's Clothing</Link>
                  <Link to="/shop?category=Aksesoris" className="block px-4 py-2 hover:bg-slate-50 text-sm">Accessories</Link>
                </div>
              </div>
              <Link to="/shop" className="font-medium hover:text-blue-600 transition-colors py-5">All Products</Link>
              <Link to="/promo" className="font-medium text-rose-600 hover:text-rose-700 transition-colors py-5">Flash Sale</Link>

              {/* Search Bar */}
              <form ref={searchRef} onSubmit={handleSearch} className="flex-1 max-w-xl ml-4 relative">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Search for products, brands and more..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => { if (searchResults.length > 0) setShowSearchDropdown(true); }}
                    className="w-full bg-slate-100 border-transparent focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-full py-2 pl-4 pr-10 text-sm transition-all"
                  />
                  <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600">
                    <Search className="w-4 h-4" />
                  </button>
                </div>

                {/* Autocomplete Dropdown */}
                {showSearchDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-xl border border-slate-100 overflow-hidden z-50">
                    {isSearching ? (
                      <div className="p-4 text-center text-sm text-slate-500">Searching...</div>
                    ) : searchResults.length > 0 ? (
                      <ul>
                        {searchResults.map((product) => (
                          <li key={product.id}>
                            <Link 
                              to={`/product/${product.slug}`}
                              onClick={() => { setShowSearchDropdown(false); setSearchQuery(''); }}
                              className="flex items-center gap-3 p-3 hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0"
                            >
                              <div className="w-10 h-10 bg-slate-100 rounded overflow-hidden shrink-0">
                                {product.images?.[0] && (
                                  <img src={product.images[0].url} alt={product.name} className="w-full h-full object-cover" />
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-slate-900 truncate">{product.name}</p>
                                <p className="text-xs text-slate-500 font-medium">Rp {(product.discountPrice || product.price).toLocaleString('id-ID')}</p>
                              </div>
                            </Link>
                          </li>
                        ))}
                        <li>
                          <button 
                            type="button"
                            onClick={handleSearch}
                            className="w-full p-3 text-sm text-blue-600 hover:bg-blue-50 text-center font-medium transition-colors"
                          >
                            View all results for "{searchQuery}"
                          </button>
                        </li>
                      </ul>
                    ) : (
                      <div className="p-4 text-center text-sm text-slate-500">No products found</div>
                    )}
                  </div>
                )}
              </form>
            </div>

            {/* Actions (Wishlist, Cart, Notifications, User) */}
            <div className="flex items-center gap-1 sm:gap-3 shrink-0">
              <Link to="/wishlist" className="hidden sm:flex relative p-2 text-slate-600 hover:text-blue-600 transition-colors rounded-full hover:bg-slate-50">
                <Heart className="w-5 h-5" />
              </Link>
              <button className="hidden sm:flex relative p-2 text-slate-600 hover:text-blue-600 transition-colors rounded-full hover:bg-slate-50">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
              </button>
              
              <Link to="/cart" className="relative p-2 text-slate-600 hover:text-blue-600 transition-colors rounded-full hover:bg-slate-50 mr-1">
                <ShoppingCart className="w-5 h-5" />
                {cartItemCount > 0 && (
                  <span className="absolute top-0 right-0 w-4 h-4 bg-blue-600 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white box-content">
                    {cartItemCount}
                  </span>
                )}
              </Link>

              <div className="w-px h-6 bg-slate-200 mx-1 hidden sm:block"></div>

              {isAuthenticated ? (
                <div className="relative group hidden sm:block">
                  <button className="flex items-center gap-2 hover:bg-slate-50 p-1.5 rounded-full pl-2 pr-3 transition-colors border border-transparent group-hover:border-slate-200">
                    <div className="w-7 h-7 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold uppercase">
                      {user?.name.charAt(0)}
                    </div>
                    <span className="text-sm font-medium max-w-[100px] truncate">{user?.name}</span>
                  </button>
                  <div className="absolute top-full right-0 mt-1 bg-white shadow-xl border border-slate-100 rounded-lg w-48 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all origin-top-right">
                    <div className="px-4 py-2 border-b border-slate-100 mb-1">
                      <p className="text-sm font-semibold truncate">{user?.name}</p>
                      <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                    </div>
                    <Link to={['OWNER', 'ADMIN', 'STAFF', 'CASHIER'].includes(user?.role || '') ? '/dashboard' : '/profile'} className="block px-4 py-2 hover:bg-slate-50 text-sm text-slate-700">
                      <User className="w-4 h-4 inline-block mr-2" />
                      Dashboard
                    </Link>
                    <button onClick={logout} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-sm text-rose-600">
                      <LogOut className="w-4 h-4 inline-block mr-2" />
                      Logout
                    </button>
                  </div>
                </div>
              ) : (
                <div className="hidden sm:flex items-center gap-2">
                  <Link to="/login">
                    <Button variant="ghost" size="sm" className="font-medium text-slate-600 hover:text-blue-600">Login</Button>
                  </Link>
                  <Link to="/register">
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-5 shadow-md shadow-blue-500/20">Sign Up</Button>
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Search - Visible only on mobile */}
          <div className="lg:hidden pb-3">
             <form onSubmit={handleSearch} className="relative">
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-100 border-transparent focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-full py-2 pl-4 pr-10 text-sm"
                />
                <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                  <Search className="w-4 h-4" />
                </button>
             </form>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 shadow-lg absolute w-full max-h-[calc(100vh-100px)] overflow-y-auto">
             <div className="px-4 py-2 space-y-1">
               <Link to="/shop" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 text-sm font-medium border-b border-slate-50">All Products</Link>
               <Link to="/shop?category=Pakaian Pria" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 text-sm font-medium border-b border-slate-50">Men's Clothing</Link>
               <Link to="/shop?category=Pakaian Wanita" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 text-sm font-medium border-b border-slate-50">Women's Clothing</Link>
               <Link to="/wishlist" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 text-sm font-medium border-b border-slate-50">My Wishlist</Link>
               
               {isAuthenticated ? (
                  <>
                    <Link to={['OWNER', 'ADMIN', 'STAFF', 'CASHIER'].includes(user?.role || '') ? '/dashboard' : '/profile'} onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 text-sm font-medium border-b border-slate-50">
                      My Account ({user?.name})
                    </Link>
                    <button onClick={() => { logout(); setIsMobileMenuOpen(false); }} className="w-full text-left px-4 py-3 text-sm font-medium text-rose-600">
                      Logout
                    </button>
                  </>
               ) : (
                 <div className="grid grid-cols-2 gap-4 p-4 mt-2">
                   <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                     <Button variant="outline" className="w-full">Login</Button>
                   </Link>
                   <Link to="/register" onClick={() => setIsMobileMenuOpen(false)}>
                     <Button className="w-full">Sign Up</Button>
                   </Link>
                 </div>
               )}
             </div>
          </div>
        )}
      </header>

      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>

      <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 mt-auto border-t border-slate-800">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
            <div className="lg:col-span-2 pr-0 lg:pr-8">
              <Link to="/" className="flex items-center gap-2 font-bold text-2xl text-white tracking-tight mb-6">
                <ShoppingBag className="w-7 h-7 text-blue-500" />
                <span>Luxe<span className="text-blue-500">Store</span></span>
              </Link>
              <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-sm">
                The modern e-commerce platform offering premium quality products, secure payments, and fast shipping right to your doorstep.
              </p>
              <div className="flex gap-4">
                {/* Social Icons Mock */}
                {['Facebook', 'Twitter', 'Instagram', 'Youtube'].map((social) => (
                  <div key={social} className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer text-white text-xs">
                    {social[0]}
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-semibold text-lg mb-4">LuxeStore</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><Link to="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
                <li><Link to="/careers" className="hover:text-blue-400 transition-colors">Careers</Link></li>
                <li><Link to="/blog" className="hover:text-blue-400 transition-colors">Blog</Link></li>
                <li><Link to="/partners" className="hover:text-blue-400 transition-colors">Partnerships</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold text-lg mb-4">Help & Support</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><Link to="/faq" className="hover:text-blue-400 transition-colors">FAQ</Link></li>
                <li><Link to="/shipping" className="hover:text-blue-400 transition-colors">Shipping & Delivery</Link></li>
                <li><Link to="/returns" className="hover:text-blue-400 transition-colors">Returns & Refunds</Link></li>
                <li><Link to="/contact" className="hover:text-blue-400 transition-colors">Contact Us</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold text-lg mb-4">Payment Methods</h4>
              <div className="grid grid-cols-3 gap-2">
                 <div className="bg-slate-800 h-10 rounded-md flex items-center justify-center text-xs font-bold text-white">QRIS</div>
                 <div className="bg-slate-800 h-10 rounded-md flex items-center justify-center text-xs font-bold text-white">BCA</div>
                 <div className="bg-slate-800 h-10 rounded-md flex items-center justify-center text-xs font-bold text-white">OVO</div>
                 <div className="bg-slate-800 h-10 rounded-md flex items-center justify-center text-xs font-bold text-white">COD</div>
                 <div className="bg-slate-800 h-10 rounded-md flex items-center justify-center text-xs font-bold text-white">GOPAY</div>
                 <div className="bg-slate-800 h-10 rounded-md flex items-center justify-center text-xs font-bold text-white">VISA</div>
              </div>
              <h4 className="text-white font-semibold text-lg mt-6 mb-4">Kurir</h4>
              <div className="flex gap-2 flex-wrap">
                 <div className="bg-slate-800 px-3 py-1.5 rounded-md text-xs font-bold text-white">JNE</div>
                 <div className="bg-slate-800 px-3 py-1.5 rounded-md text-xs font-bold text-white">J&T</div>
                 <div className="bg-slate-800 px-3 py-1.5 rounded-md text-xs font-bold text-white">SiCepat</div>
                 <div className="bg-slate-800 px-3 py-1.5 rounded-md text-xs font-bold text-white">GoSend</div>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              &copy; {new Date().getFullYear()} LuxeStore E-Commerce. All rights reserved.
            </p>
            <div className="flex gap-4 text-sm text-slate-500">
              <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
