import React, { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { Search, SlidersHorizontal, Star, ShoppingBag, Eye } from 'lucide-react';
import { products, Product } from '../../data/products';
import { useCart } from '../../hooks/useCart';
import ProductModal from './ProductModal';
import { cn } from '../../utils/cn';

export default function ProductsSection() {
  const { t, i18n } = useTranslation();
  const { addToCart } = useCart();
  const isRTL = i18n.language === 'ar';

  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const tabs = [
    { id: 'all', label: t('products.tabs.all') },
    { id: 'bestSeller', label: t('products.tabs.bestSeller') },
    { id: 'new', label: t('products.tabs.new') },
    { id: 'men', label: t('products.tabs.men') },
    { id: 'women', label: t('products.tabs.women') },
    { id: 'unisex', label: t('products.tabs.unisex') },
    { id: 'oriental', label: t('products.tabs.oriental') },
    { id: 'french', label: t('products.tabs.french') },
  ];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Tab filter
      if (activeTab === 'bestSeller' && !product.isBestSeller) return false;
      if (activeTab === 'new' && !product.isNew) return false;
      if (['men', 'women', 'unisex'].includes(activeTab) && product.gender !== activeTab) return false;
      if (['oriental', 'french'].includes(activeTab) && product.category !== activeTab) return false;

      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const nameMatcher = isRTL ? product.nameAr : product.nameEn;
        if (!nameMatcher.toLowerCase().includes(query)) return false;
      }

      return true;
    });
  }, [activeTab, searchQuery, isRTL]);

  return (
    <section id="products" className="py-24 bg-luxe-bg relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Search */}
        <div className="flex flex-col md:flex-row justify-between items-end border-b border-luxury-gold/20 pb-6 mb-8 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-serif text-luxe-text mb-2">{t('nav.products')}</h2>
          </div>

          <div className="relative w-full md:w-72">
            <input 
              type="text" 
              placeholder={t('products.filters.searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-luxe-card border border-luxury-gold/20 rounded-full py-3 px-10 text-luxury-white focus:outline-none focus:border-luxury-gold transition-colors placeholder:text-luxe-muted"
            />
            <Search className={cn("absolute top-1/2 -translate-y-1/2 text-luxury-gold/50", isRTL ? "right-4" : "left-4")} size={18} />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex overflow-x-auto scrollbar-hide shrink-0 gap-2 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "whitespace-nowrap px-6 py-2 text-xs font-bold uppercase tracking-widest transition-all duration-300 rounded-full",
                activeTab === tab.id 
                  ? "bg-luxury-gold text-black shadow-[0_0_15px_rgba(212,175,55,0.4)]" 
                  : "border border-luxury-gold/20 text-luxury-white hover:bg-white/5"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-24 text-luxury-gray">
            <Search size={48} className="mx-auto mb-4 opacity-20" />
            <p className="text-lg">{t('products.empty')}</p>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            <AnimatePresence>
              {filteredProducts.map((product) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={product.id}
                  className="group bg-white/5 border border-luxury-gold/10 p-4 rounded-2xl hover:border-luxury-gold/30 transition-all flex flex-col h-full"
                >
                  <div className="relative bg-luxury-black aspect-[3/4] overflow-hidden mb-4 rounded-xl">
                    {/* Badges */}
                    <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                      {product.isNew && (
                        <span className="bg-luxury-white text-luxe-text text-xs font-bold px-3 py-1 uppercase tracking-wider">{t('products.tabs.new')}</span>
                      )}
                      {product.isBestSeller && (
                        <span className="bg-luxury-gold text-luxury-black text-xs font-bold px-3 py-1 uppercase tracking-wider">{t('products.tabs.bestSeller')}</span>
                      )}
                      {product.imageFormat && (
                        <span className="bg-black/80 text-luxury-white border border-luxury-gold/30 text-[10px] font-bold px-2 py-1 uppercase tracking-widest rounded shadow-lg backdrop-blur-sm">
                          {product.imageFormat}
                        </span>
                      )}
                    </div>

                    <img 
                      src={product.image} 
                      alt={isRTL ? product.nameAr : product.nameEn} 
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                      <button 
                        onClick={() => setSelectedProduct(product)}
                        className="bg-white text-black w-12 h-12 rounded-full flex items-center justify-center hover:bg-luxury-gold transition-colors"
                        title={t('products.details')}
                      >
                        <Eye size={20} />
                      </button>
                      <button 
                        onClick={() => addToCart(product)}
                        className="bg-luxury-gold text-black w-12 h-12 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-[0_0_15px_rgba(212,175,55,0.4)]"
                        title={t('products.addToCart')}
                      >
                        <ShoppingBag size={20} />
                      </button>
                    </div>
                  </div>

                  <div className="text-start">
                    <p className="text-luxury-gold text-[10px] uppercase tracking-widest mb-2 font-bold">
                      {t(`products.tabs.${product.category}`)} &bull; {t(`products.scentTypes.${product.scentType}`)}
                    </p>
                    <h3 className="text-lg font-serif text-luxury-white mb-2 group-hover:text-luxury-gold transition-colors font-medium">
                      {isRTL ? product.nameAr : product.nameEn}
                    </h3>
                    <div className="flex items-center gap-1 text-luxury-gold mb-2 opacity-50">
                      <Star size={12} fill="currentColor" />
                      <span className="text-xs font-medium">{product.rating}</span>
                    </div>
                    <p className="text-luxury-white/50 text-sm" dir="ltr">
                      {product.price.toLocaleString('en-US')} {t('products.sar')}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </section>
  );
}
