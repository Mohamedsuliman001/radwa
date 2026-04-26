import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Play, Pause, Volume2, VolumeX, Maximize } from 'lucide-react';
import { cn } from '../../utils/cn';
import { MEDIA } from '../../config/media';

export default function VideoSection() {
  const { t } = useTranslation();
  const videoRef1 = useRef<HTMLVideoElement>(null);
  const videoRef2 = useRef<HTMLVideoElement>(null);
  const [isPlaying1, setIsPlaying1] = useState(false);
  const [isPlaying2, setIsPlaying2] = useState(false);
  const [isMuted1, setIsMuted1] = useState(true);
  const [isMuted2, setIsMuted2] = useState(true);

  const togglePlay1 = () => {
    if (videoRef1.current) {
      if (isPlaying1) {
        videoRef1.current.pause();
      } else {
        videoRef1.current.play();
      }
      setIsPlaying1(!isPlaying1);
    }
  };

  const togglePlay2 = () => {
    if (videoRef2.current) {
      if (isPlaying2) {
        videoRef2.current.pause();
      } else {
        videoRef2.current.play();
      }
      setIsPlaying2(!isPlaying2);
    }
  };

  const toggleMute1 = () => {
    if (videoRef1.current) {
      videoRef1.current.muted = !isMuted1;
      setIsMuted1(!isMuted1);
    }
  };

  const toggleMute2 = () => {
    if (videoRef2.current) {
      videoRef2.current.muted = !isMuted2;
      setIsMuted2(!isMuted2);
    }
  };

  const toggleFullscreen1 = () => {
    if (videoRef1.current) {
      if (videoRef1.current.requestFullscreen) {
        videoRef1.current.requestFullscreen();
      }
    }
  };

  const toggleFullscreen2 = () => {
    if (videoRef2.current) {
      if (videoRef2.current.requestFullscreen) {
        videoRef2.current.requestFullscreen();
      }
    }
  };

  return (
    <section className="py-24 bg-luxe-bg border-t border-luxe-border relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-serif text-luxe-text mb-6 leading-tight">{t('videoSection.title')}</h2>
          <p className="text-luxe-muted text-lg">{t('videoSection.desc')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* MP4 Video */}
          <div className="flex flex-col gap-4">
            <div className="relative aspect-video bg-luxe-card border border-luxury-gold/20 group rounded-3xl overflow-hidden shadow-2xl">
              <video
                ref={videoRef1}
                className="w-full h-full object-cover"
                poster={MEDIA.images.jpg}
                loop
                muted={isMuted1}
                onPlay={() => setIsPlaying1(true)}
                onPause={() => setIsPlaying1(false)}
              >
                <source src={MEDIA.videos.mp4} type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              {/* Custom Controls Overlay */}
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-100 group-hover:opacity-100 transition-opacity">
                {!isPlaying1 && (
                  <button 
                    onClick={togglePlay1}
                    className="w-20 h-20 bg-luxury-gold/90 text-luxe-text rounded-full flex items-center justify-center hover:bg-luxury-gold hover:scale-110 transition-all duration-300"
                  >
                    <Play size={32} className="ml-2" />
                  </button>
                )}
              </div>

              <div className={cn(
                "absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent flex items-center justify-between transition-opacity duration-300",
                isPlaying1 ? "opacity-0 group-hover:opacity-100" : "opacity-100"
              )}>
                <div className="flex items-center gap-4 text-luxury-white">
                  <button onClick={togglePlay1} className="hover:text-luxury-gold transition-colors">
                    {isPlaying1 ? <Pause size={24} /> : <Play size={24} />}
                  </button>
                  <button onClick={toggleMute1} className="hover:text-luxury-gold transition-colors">
                    {isMuted1 ? <VolumeX size={24} /> : <Volume2 size={24} />}
                  </button>
                </div>
                <button onClick={toggleFullscreen1} className="text-luxury-white hover:text-luxury-gold transition-colors">
                  <Maximize size={24} />
                </button>
              </div>
            </div>
            <div className="flex items-center justify-center gap-2 text-luxe-muted font-medium bg-luxe-surface py-2 px-4 rounded-full border border-luxe-border w-max mx-auto">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
              صيغة الفيديو: MP4
            </div>
          </div>

          {/* WEBM Video */}
          <div className="flex flex-col gap-4">
            <div className="relative aspect-video bg-luxe-card border border-luxury-gold/20 group rounded-3xl overflow-hidden shadow-2xl">
              <video
                ref={videoRef2}
                className="w-full h-full object-cover"
                poster={MEDIA.images.jpg}
                loop
                muted={isMuted2}
                onPlay={() => setIsPlaying2(true)}
                onPause={() => setIsPlaying2(false)}
              >
                <source src={MEDIA.videos.webm} type="video/webm" />
                Your browser does not support the video tag.
              </video>

              {/* Custom Controls Overlay */}
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-100 group-hover:opacity-100 transition-opacity">
                {!isPlaying2 && (
                  <button 
                    onClick={togglePlay2}
                    className="w-20 h-20 bg-luxury-gold/90 text-luxe-text rounded-full flex items-center justify-center hover:bg-luxury-gold hover:scale-110 transition-all duration-300"
                  >
                    <Play size={32} className="ml-2" />
                  </button>
                )}
              </div>

              <div className={cn(
                "absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent flex items-center justify-between transition-opacity duration-300",
                isPlaying2 ? "opacity-0 group-hover:opacity-100" : "opacity-100"
              )}>
                <div className="flex items-center gap-4 text-luxury-white">
                  <button onClick={togglePlay2} className="hover:text-luxury-gold transition-colors">
                    {isPlaying2 ? <Pause size={24} /> : <Play size={24} />}
                  </button>
                  <button onClick={toggleMute2} className="hover:text-luxury-gold transition-colors">
                    {isMuted2 ? <VolumeX size={24} /> : <Volume2 size={24} />}
                  </button>
                </div>
                <button onClick={toggleFullscreen2} className="text-luxury-white hover:text-luxury-gold transition-colors">
                  <Maximize size={24} />
                </button>
              </div>
            </div>
            <div className="flex items-center justify-center gap-2 text-luxe-muted font-medium bg-luxe-surface py-2 px-4 rounded-full border border-luxe-border w-max mx-auto">
              <span className="w-2 h-2 rounded-full bg-purple-500"></span>
              صيغة الفيديو: WEBM
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
