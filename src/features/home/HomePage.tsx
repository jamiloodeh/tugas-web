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

  const [promos, setPromos] = useState<any[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        const [catRes, newRes, bestRes, flashRes, featRes, promoRes, reviewRes] = await Promise.all([
          api.get('/categories'),
          api.get('/products?sortBy=newest&limit=5'),
          api.get('/products?sortBy=bestseller&limit=8'),
          api.get('/products?flashSale=true&limit=4'),
          api.get('/products?featured=true&limit=8'),
          api.get('/promos'),
          api.get('/reviews')
        ]);

        if (catRes.data.success) {
          setCategories(catRes.data.data.slice(0, 8)); // Max 8 categories for grid
        }

        if (newRes.data.success) setNewArrivals(newRes.data.data);
        if (bestRes.data.success) setBestSellers(bestRes.data.data);
        if (flashRes.data.success) setFlashSale(flashRes.data.data);
        if (featRes.data.success) setFeaturedProducts(featRes.data.data);
        if (promoRes.data.success) setPromos(promoRes.data.data);
        if (reviewRes.data.success) setReviews(reviewRes.data.data);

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
              <h4 className="font-bold text-sm md:text-base text-slate-900">Produk Original</h4>
              <p className="text-xs text-slate-500 mt-1 hidden md:block">100% genuine guaranteed</p>
            </div>
            <div className="flex flex-col items-center justify-center px-4">
              <Truck className="w-8 h-8 text-blue-600 mb-3" />
              <h4 className="font-bold text-sm md:text-base text-slate-900">Pengiriman Cepat</h4>
              <p className="text-xs text-slate-500 mt-1 hidden md:block">Same day delivery</p>
            </div>
            <div className="flex flex-col items-center justify-center px-4">
              <ShieldCheck className="w-8 h-8 text-blue-600 mb-3" />
              <h4 className="font-bold text-sm md:text-base text-slate-900">Pembayaran Aman</h4>
              <p className="text-xs text-slate-500 mt-1 hidden md:block">Multiple payment options</p>
            </div>
            <div className="flex flex-col items-center justify-center px-4">
              <RefreshCw className="w-8 h-8 text-blue-600 mb-3" />
              <h4 className="font-bold text-sm md:text-base text-slate-900">Garansi Pengembalian</h4>
              <p className="text-xs text-slate-500 mt-1 hidden md:block">30 days return policy</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Category Section */}
      <section className="py-16 container mx-auto px-4 max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Belanja Berdasarkan Kategori</h2>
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
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Produk Terbaru</h2>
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

      {/* 6. Featured Product */}
      <section className="py-16 container mx-auto px-4 max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Produk Unggulan</h2>
          <Link to="/shop?featured=true" className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1">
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
            {featuredProducts.slice(0, 5).map((product) => (
              <ProductCard key={`feat-${product.id}`} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* 9. Promo Banner */}
      <section className="py-8 container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {promos.length > 0 ? (
            promos.slice(0, 2).map((promo, idx) => (
              <div key={promo.id} className="relative rounded-2xl overflow-hidden aspect-[21/9] md:aspect-[16/7] group">
                <img src={promo.imageUrl} alt={promo.title} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700" />
                <div className={`absolute inset-0 flex items-center ${idx % 2 === 0 ? 'bg-gradient-to-r from-black/70 to-transparent' : 'bg-gradient-to-r from-blue-900/80 to-transparent'}`}>
                  <div className="p-8 md:p-12 text-white max-w-sm">
                    <h3 className="text-2xl md:text-3xl font-bold mb-2">{promo.title}</h3>
                    {promo.subtitle && <p className="mb-6 opacity-90">{promo.subtitle}</p>}
                    <Link to={promo.linkUrl || "/shop"}>
                      <Button className={idx % 2 === 0 ? "bg-white text-slate-900 hover:bg-slate-100 rounded-full px-6" : "bg-blue-600 text-white hover:bg-blue-700 rounded-full px-6 border-0"}>
                        {idx % 2 === 0 ? "Shop Collection" : "Discover"}
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-12 text-center text-slate-400">
              No promotions available at the moment.
            </div>
          )}
        </div>
      </section>

      {/* 7. Best Seller */}
      <section className="py-16 bg-white border-y border-slate-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-4">Produk Terlaris</h2>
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
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 hover:opacity-100 transition-all duration-500">
          <img src="https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg" alt="Adidas" className="h-8 md:h-10 object-contain grayscale hover:grayscale-0 transition-all" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg" alt="Nike" className="h-6 md:h-8 object-contain grayscale hover:grayscale-0 transition-all" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/f/fd/Zara_Logo.svg" alt="Zara" className="h-6 md:h-8 object-contain grayscale hover:grayscale-0 transition-all" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/H%26M-Logo.svg" alt="H&M" className="h-6 md:h-8 object-contain grayscale hover:grayscale-0 transition-all" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/9/92/UNIQLO_logo.svg" alt="Uniqlo" className="h-8 md:h-12 object-contain grayscale hover:grayscale-0 transition-all" />
        </div>
      </section>

      {/* 12. Customer Review */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-4">What Our Customers Say</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Don't just take our word for it.</p>
          </div>
          
          {loading ? (
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               {[...Array(3)].map((_, i) => (
                 <div key={i} className="animate-pulse bg-slate-800 rounded-2xl p-8 h-64"></div>
               ))}
             </div>
          ) : reviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {reviews.map((review) => (
                <div key={review.id} className="bg-slate-800 rounded-2xl p-8 relative">
                  <Star className="absolute top-8 right-8 text-slate-700 w-12 h-12 opacity-20" />
                  <div className="flex items-center gap-1 mb-4 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-5 h-5 ${i < review.rating ? 'fill-current' : 'text-slate-600'}`} />
                    ))}
                  </div>
                  <p className="text-slate-300 italic mb-6 leading-relaxed line-clamp-3">
                    "{review.comment}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-slate-700 flex items-center justify-center overflow-hidden font-bold text-lg">
                      {review.user?.avatar ? <img src={review.user.avatar} alt={review.user.name} className="w-full h-full object-cover" /> : review.user?.name?.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold line-clamp-1">{review.user?.name || 'Anonymous User'}</h4>
                      <p className="text-xs text-slate-400">Verified Buyer</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-slate-400 py-12 bg-slate-800/50 rounded-2xl border border-slate-800">
              <Star className="w-12 h-12 mx-auto mb-4 text-slate-600" />
              <p>No reviews yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* 13. Newsletter */}
      <section className="py-20 bg-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        <div className="container mx-auto px-4 max-w-3xl text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">Berlangganan Newsletter</h2>
          <p className="text-blue-100 mb-8 text-lg">Dapatkan update terbaru tentang produk terbaru, flash sale, dan penawaran eksklusif.</p>
          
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
