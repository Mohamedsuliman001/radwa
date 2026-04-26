/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CartModal from './components/cart/CartModal';
import HeroSection from './components/sections/HeroSection';
import MultimediaShowcase from './components/sections/MultimediaShowcase';
import ProductsSection from './components/sections/ProductsSection';
import VideoSection from './components/sections/VideoSection';
import ThreeDSection from './components/sections/ThreeDSection';

export default function App() {
  // Setup direction
  useEffect(() => {
    // Initial dir is handled by i18n initialization, but we can enforce it here
    document.documentElement.dir = 'rtl';
    document.documentElement.lang = 'ar';
  }, []);

  return (
    <div className="min-h-screen flex flex-col selection:bg-luxury-gold selection:text-luxe-text">
      <Navbar />
      <CartModal />
      
      <main className="flex-1">
        <HeroSection />
        <MultimediaShowcase />
        <ProductsSection />
        <ThreeDSection />
        <VideoSection />
      </main>

      <Footer />
    </div>
  );
}

