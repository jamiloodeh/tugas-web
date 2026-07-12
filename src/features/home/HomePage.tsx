import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight, Truck, ShieldCheck, RefreshCw, Award, Star } from 'lucide-react';
import api from '../../lib/axios';
import { ProductCard } from './components/ProductCard';
import { Button } from '../../components/ui/Button';

// Utility for simple class names
const cn = (...classes: string[]) => classes.filter(Boolean).join(' ');

export default function HomePage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const [newArrivals, setNewArrivals] = useState<any[]>([]);
  const [flashSale, setFlashSale] = useState<any[]>([]);
  const [bestSellers, setBestSellers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [heroIndex, setHeroIndex] = useState(0);

  const heroSlides = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=2070",
      title: "Summer Collection 2026",
      subtitle: "Discover the latest trends in fashion with our new arrivals.",
      cta: "Shop Now",
      link: "/shop?category=summer"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=2071",
      title: "Minimalist Essentials",
      subtitle: "Elevate your everyday look with our premium basics.",
      cta: "Explore",
      link: "/shop?category=essentials"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=2070",
      title: "Flash Sale up to 70%",
      subtitle: "Limited time offer on selected premium items.",
      cta: "Grab the Deal",
      link: "/promo"
    }
  ];

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        const [catRes, prodRes] = await Promise.all([
          api.get('/categories'),
          api.get('/products?limit=24') // Fetch more products to distribute
        ]);

        if (catRes.data.success) {
          setCategories(catRes.data.data.slice(0, 8)); // Max 8 categories for grid
        }

        if (prodRes.data.success) {
          const allProducts = prodRes.data.data;
          
          // Distribute products into sections (mock logic based on real data)
          setNewArrivals(allProducts.slice(0, 8));
          setFeaturedProducts(allProducts.slice(8, 16));
          setBestSellers(allProducts.slice(4, 12));
          
          // Flash sale: products with discounts, or just slice
          const withDiscount = allProducts.filter((p: any) => p.discountPrice !== null);
          setFlashSale(withDiscount.length > 0 ? withDiscount.slice(0, 4) : allProducts.slice(0, 4));
        }
      } catch (error) {
        console.error("Failed to fetch home data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  // Auto slide hero
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  return (
    <div className="w-full bg-slate-50 overflow-hidden">
      
      {/* 2. Hero Carousel */}
      <section className="relative w-full h-[50vh] md:h-[70vh] lg:h-[85vh] bg-slate-900 overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div 
            key={slide.id}
            className={cn(
              "absolute inset-0 transition-opacity duration-1000",
              index === heroIndex ? "opacity-100 z-10" : "opacity-0 z-0"
            )}
          >
            <div className="absolute inset-0 bg-black/40 z-10"></div> {/* Overlay */}
            <img 
              src={slide.image} 
              alt={slide.title} 
              className="object-cover w-full h-full transform scale-105"
            />
            <div className="absolute inset-0 z-20 flex items-center justify-center">
              <div className="text-center px-4 max-w-3xl">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 tracking-tight">
                  {slide.title}
                </h1>
                <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-xl mx-auto">
                  {slide.subtitle}
                </p>
                <div>
                  <Link to={slide.link}>
                    <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100 rounded-full px-8 py-6 text-lg font-bold">
                      {slide.cta}
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
        {/* Carousel Indicators */}
        <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center gap-2">
          {heroSlides.map((_, index) => (
            <button 
              key={index}
              onClick={() => setHeroIndex(index)}
              className={cn(
                "w-2.5 h-2.5 rounded-full transition-all",
                index === heroIndex ? "bg-white w-8" : "bg-white/50"
              )}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* 11. Why Choose Us (Features) */}
      <section className="bg-white py-10 border-b border-slate-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-x divide-slate-100">
            <div className="flex flex-col items-center justify-center px-4">
              <Award className="w-8 h-8 text-blue-600 mb-3" />
              <h4 className="font-bold text-sm md:text-base text-slate-900">Original Product</h4>
              <p className="text-xs text-slate-500 mt-1 hidden md:block">100% genuine guaranteed</p>
            </div>
            <div className="flex flex-col items-center justify-center px-4">
              <Truck className="w-8 h-8 text-blue-600 mb-3" />
              <h4 className="font-bold text-sm md:text-base text-slate-900">Fast Shipping</h4>
              <p className="text-xs text-slate-500 mt-1 hidden md:block">Same day delivery</p>
            </div>
            <div className="flex flex-col items-center justify-center px-4">
              <ShieldCheck className="w-8 h-8 text-blue-600 mb-3" />
              <h4 className="font-bold text-sm md:text-base text-slate-900">Secure Payment</h4>
              <p className="text-xs text-slate-500 mt-1 hidden md:block">Multiple payment options</p>
            </div>
            <div className="flex flex-col items-center justify-center px-4">
              <RefreshCw className="w-8 h-8 text-blue-600 mb-3" />
              <h4 className="font-bold text-sm md:text-base text-slate-900">Easy Return</h4>
              <p className="text-xs text-slate-500 mt-1 hidden md:block">30 days return policy</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Category Section */}
      <section className="py-16 container mx-auto px-4 max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Shop by Category</h2>
          <Link to="/categories" className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1">
            View All <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse bg-white rounded-2xl aspect-square border border-slate-100 flex flex-col items-center justify-center gap-3">
                <div className="w-12 h-12 bg-slate-200 rounded-full"></div>
                <div className="w-16 h-3 bg-slate-200 rounded"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {categories.map((category) => (
              <Link 
                key={category.id} 
                to={`/shop?category=${encodeURIComponent(category.name)}`}
                className="group bg-white rounded-2xl aspect-square border border-slate-100 flex flex-col items-center justify-center gap-3 hover:border-blue-500 hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                {/* Fallback mock icons based on name */}
                <div className="w-14 h-14 bg-slate-50 rounded-full flex items-center justify-center text-xl group-hover:bg-blue-50 transition-colors">
                  {category.name.toLowerCase().includes('pria') || category.name.toLowerCase().includes('men') ? '👔' : 
                   category.name.toLowerCase().includes('wanita') || category.name.toLowerCase().includes('women') ? '👗' : 
                   category.name.toLowerCase().includes('sepatu') ? '👟' : 
                   category.name.toLowerCase().includes('tas') ? '👜' : 
                   category.name.toLowerCase().includes('aksesori') ? '⌚' : '🛍️'}
                </div>
                <div className="text-center">
                  <h3 className="font-bold text-sm text-slate-800">{category.name}</h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">{category._count?.products || Math.floor(Math.random() * 100) + 10} Products</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* 4. Flash Sale Section */}
      <section className="bg-gradient-to-r from-rose-600 to-orange-500 py-16">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div className="text-white">
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-3xl font-bold tracking-tight">Flash Sale</h2>
                <span className="bg-white text-rose-600 text-xs font-bold px-2 py-1 rounded animate-pulse">LIVE</span>
              </div>
              <p className="text-rose-100">Hurry up! Special offers end in:</p>
            </div>
            
            {/* Countdown Mock */}
            <div className="flex items-center gap-2 text-center text-white">
              <div className="bg-white/20 backdrop-blur rounded-lg p-2 min-w-[60px]">
                <div className="text-2xl font-bold">12</div>
                <div className="text-[10px] uppercase tracking-wider">Hours</div>
              </div>
              <span className="text-2xl font-bold">:</span>
              <div className="bg-white/20 backdrop-blur rounded-lg p-2 min-w-[60px]">
                <div className="text-2xl font-bold">45</div>
                <div className="text-[10px] uppercase tracking-wider">Mins</div>
              </div>
              <span className="text-2xl font-bold">:</span>
              <div className="bg-white/20 backdrop-blur rounded-lg p-2 min-w-[60px]">
                <div className="text-2xl font-bold">30</div>
                <div className="text-[10px] uppercase tracking-wider">Secs</div>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="animate-pulse bg-white/20 rounded-2xl aspect-[4/5]"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {flashSale.map((product) => (
                <ProductCard key={`flash-${product.id}`} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. New Arrival */}
      <section className="py-16 container mx-auto px-4 max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">New Arrivals</h2>
          <Link to="/shop?sort=newest" className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1">
            View All <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        
        {loading ? (
           <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
             {[...Array(5)].map((_, i) => (
               <div key={i} className="animate-pulse bg-white border border-slate-100 rounded-2xl aspect-[4/5]"></div>
             ))}
           </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {newArrivals.slice(0, 5).map((product) => (
              <ProductCard key={`new-${product.id}`} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* 9. Promo Banner */}
      <section className="py-8 container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative rounded-2xl overflow-hidden aspect-[21/9] md:aspect-[16/7] group">
            <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1470" alt="Promo" className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex items-center">
              <div className="p-8 md:p-12 text-white max-w-sm">
                <h3 className="text-2xl md:text-3xl font-bold mb-2">Winter Collection</h3>
                <p className="mb-6 opacity-90">Up to 40% off on all winter wear.</p>
                <Link to="/shop">
                  <Button className="bg-white text-slate-900 hover:bg-slate-100 rounded-full px-6">Shop Collection</Button>
                </Link>
              </div>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden aspect-[21/9] md:aspect-[16/7] group">
            <img src="https://images.unsplash.com/photo-1523381294911-8d3cead13475?auto=format&fit=crop&q=80&w=1470" alt="Promo" className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-transparent flex items-center">
              <div className="p-8 md:p-12 text-white max-w-sm">
                <h3 className="text-2xl md:text-3xl font-bold mb-2">Basic Essentials</h3>
                <p className="mb-6 opacity-90">Buy 2 Get 1 Free on basic tees.</p>
                <Link to="/shop">
                  <Button className="bg-blue-600 text-white hover:bg-blue-700 rounded-full px-6 border-0">Discover</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Best Seller */}
      <section className="py-16 bg-white border-y border-slate-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-4">Best Sellers</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Discover our most popular products chosen by our customers.</p>
          </div>
          
          {loading ? (
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
               {[...Array(8)].map((_, i) => (
                 <div key={i} className="animate-pulse bg-slate-50 border border-slate-100 rounded-2xl aspect-[4/5]"></div>
               ))}
             </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {bestSellers.map((product) => (
                <ProductCard key={`best-${product.id}`} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 10. Brand Section */}
      <section className="py-16 container mx-auto px-4 max-w-7xl">
        <h2 className="text-center text-sm font-bold text-slate-400 uppercase tracking-widest mb-8">Trusted by Premium Brands</h2>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {/* Mock Brand Logos using text for simplicity */}
          <div className="text-2xl font-black tracking-tighter">NIKE</div>
          <div className="text-2xl font-serif italic">Zara</div>
          <div className="text-2xl font-black uppercase tracking-widest">H&M</div>
          <div className="text-2xl font-bold uppercase tracking-wider text-red-600">Uniqlo</div>
          <div className="text-2xl font-black uppercase tracking-tight">ADIDAS</div>
          <div className="text-2xl font-bold italic tracking-tighter">Puma</div>
        </div>
      </section>

      {/* 12. Customer Review */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-4">What Our Customers Say</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Don't just take our word for it.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-slate-800 rounded-2xl p-8 relative">
                <Star className="absolute top-8 right-8 text-slate-700 w-12 h-12 opacity-20" />
                <div className="flex items-center gap-1 mb-4 text-amber-400">
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                </div>
                <p className="text-slate-300 italic mb-6 leading-relaxed">
                  "The quality of the clothes is simply outstanding. Fast delivery and the packaging is very premium. Highly recommend LuxeStore for anyone looking for modern fashion."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-slate-700 flex items-center justify-center font-bold text-lg">
                    {String.fromCharCode(64 + i)}
                  </div>
                  <div>
                    <h4 className="font-bold">Customer Name {i}</h4>
                    <p className="text-xs text-slate-400">Verified Buyer</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Newsletter */}
      <section className="py-20 bg-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        <div className="container mx-auto px-4 max-w-3xl text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">Subscribe to our Newsletter</h2>
          <p className="text-blue-100 mb-8 text-lg">Get the latest updates on new arrivals, flash sales, and exclusive offers.</p>
          
          <form className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-1 bg-white border-0 focus:ring-4 focus:ring-blue-400/30 rounded-full px-6 py-4 outline-none text-slate-900 font-medium"
              required
            />
            <Button size="lg" className="bg-slate-900 text-white hover:bg-slate-800 rounded-full px-8 py-4 h-auto shadow-lg flex items-center justify-center gap-2">
              Subscribe <ArrowRight className="w-4 h-4" />
            </Button>
          </form>
          <p className="text-xs text-blue-200 mt-4">By subscribing, you agree to our Privacy Policy and Terms of Service.</p>
        </div>
      </section>

    </div>
  );
}
