import React from 'react';
import { useTranslation } from 'react-i18next';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-luxe-bg border-t border-luxe-border pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <a href="#" className="font-serif text-3xl font-bold tracking-widest text-luxury-gold block mb-4">
              LUXE PERFUME
            </a>
            <p className="text-luxe-muted text-sm leading-relaxed mb-6">
              {t('footer.desc')}
            </p>
            <div className="flex gap-4 opacity-40">
              <a href="#" className="hover:text-luxury-gold transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-luxury-gold transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-luxury-gold transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg text-luxe-text mb-6 uppercase tracking-wider">{t('nav.about')}</h4>
            <ul className="flex flex-col gap-3">
              <li><a href="#" className="text-luxury-gray hover:text-luxury-gold text-sm transition-colors blur-0">قصتنا</a></li>
              <li><a href="#" className="text-luxury-gray hover:text-luxury-gold text-sm transition-colors">الفروع</a></li>
              <li><a href="#" className="text-luxury-gray hover:text-luxury-gold text-sm transition-colors">الوظائف</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-luxury-white mb-6 uppercase tracking-wider">مساعدة</h4>
            <ul className="flex flex-col gap-3">
              <li><a href="#" className="text-luxury-gray hover:text-luxury-gold text-sm transition-colors">الشحن والتوصيل</a></li>
              <li><a href="#" className="text-luxury-gray hover:text-luxury-gold text-sm transition-colors">سياسة الاسترجاع</a></li>
              <li><a href="#" className="text-luxury-gray hover:text-luxury-gold text-sm transition-colors">الأسئلة الشائعة</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-luxury-white mb-6 uppercase tracking-wider">{t('nav.contact')}</h4>
            <ul className="flex flex-col gap-3">
              <li className="text-luxury-gray text-sm">support@luxe-perfume.com</li>
              <li className="text-luxury-gray text-sm">+971 50 123 4567</li>
              <li className="text-luxury-gray text-sm">Dubai, UAE</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-luxe-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-luxury-gray text-center md:text-start">
          <p>&copy; 2026 LUXE Perfume Store. All rights reserved.</p>
          <p className="text-luxury-gold">{t('footer.university')}</p>
        </div>
      </div>
    </footer>
  );
}
