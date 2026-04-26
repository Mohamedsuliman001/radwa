import React, { Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Float, Stage } from '@react-three/drei';

function ComplexPerfumeBottle() {
  return (
    <group position={[0, -1.5, 0]}>
      {/* Base */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[1.5, 1.4, 0.2, 64]} />
        <meshStandardMaterial color="#c5a059" metalness={0.9} roughness={0.1} />
      </mesh>
      
      {/* Main Body */}
      <mesh position={[0, 1.5, 0]}>
        <cylinderGeometry args={[1.4, 1.5, 2.6, 64]} />
        <meshPhysicalMaterial 
          color="#ffffff"
          transmission={0.95}
          opacity={1}
          metalness={0.1}
          roughness={0.05}
          ior={1.5}
          thickness={0.5}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Inner Liquid */}
      <mesh position={[0, 1.4, 0]}>
        <cylinderGeometry args={[1.3, 1.4, 2.3, 64]} />
        <meshPhysicalMaterial 
          color="#dfc88b"
          transmission={0}
          opacity={0.9}
        />
      </mesh>
      
      {/* Label */}
      <mesh position={[0, 1.5, 1.41]}>
        <planeGeometry args={[1.2, 1.2]} />
        <meshStandardMaterial color="#000000" metalness={0.5} roughness={0.5} />
      </mesh>
      <mesh position={[0, 1.5, 1.42]}>
         <planeGeometry args={[1, 1]} />
         <meshStandardMaterial color="#c5a059" />
      </mesh>

      {/* Neck */}
      <mesh position={[0, 3, 0]}>
        <cylinderGeometry args={[0.3, 0.5, 0.4, 32]} />
        <meshStandardMaterial color="#c5a059" metalness={1} roughness={0.1} />
      </mesh>

      {/* Spray Mechanism */}
      <mesh position={[0, 3.3, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.3, 32]} />
        <meshStandardMaterial color="#eeeeee" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Fancy Cap */}
      <mesh position={[0, 3.8, 0]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshPhysicalMaterial 
          color="#0f0f0f"
          metalness={0.8}
          roughness={0.1}
          clearcoat={1}
        />
      </mesh>
    </group>
  );
}

export default function ThreeDSection() {
  const { t } = useTranslation();

  return (
    <section className="py-24 bg-luxe-bg text-luxe-text relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          <div className="w-full lg:w-1/3 z-10">
            <h2 className="text-3xl md:text-5xl font-serif text-luxury-white mb-6">{t('threeDSection.title')}</h2>
            <p className="text-luxe-muted text-lg leading-relaxed mb-8">
              {t('threeDSection.desc')}
            </p>
            <div className="grid grid-cols-2 gap-4">
               {/* Decorative dots to imply 3D scanning/tech */}
               {[...Array(6)].map((_, i) => (
                 <div key={i} className="flex items-center gap-2">
                   <div className="w-1.5 h-1.5 rounded-full bg-luxury-gold"></div>
                   <div className="h-px bg-luxe-card/40 w-full"></div>
                 </div>
               ))}
            </div>
          </div>

          <div className="w-full lg:w-2/3 h-[500px] md:h-[600px] bg-gradient-to-br from-luxe-card to-luxe-bg cursor-grab active:cursor-grabbing rounded-3xl shadow-2xl relative border border-luxury-gold/20 flex flex-col items-center justify-center p-6">
            <div className="absolute top-6 left-6 z-10 text-left" dir="ltr">
              <span className="text-[10px] text-luxury-gold uppercase tracking-[0.3em]">Multimedia 3D Experience</span>
            </div>
            
            {/* Background Glow */}
            <div className="w-48 h-80 bg-gradient-to-b from-luxury-gold/40 to-transparent blur-3xl absolute opacity-30 pointer-events-none"></div>

            <Canvas shadows camera={{ position: [0, 2, 6], fov: 50 }} className="z-10 bg-transparent">
              <ambientLight intensity={0.5} />
              <directionalLight position={[10, 10, 5]} intensity={1.5} color="#d4af37" />
              <Suspense fallback={null}>
                <Stage environment="city" intensity={0.5} adjustCamera={false}>
                  <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
                     <ComplexPerfumeBottle />
                  </Float>
                </Stage>
                <OrbitControls 
                  makeDefault 
                  minPolarAngle={Math.PI / 4} 
                  maxPolarAngle={Math.PI / 1.5}
                  enableZoom={true}
                  minDistance={4}
                  maxDistance={10}
                />
              </Suspense>
            </Canvas>
          </div>

        </div>

      </div>
    </section>
  );
}
