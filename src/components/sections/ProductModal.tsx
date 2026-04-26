import React, { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, Pause, ShoppingBag } from 'lucide-react';
import { Product } from '../../data/products';
import { useCart } from '../../hooks/useCart';
import { MEDIA } from '../../config/media';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const { t, i18n } = useTranslation();
  const { addToCart } = useCart();
  const isRTL = i18n.language === 'ar';
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = React.useState(false);

  useEffect(() => {
    if (product) {
      document.body.style.overflow = 'hidden';
      // Reset audio play state when opening new product
      setIsPlaying(false);
    } else {
      document.body.style.overflow = 'unset';
      if (audioRef.current) {
        audioRef.current.pause();
      }
    }
  }, [product]);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  if (!product) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />
        
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          className="bg-luxe-bg border border-luxe-border w-full max-w-5xl rounded-sm overflow-hidden relative z-10 max-h-[90vh] flex flex-col md:flex-row shadow-2xl"
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-20 bg-luxury-black/50 text-luxe-text p-2 rounded-full hover:bg-luxury-gold transition-colors backdrop-blur-sm"
          >
            <X size={20} />
          </button>

          {/* Media Side */}
          <div className="w-full md:w-1/2 bg-luxe-card/20 relative  min-h-[40vh] md:min-h-[auto]">
            {/* Can feature a Video here if we had one for the product, but fallback to Image */}
            <img 
              src={product.image} 
              alt={isRTL ? product.nameAr : product.nameEn} 
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* Info Side */}
          <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto scrollbar-hide flex flex-col bg-luxury-black">
            <p className="text-luxury-gold text-[10px] uppercase tracking-widest mb-2 font-bold">
              {t(`products.tabs.${product.category}`)} &bull; {t(`products.tabs.${product.gender}`)}
            </p>
            <h2 className="text-3xl md:text-4xl font-serif text-luxury-white mb-4">
              {isRTL ? product.nameAr : product.nameEn}
            </h2>
            
            <p className="text-xl font-bold text-luxury-gold mb-6 border-b border-luxury-gold/20 pb-6" dir="ltr">
              {product.price.toLocaleString('en-US')} {t('products.sar')}
            </p>

            <p className="text-luxe-muted leading-relaxed mb-8">
              {isRTL ? product.descriptionAr : product.descriptionEn}
            </p>

            {/* Olfactory Notes */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
              <div className="bg-luxe-card p-4 rounded-xl border border-luxury-gold/10">
                <h4 className="text-luxury-white font-medium text-sm mb-2">{t('details.topNotes')}</h4>
                <p className="text-luxury-gray text-xs">{isRTL ? product.notes.topAr : product.notes.topEn}</p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-luxury-gold/10">
                <h4 className="text-luxury-white font-medium text-sm mb-2">{t('details.middleNotes')}</h4>
                <p className="text-luxury-gray text-xs">{isRTL ? product.notes.middleAr : product.notes.middleEn}</p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-luxury-gold/10">
                <h4 className="text-luxury-white font-medium text-sm mb-2">{t('details.baseNotes')}</h4>
                <p className="text-luxury-gray text-xs">{isRTL ? product.notes.baseAr : product.notes.baseEn}</p>
              </div>
            </div>

            {/* Audio Experience */}
            <div className="mb-8 p-4 border border-luxury-gold/20 bg-luxury-gold/5 flex items-center justify-between rounded-xl">
              <div className="flex items-center gap-3">
                <button 
                  onClick={toggleAudio}
                  className="w-12 h-12 bg-luxury-gold text-black rounded-full flex items-center justify-center hover:bg-luxury-white transition-colors shadow-[0_0_15px_rgba(212,175,55,0.4)]"
                >
                  {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className={isRTL ? "mr-1" : "ml-1"} />}
                </button>
                <div>
                  <h4 className="text-sm text-luxury-white font-medium">{t('details.playAudio')}</h4>
                  <p className="text-xs text-luxury-gray flex items-center gap-2 mt-1">
                    تجربة صوتية لوصف العطر
                    {product.audioFormat && (
                      <span className="inline-block px-1.5 py-0.5 bg-luxury-gold/20 text-luxury-gold border border-luxury-gold/30 rounded text-[10px] uppercase font-mono tracking-wider">
                        {product.audioFormat}
                      </span>
                    )}
                  </p>
                </div>
              </div>
              {/* Audio source from product data */}
              <audio ref={audioRef} src={product.audio} onEnded={() => setIsPlaying(false)} />
            </div>

            {/* Actions */}
            <div className="mt-auto">
              <button 
                onClick={() => addToCart(product)}
                className="w-full bg-luxury-gold hover:bg-luxury-white text-black py-4 uppercase tracking-widest font-bold transition-colors flex items-center justify-center gap-2 rounded-full text-xs"
              >
                <ShoppingBag size={20} />
                {t('products.addToCart')}
              </button>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
