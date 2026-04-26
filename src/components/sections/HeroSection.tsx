import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float, Center, Text3D } from '@react-three/drei';
import { MEDIA } from '../../config/media';

function PerfumeBottle() {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <group>
        {/* Bottle Body */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2, 3, 1]} />
          <meshPhysicalMaterial 
            color="#ffe4b5"
            transmission={0.9}
            opacity={1}
            metalness={0}
            roughness={0}
            ior={1.5}
            thickness={2}
          />
        </mesh>
        
        {/* Bottle Neck */}
        <mesh position={[0, 1.7, 0]}>
          <cylinderGeometry args={[0.3, 0.4, 0.4, 32]} />
          <meshStandardMaterial color="#c5a059" metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Bottle Cap */}
        <mesh position={[0, 2.2, 0]}>
          <cylinderGeometry args={[0.4, 0.4, 0.6, 32]} />
          <meshStandardMaterial color="#0f0f0f" metalness={0.5} roughness={0.2} />
        </mesh>
        
        {/* Core Liquid */}
        <mesh position={[0, -0.2, 0]}>
          <boxGeometry args={[1.8, 2.5, 0.8]} />
          <meshPhysicalMaterial color="#c5a059" transmission={0} opacity={0.8} />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroSection() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0 bg-luxe-bg">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30 blur-sm scale-105"
          style={{ backgroundImage: `url(${MEDIA.images.heroBackground})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-luxe-bg dark:from-black/80 dark:via-black/60 dark:to-luxe-bg" />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-luxury-gold/20 via-luxury-gold/5 to-transparent rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 opacity-30 mix-blend-screen" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-6 max-w-xl w-full"
          >
            <div className="inline-flex py-1 px-4 border border-luxury-gold/20 rounded-full text-[10px] text-luxury-gold uppercase tracking-[0.3em] font-medium w-fit mb-4 mix-blend-screen">
              {t('hero.subtitle').split(' ')[0]} {/* Adjust logic as needed, just keeping it professional */}
              Premium Collection
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif leading-tight">
              {t('hero.title').split('،').map((part, i) => (
                <span key={i} className="block last:text-luxury-gold">{part}{i === 0 && '،'}</span>
              ))}
            </h1>
            <p className="text-luxe-muted text-lg leading-relaxed font-light opacity-80 max-w-md">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <a 
                href="#products"
                className="bg-luxury-gold text-black px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-luxury-white transition-colors"
              >
                {t('hero.shopNow')}
              </a>
              <a 
                href="#collections"
                className="border border-luxury-white/20 text-luxe-text hover:bg-luxury-white/10 px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-colors"
              >
                {t('hero.explore')}
              </a>
            </div>
          </motion.div>

          {/* 3D Content Wrapper for specific size from ref design */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-[500px] lg:h-[600px] w-full max-w-[500px] bg-luxe-bg border border-luxury-gold/20 rounded-3xl relative overflow-hidden flex flex-col items-center justify-center cursor-grab active:cursor-grabbing shadow-2xl"
            >
              <div className="absolute top-6 left-6 text-left z-20" dir="ltr">
                <span className="text-[10px] text-luxury-gold uppercase tracking-[0.3em]">Multimedia 3D Experience</span>
              </div>
              <div className="w-48 h-80 bg-gradient-to-b from-luxury-gold/40 to-transparent blur-3xl absolute opacity-30 pointer-events-none"></div>
              
              <Canvas camera={{ position: [0, 0, 8], fov: 45 }} className="w-full h-full z-10 bg-transparent">
                <ambientLight intensity={1} />
                <directionalLight position={[10, 10, 5]} intensity={2} color="#d4af37" />
                <directionalLight position={[-10, 10, -5]} color="#ffffff" intensity={1} />
                <PerfumeBottle />
                <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
              </Canvas>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
