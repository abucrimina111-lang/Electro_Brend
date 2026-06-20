import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  ShoppingCart, 
  Search, 
  MapPin, 
  Phone, 
  Award, 
  RefreshCw, 
  ShieldCheck, 
  Wrench, 
  FileText, 
  ChevronRight, 
  Sparkles,
  Layers,
  ThumbsUp
} from 'lucide-react';

import { Product, CartItem, Order, Category } from './types';
import { PRODUCTS, CATEGORIES, formatPrice } from './data';
import { SplashPreloader } from './components/SplashPreloader';
import { BreakerPlayground } from './components/BreakerPlayground';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';

export default function App() {
  const [showSplash, setShowSplash] = useState<boolean>(true);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [category, setCategory] = useState<Category>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [latestOrder, setLatestOrder] = useState<Order | null>(null);
  const [showOrderBanner, setShowOrderBanner] = useState<boolean>(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('electro_brend_cart');
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    } catch (e) {
      console.error("Cart loading failed", e);
    }
  }, []);

  // Save cart to localStorage
  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    try {
      localStorage.setItem('electro_brend_cart', JSON.stringify(newCart));
    } catch (e) {
      console.error("Cart saving failed", e);
    }
  };

  const handleAddToCart = (product: Product) => {
    const existing = cart.find(item => item.product.id === product.id);
    let newCart: CartItem[];
    if (existing) {
      newCart = cart.map(item => 
        item.product.id === product.id 
          ? { ...item, quantity: Math.min(product.stock, item.quantity + 1) }
          : item
      );
    } else {
      newCart = [...cart, { product, quantity: 1 }];
    }
    saveCart(newCart);
    
    // Quick micro animation trigger can go here (e.g. popping open cart drawer or a toast)
  };

  const handleAddToCartWithQty = (product: Product, qty: number) => {
    const existing = cart.find(item => item.product.id === product.id);
    let newCart: CartItem[];
    if (existing) {
      newCart = cart.map(item => 
        item.product.id === product.id 
          ? { ...item, quantity: Math.min(product.stock, item.quantity + qty) }
          : item
      );
    } else {
      newCart = [...cart, { product, quantity: qty }];
    }
    saveCart(newCart);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    const item = cart.find(i => i.product.id === productId);
    if (!item) return;
    
    const newQty = item.quantity + delta;
    let newCart: CartItem[];
    
    if (newQty <= 0) {
      newCart = cart.filter(i => i.product.id !== productId);
    } else {
      newCart = cart.map(i => 
        i.product.id === productId 
          ? { ...i, quantity: Math.min(i.product.stock, newQty) } 
          : i
      );
    }
    saveCart(newCart);
  };

  const handleRemoveItem = (productId: string) => {
    const newCart = cart.filter(i => i.product.id !== productId);
    saveCart(newCart);
  };

  const handleClearCart = () => {
    if (window.confirm("Haqiqatan ham savatni tozalashni xohlaysizmi?")) {
      saveCart([]);
    }
  };

  const handleOrderComplete = (order: Order) => {
    setLatestOrder(order);
    setShowOrderBanner(true);
    // Clear cart item states
    setCart([]);
    try {
      localStorage.removeItem('electro_brend_cart');
    } catch (e) {
      console.error(e);
    }
  };

  // Filter products by category and search query
  const filteredProducts = PRODUCTS.filter(p => {
    const matchesCategory = category === 'all' || p.category === category;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.features.some(f => f.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const cartTotalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased selection:bg-electro-blue-600 selection:text-white pb-12 font-sans relative">
      
      {/* Dynamic Background Layout: White mixed with Blue ("oqga kok mix bolsin") */}
      <div className="absolute inset-0 bg-gradient-to-b from-electro-blue-50/70 via-white to-slate-50/40 pointer-events-none" />
      
      <div className="absolute top-[10%] left-[-10%] w-[40%] h-[40%] bg-gradient-to-tr from-electro-blue-200/20 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-[40%] right-[-10%] w-[35%] h-[40%] bg-gradient-to-bl from-electro-blue-300/15 to-transparent rounded-full blur-3xl pointer-events-none" />
      
      {/* Embedded grid vector overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(14,165,233,0.012)_1.5px,_transparent_1.5px),_linear-gradient(90deg,_rgba(14,165,233,0.012)_1.5px,_transparent_1.5px)] bg-[size:40px_40px] pointer-events-none opacity-80" />

      {/* 1. ANIMATED INTRO PRELOADER & SPLASH SCREEN */}
      <AnimatePresence>
        {showSplash && (
          <SplashPreloader onComplete={() => setShowSplash(false)} />
        )}
      </AnimatePresence>

      {/* Main app body triggers after fade */}
      {!showSplash && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          {/* TOP ALERTS: NEW COMPLETED ORDER BANNER */}
          <AnimatePresence>
            {showOrderBanner && latestOrder && (
              <motion.div
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -50, opacity: 0 }}
                className="bg-emerald-600 text-white font-mono text-xs py-3 px-4 text-center flex items-center justify-center gap-2 relative z-40 shadow-md"
              >
                <Sparkles className="w-4 h-4 text-yellow-300 animate-spin" />
                <span>
                  Yangi buyurtma qabul qilindi: <strong>{latestOrder.id}</strong> ({latestOrder.customerName}). 
                  Menejer tez orada bog'lanadi!
                </span>
                <button 
                  onClick={() => setShowOrderBanner(false)}
                  className="ml-4 font-bold underline cursor-pointer hover:text-slate-200"
                >
                  Yopish
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* MAIN HEADER NAVIGATION */}
          <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/70 py-4 px-4 sm:px-6 shadow-sm select-none">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
              
              {/* BRAND LOGO MARK */}
              <div className="flex items-center gap-3 cursor-pointer" onClick={() => { setCategory('all'); setSearchQuery(''); }}>
                <div className="relative w-12 h-12 flex items-center justify-center bg-slate-900 rounded-2xl border border-electro-blue-500 shadow-md box-electric-glow">
                  <svg viewBox="0 0 200 200" className="w-8 h-8">
                    <path d="M 45,55 H 85 V 72 H 65 V 90 H 80 V 107 H 65 V 126 H 86 V 143 H 45 Z" fill="#38bdf8" />
                    <path d="M 115,55 H 145 C 158,55 163,63 163,74 C 163,82 157,89 148,93 C 159,97 165,105 165,119 C 165,133 155,143 141,143 H 115 Z M 133,71 V 91 H 141 C 147,91 149,88 149,81 C 149,74 146,71 141,71 Z M 133,107 V 127 H 143 C 149,127 151,123 151,117 C 151,111 149,107 143,107 Z" fill="#fb923c" />
                    <polygon points="110,32 104,100 124,100 90,168 96,100 76,100" fill="#facc15" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl font-display font-extrabold tracking-tight text-slate-900 leading-none">
                    ELECTRO <span className="text-electro-orange-500">BREND</span>
                  </h2>
                  <span className="text-[9px] font-mono font-bold text-electro-blue-500 tracking-widest uppercase">
                    Avtomatika va Elektr Do'koni
                  </span>
                </div>
              </div>

              {/* SEARCH FILTERS BAR */}
              <div className="flex-1 max-w-md w-full relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex.5 flex items-center justify-center pointer-events-none">
                  <Search className="w-4 h-4 text-slate-400" />
                </div>
                <input
                  type="text"
                  placeholder="MUTAI avtomat, saqlagich, smart rele qidirish..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-slate-200 bg-slate-50 hover:bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-electro-blue-500 rounded-xl text-xs transition duration-200"
                  id="search-input"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    Tozalash
                  </button>
                )}
              </div>

              {/* ACTION LINKS & CART BUTTON */}
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setIsCartOpen(true)}
                  className="group relative flex items-center gap-2 py-2 px-5 rounded-xl bg-gradient-to-r from-electro-blue-600 to-electro-blue-800 hover:from-electro-blue-550 hover:to-electro-blue-750 text-white font-semibold text-xs tracking-wider transition-all shadow-md shadow-electro-blue-100 uppercase cursor-pointer"
                  id="btn-cart-header"
                >
                  <ShoppingCart className="w-4 h-4 text-white" />
                  <span>Savat</span>
                  
                  {cartTotalCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-electro-orange-500 text-white text-[10px] font-bold font-mono px-2 py-0.5 rounded-full border-2 border-white animate-pulse">
                      {cartTotalCount}
                    </span>
                  )}
                </button>
              </div>

            </div>
          </header>

          {/* HERO BANNER BLOCK */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-6 relative overflow-hidden select-none">
            <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 border border-slate-800 shadow-xl relative overflow-hidden">
              {/* Tech vector decoration */}
              <div className="absolute right-[-100px] top-[-100px] w-96 h-96 opacity-10 bg-[radial-gradient(circle,_var(--color-electro-blue-500)_1px,_transparent_1.5px)] bg-[size:16px_16px] pointer-events-none" />
              <div className="absolute left-[40%] bottom-[-50px] w-64 h-64 opacity-25 blur-3xl bg-electro-blue-500 rounded-full pointer-events-none" />

              <div className="max-w-xl relative z-10 flex flex-col items-start">
                <span className="text-[10px] font-mono bg-electro-blue-900 border border-electro-blue-700 text-electro-blue-300 font-bold tracking-widest px-3 py-1 rounded-full uppercase mb-4 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-spin" />
                  O'ZBEKISTON BO'YLAB KAFILLIKLI YETKAZIB BERISH
                </span>
                
                <h1 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight mb-4 leading-tight">
                  Sanoat va Uy uchun <span className="text-electro-blue-400">Professional</span> Elektrotexnika!
                </h1>

                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  MUTAI brendining bevosita distribyutori — ishonchli avtomatlar, kuchlanish himoyalagichlar (SPD), 
                  saqlagichlar va aqlli uy datchiklarini arzon ulgurji narxlardan oling. Chaqmoq tezligidagi yetkazib berish va o'rnatish tizimi!
                </p>

                <div className="flex flex-wrap gap-4">
                  <a 
                    href="#breaker-test-section"
                    className="flex items-center gap-2 py-2.5 px-5 rounded-xl bg-gradient-to-r from-electro-orange-500 to-electro-orange-600 text-white text-xs font-bold tracking-widest uppercase hover:scale-103 hover:shadow-orange-700/30 shadow transition cursor-pointer"
                  >
                    <span>SIMULYATORNI SINOV QILISHLAR</span>
                    <ChevronRight className="w-4 h-4 text-white" />
                  </a>
                  
                  <div className="flex items-center gap-2 text-xs text-slate-300 bg-slate-800/60 font-mono px-4 py-2 rounded-xl border border-slate-700/50">
                    <Award className="w-4 h-4 text-yellow-400" />
                    <span>MUTAI Rasmiy Hamkori</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* INTERACTIVE MCB SIMULATOR SECTION ("boshida chaqmoq chaqsin & yuqori yuklama simulyatsiyasi") */}
          <section id="breaker-test-section" className="max-w-7xl mx-auto px-4 sm:px-6 py-6 scroll-mt-24">
            <div className="text-center md:text-left mb-6">
              <span className="text-[10px] font-mono text-electro-blue-600 font-bold uppercase tracking-widest block">
                SANOAT JАNGI — BILIM BOX
              </span>
              <h2 className="text-2xl md:text-3xl font-display font-extrabold text-slate-900">
                Avtomat va Kuchlanish Yuklama Simulyatori
              </h2>
              <p className="text-sm text-slate-500 max-w-2xl">
                Tizimning ishlash prinsipini bilib oling! Jihozlarni yoqing va xonadon avtomati yuklama limitidan oshganda qanday qilib elektr zanjirini operatesiyali asrashini o'z ko'zingiz bilan jozibali animatsiyada ko'ring.
              </p>
            </div>

            <BreakerPlayground />
          </section>

          {/* MAIN CATALOG BODY */}
          <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8" id="catalog-section">
            <div className="flex flex-col md:flex-row gap-8">
              
              {/* SIDEBAR: FILTER CATEGORIES */}
              <aside className="md:w-1/4 shrink-0">
                <div className="sticky top-28 space-y-4">
                  <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
                    <h3 className="text-xs font-mono font-bold text-slate-400 tracking-wider uppercase mb-3 flex items-center gap-2">
                      <Layers className="w-3.5 h-3.5 text-slate-500" />
                      MAHSULOT KATEGORIYALARI
                    </h3>

                    <div className="flex flex-col gap-1.5">
                      {CATEGORIES.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => setCategory(cat.id as Category)}
                          className={`w-full py-2.5 px-4 rounded-xl text-left text-xs font-semibold leading-relaxed transition-all cursor-pointer flex items-center justify-between ${
                            category === cat.id
                              ? 'bg-electro-blue-600 text-white shadow-sm'
                              : 'bg-white hover:bg-slate-50 border border-transparent text-slate-600 hover:text-slate-800'
                          }`}
                          id={`category-filter-${cat.id}`}
                        >
                          <span>{cat.label}</span>
                          {category === cat.id && (
                            <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Trust indicator banner in sidebar */}
                  <div className="bg-gradient-to-b from-slate-900 to-electro-blue-950 text-white rounded-2xl p-5 border border-slate-800 shadow-sm relative overflow-hidden">
                    <div className="absolute right-[-15px] bottom-[-15px] opacity-10">
                      <Zap className="w-20 h-20 text-electro-orange-500" />
                    </div>
                    <h4 className="text-xs font-mono font-bold text-electro-orange-400 tracking-wider uppercase mb-2">
                      Kafolatlangan Sifat
                    </h4>
                    <p className="text-[11px] text-slate-300 leading-relaxed mb-3">
                      Barcha sotilayotgan jihozlarimiz xalqaro standart va sertifikatlarga ega. Do'konimizda faqat original MUTAI moslamalari taqdim etiladi.
                    </p>
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-electro-blue-300">
                      <ShieldCheck className="w-3.5 h-3.5 text-electro-blue-400" />
                      <span>100% Original & Sinovdan o'tgan</span>
                    </div>
                  </div>
                </div>
              </aside>

              {/* PRODUCTS CATALOG GRID */}
              <div className="flex-1">
                {/* Catalog headers / item counter */}
                <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="text-lg font-display font-extrabold text-slate-800">
                      {CATEGORIES.find(c => c.id === category)?.label}
                    </h3>
                    <span className="text-[11px] font-mono font-semibold text-slate-400 block mt-0.5">
                      JAMI: {filteredProducts.length} xil qurilma topildi
                    </span>
                  </div>

                  {searchQuery && (
                    <span className="text-xs bg-electro-blue-50 text-electro-blue-700 px-3 py-1 rounded-full font-mono">
                      Qidiruv: "{searchQuery}"
                    </span>
                  )}
                </div>

                {filteredProducts.length === 0 ? (
                  <div className="bg-white border border-slate-200/80 rounded-2xl p-12 text-center shadow-sm">
                    <p className="text-slate-500 font-mono text-sm">
                      Siz qidirgan yoki tanlagan parametr bo'yicha hech qanday electrotexnika jihozi topilmadi.
                    </p>
                    <button
                      onClick={() => { setCategory('all'); setSearchQuery(''); }}
                      className="mt-4 px-4 py-2 bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200 font-semibold text-xs tracking-wide uppercase rounded-xl transition cursor-pointer"
                    >
                      Barchasini ko'rsatish
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProducts.map((prod) => (
                      <ProductCard
                        key={prod.id}
                        product={prod}
                        onAddToCart={handleAddToCart}
                        onViewDetails={(p) => setSelectedProduct(p)}
                      />
                    ))}
                  </div>
                )}
              </div>

            </div>
          </main>

          {/* WHY CHOOSE US BRAND VALUE CARDS */}
          <section className="bg-white/80 border-y border-slate-200/60 py-12 select-none">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex gap-4 items-start">
                <div className="bg-electro-blue-50 p-3.5 rounded-2xl border border-electro-blue-100 text-electro-blue-600 shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-extrabold text-slate-800 text-md">Litsenziyalangan Kafolat</h4>
                  <p className="text-xs text-slate-500 leading-relaxed mt-1">
                    Barcha sanoat va maishiy mahsulotlarimizga 1 yillik rasmiy kafolat hujjati taqdim etiladi.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-electro-blue-50 p-3.5 rounded-2xl border border-electro-blue-100 text-electro-blue-600 shrink-0">
                  <Wrench className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-extrabold text-slate-800 text-md">Mutaxassis maslahati</h4>
                  <p className="text-xs text-slate-500 leading-relaxed mt-1">
                    Uyingiz yoki korxonangiz uchun kerakli Amperlarni, fazalarni va yuklamani hisoblashda muhandislarimiz yordam beradi.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-electro-blue-50 p-3.5 rounded-2xl border border-electro-blue-100 text-electro-blue-600 shrink-0">
                  <RefreshCw className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-extrabold text-slate-800 text-md">Tezkor almashtirish</h4>
                  <p className="text-xs text-slate-500 leading-relaxed mt-1">
                    Zavod nosozliklari aniqlangan holatlarda moslamani 3 kun ichida to'liq yangisiga almashtirish kafolati faol.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* MAIN FOOTER */}
          <footer className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-6 border-t border-slate-200/60 mt-12 text-slate-500 select-none">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10 text-xs text-slate-500">
              
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 flex items-center justify-center bg-slate-900 rounded-lg border border-electro-blue-500 shadow shadow-electro-blue-100">
                    <svg viewBox="0 0 200 200" className="w-5 h-5">
                      <path d="M 45,55 H 85 V 72 H 65 V 90 H 80 V 107 H 65 V 126 H 86 V 143 H 45 Z" fill="#38bdf8" />
                      <path d="M 115,55 H 145 C 158,55 163,63 163,74 C 163,82 157,89 148,93 C 159,97 165,105 165,119 C 165,133 155,143 141,143 H 115 Z M 133,71 V 91 H 141 C 147,91 149,88 149,81 C 149,74 146,71 141,71 Z M 133,107 V 127 H 143 C 149,127 151,123 151,117 C 151,111 149,107 143,107 Z" fill="#fb923c" />
                      <polygon points="110,32 104,100 124,100 90,168 96,100 76,100" fill="#facc15" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-display font-extrabold text-slate-900">
                    ELECTRO <span className="text-electro-orange-500">BREND</span>
                  </h3>
                </div>
                <p className="leading-relaxed text-[11px]">
                  O'zbekistonda professional elektr jihozlari va avtomatlashtirish datchiklarining eng yirik ulgurji do'koni. 
                  Yorug'lik lentalari, servo stabilizatorlar va MUTAI mahsulotlari bilan yuqori darajali xavfsizlik!
                </p>
              </div>

              <div>
                <h4 className="font-mono font-bold text-slate-800 uppercase mb-3">ALOQA DOYIRASI</h4>
                <ul className="space-y-2 font-mono text-[11px]">
                  <li className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-electro-blue-600" />
                    <a href="tel:+998948690403" className="hover:text-electro-blue-600 font-semibold transition-colors">+998 (94) 869-0403</a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-electro-blue-600" />
                    <a href="tel:+998930744994" className="hover:text-electro-blue-600 font-semibold transition-colors">+998 (93) 074-4994</a>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-slate-400">Telegram:</span>
                    <a href="https://t.me/Electro_brend" target="_blank" rel="noopener noreferrer" className="text-electro-blue-600 hover:underline font-bold">@Electro_brend</a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-mono font-bold text-slate-800 uppercase mb-3">DO'KON MANZILI</h4>
                <p className="leading-relaxed mb-2 text-[11px] font-medium text-slate-700">
                  Toshkent shahri, Dombirabod qurilish bozori, Gavhar ko'chasi, 86-bino.
                </p>
                <div className="space-y-1 text-[11px] font-mono text-slate-600">
                  <span className="flex items-center gap-2 font-semibold text-electro-blue-600">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    Har kuni (9:00 - 18:00)
                  </span>
                </div>
              </div>

              <div>
                <h4 className="font-mono font-bold text-slate-800 uppercase mb-3 font-semibold">TUSHUNCHI STANDARTLAR</h4>
                <p className="leading-relaxed text-[11px]">
                  Barcha to'lovlar click yoki payme tizimi (simulyatsiya) orqali yoki tovar kelganda naqd tarzda amalga oshiriladi. Isitish tizimlari, ishonchli avtomatlar va smart datchiklar zaxirasi doimiy yangilanib turiladi.
                </p>
              </div>

            </div>

            <div className="border-t border-slate-200/60 pt-6 flex flex-col md:flex-row justify-between items-center text-[11px] font-mono gap-4">
              <span>© {new Date().getFullYear()} ELECTRO BREND. Barcha huquqlar himoyalangan.</span>
              <span className="text-slate-400 flex items-center gap-1">
                <ThumbsUp className="w-3.5 h-3.5 text-electro-blue-500" />
                Crafted in Cloud Workspace
              </span>
            </div>
          </footer>

          {/* 2. SLIDING DETAIL POPUP */}
          <AnimatePresence>
            {selectedProduct && (
              <ProductDetailModal
                product={selectedProduct}
                onClose={() => setSelectedProduct(null)}
                onAddToCartWithQty={handleAddToCartWithQty}
              />
            )}
          </AnimatePresence>

          {/* 3. SLIDING SHOPPING CART DRAWER */}
          <AnimatePresence>
            {isCartOpen && (
              <CartDrawer
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                cartItems={cart}
                onUpdateQty={handleUpdateQty}
                onRemoveItem={handleRemoveItem}
                onClearCart={handleClearCart}
                onOrderComplete={handleOrderComplete}
              />
            )}
          </AnimatePresence>

        </motion.div>
      )}

    </div>
  );
}
