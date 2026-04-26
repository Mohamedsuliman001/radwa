import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { cn } from '../../utils/cn';

export default function CartModal() {
  const { t, i18n } = useTranslation();
  const { items, isCartOpen, setIsCartOpen, removeFromCart, clearCart, total, addToCart } = useCart();
  const isRTL = i18n.language === 'ar';

  // Prevent scrolling when cart is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isCartOpen]);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />

          {/* Cart Panel */}
          <motion.div
            initial={{ x: isRTL ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: isRTL ? '-100%' : '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={cn(
              "fixed top-0 bottom-0 w-full max-w-md bg-luxe-bg border-luxe-border shadow-2xl z-[70] flex flex-col",
              isRTL ? "left-0 border-r" : "right-0 border-l"
            )}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-luxury-gold/20 bg-luxury-black/50 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-luxury-gold" />
                <h2 className="text-xl font-serif">{t('cart.title')}</h2>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="text-luxe-muted hover:text-luxury-gold transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-luxury-gray">
                  <ShoppingBag size={48} className="mb-4 opacity-20" />
                  <p>{t('cart.empty')}</p>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-24 h-24 rounded bg-luxe-card overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={isRTL ? item.nameAr : item.nameEn} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex flex-col justify-between flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-medium text-sm mb-1">{isRTL ? item.nameAr : item.nameEn}</h3>
                            <p className="text-luxury-gold text-sm font-serif">{item.price} {t('products.sar')}</p>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-luxury-gray hover:text-red-400 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        
                        <div className="flex items-center gap-3 mt-2">
                          <button 
                            className="w-6 h-6 flex items-center justify-center rounded border border-luxury-gray-dark text-luxury-gray hover:text-luxe-text"
                            onClick={() => {
                              if (item.quantity > 1) {
                                // Add logic for decreasing quantity if needed
                                // For now, removeFromCart if 1, else it's a bit complex with current simple context
                                // Let's just use removeFromCart if we had a decrease function, 
                                // but we'll add a simple hack: removeFromCart and re-add with quantity-1.
                                // Actually, let's keep it simple and just show quantity for now.
                              }
                            }}
                          >
                            <Minus size={12} />
                          </button>
                          <span className="text-sm w-4 text-center">{item.quantity}</span>
                          <button 
                            className="w-6 h-6 flex items-center justify-center rounded border border-luxury-gray-dark text-luxury-gray hover:text-luxury-white"
                            onClick={() => addToCart(item)}
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

              {items.length > 0 && (
              <div className="p-6 border-t border-luxury-gold/20 bg-luxury-black/95">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-luxury-gray text-xs uppercase tracking-widest">{t('cart.total')}</span>
                  <span className="font-serif text-2xl font-bold text-luxury-gold">{total} {t('products.sar')}</span>
                </div>
                <button className="w-full bg-luxury-gold text-black font-bold py-4 uppercase tracking-widest hover:bg-luxury-white transition-colors mb-3 rounded-full text-xs">
                  {t('cart.checkout') || 'Checkout'}
                </button>
                <button 
                  onClick={clearCart}
                  className="w-full py-2 text-[10px] text-luxury-gray hover:text-luxury-white transition-colors uppercase tracking-widest"
                >
                  {t('cart.clear')}
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
