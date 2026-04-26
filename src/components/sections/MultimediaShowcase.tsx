import React from 'react';
import { useTranslation } from 'react-i18next';
import { Type, Image as ImageIcon, Video, Music, Sparkles, Box } from 'lucide-react';
import { motion } from 'motion/react';

export default function MultimediaShowcase() {
  const { t } = useTranslation();

  const cards = [
    { icon: <Type size={32} />, title: t('multimedia.text'), desc: t('multimedia.textDesc') },
    { icon: <ImageIcon size={32} />, title: t('multimedia.images'), desc: t('multimedia.imagesDesc') },
    { icon: <Video size={32} />, title: t('multimedia.video'), desc: t('multimedia.videoDesc') },
    { icon: <Music size={32} />, title: t('multimedia.audio'), desc: t('multimedia.audioDesc') },
    { icon: <Sparkles size={32} />, title: t('multimedia.animation'), desc: t('multimedia.animationDesc') },
    { icon: <Box size={32} />, title: t('multimedia.threeD'), desc: t('multimedia.threeDDesc') },
  ];

  return (
    <section id="multimedia" className="py-24 bg-luxe-bg border-t border-luxe-border/50 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-luxury-gold to-transparent opacity-30"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-luxury-gold mb-4">{t('multimedia.title')}</h2>
          <p className="text-luxe-muted text-lg">{t('multimedia.desc')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-luxe-card border border-luxury-gold/10 p-8 rounded-2xl group hover:border-luxury-gold/30 transition-all relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-luxury-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="text-luxury-gold mb-6 relative z-10">{card.icon}</div>
              <h3 className="text-xl font-serif text-luxe-text mb-3 relative z-10">{card.title}</h3>
              <p className="text-luxury-gray relative z-10 text-sm leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
