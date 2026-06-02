import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Sparkles, MapPin, Calendar, Compass, ShieldCheck } from "lucide-react";
import { DESIGN_ACCENTS } from "../data";

interface HeroProps {
  onExplore: () => void;
  onBookVisit: () => void;
  onAssistant: () => void;
}

export default function Hero({ onExplore, onBookVisit, onAssistant }: HeroProps) {
  const [particleCoords, setParticleCoords] = useState<{ x: number; y: number; size: number; delay: number }[]>([]);
  const [bgIndex, setBgIndex] = useState(0);

  const slideshowImages = [
    "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGCboqkFVfX42Jos-LQljE3slhER0enISOqJwN9a5C5tdCmuk0XpajJ855ZvBcWdAuOTDLhx26q0pLypnZMPTg2ku9fojin0d53hQ1f59QEguOQ0dhsQN_o5f1DQDMledUsJAFYIQ=w1200", // New grand royal sherwani close-up
    "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGzm-kh7qU_mOEOW2TwBwZ272NAnKDcH4OKdKtOgsUKxpU1FUvdCWiDAOPWDl_q3TM2ITGbxVVvVTcJfuWonjIGDQZ2ZD18Ua3GS7Jv0r7NMXSX7LXA6Hc__mquPmZAXgLsPFCm6AsyOoAa=w1200", // Storefront display
    "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHcrRAGG0gp17o1MnQ0ws1ddNy2t3F0_CRPdUDMci44JNjVCgGl7oRd8498q28m_P6FWNziVG0GVMjj319Gx2I5O2tBSacP6yZ7yMqMwQ4V5pGZYE2HkzcNbXq8oKof8ftsLLOdfWs-5pY=w1200", // Regal showroom interior
    "https://lh3.googleusercontent.com/gps-cs-s/APNQkAG2MOxE9-whaMd6EGw4H0qLK-OMtjHaysrsxic2vA21KoK_VhkE-jJNqfaf9JSpNj-ngOSs9Xzu16Ya_9y0jZfMXxuc0sja0OASc-hqTe_p5Y0VfCEsjuvn4szR207yHczFO3g5p34f2hzm=w1200"  // Luxury Sherwani Display
  ];

  useEffect(() => {
    // Background Slideshow Interval (6 seconds)
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % slideshowImages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Generate static deterministic coordinates for floating gold flecks
    const coords = Array.from({ length: 22 }).map((_, idx) => ({
      x: (idx * 17) % 100,
      y: (idx * 23) % 100,
      size: ((idx * 7) % 4) + 2,
      delay: (idx * 0.35) % 3,
    }));
    setParticleCoords(coords);
  }, []);

  return (
    <div id="hero" className="relative h-screen min-h-[650px] w-full bg-charcoal overflow-hidden flex flex-col justify-center text-ivory">
      {/* Immersive Parallax Royal Texture Background with Real Jodhpur Showroom Image Slideshow */}
      {slideshowImages.map((src, index) => (
        <div 
          key={src}
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-[1500ms] ease-in-out scale-105 pointer-events-none"
          style={{ 
            backgroundImage: `url('${src}')`,
            opacity: bgIndex === index ? "0.26" : "0"
          }}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0C0C0C]/90 via-[#0C0C0C]/85 to-[#0C0C0C]" />
      
      {/* Rajasthani Architectural Arch Outline Silhouette as soft Sandstone Gold Vector */}
      <div className="absolute inset-x-0 bottom-0 top-[10%] opacity-15 pointer-events-none flex justify-center items-end">
        <svg viewBox="0 0 1000 600" className="w-[140%] md:w-full max-w-7xl h-auto" fill="none" stroke={DESIGN_ACCENTS.colors.gold} strokeWidth="1">
          <path d="M 0,600 L 0,400 Q 150,200 300,350 T 600,300 T 900,400 Q 950,470 1000,450 L 1000,600 Z" />
          <path d="M 100,600 L 100,450 Q 250,250 400,380 T 700,330 T 900,450 L 900,600 Z" strokeDasharray="5,5" />
          <path d="M 500,100 C 350,100 250,250 250,450 L 750,450 C 750,250 650,100 500,100 Z" strokeWidth="2" strokeDasharray="10,5" />
          <circle cx="500" cy="220" r="30" strokeWidth="2" />
        </svg>
      </div>

      {/* Floating Golden Dust Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particleCoords.map((particle, idx) => (
          <motion.div
            key={idx}
            className="absolute rounded-full bg-gold"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              opacity: 0.5,
              filter: "blur(0.5px)"
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, 15, 0],
              opacity: [0.2, 0.8, 0.2]
            }}
            transition={{
              duration: 10 + particle.size * 2,
              repeat: Infinity,
              delay: particle.delay,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Top Banner - Limited Season Offer */}
      <div className="absolute top-20 left-0 w-full z-10 hidden sm:flex justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex items-center space-x-2 bg-maroon/80 backdrop-blur-md px-5 py-2 rounded-full border border-gold/40 text-xs tracking-widest text-gold-light font-serif font-medium uppercase shadow-lg"
        >
          <Sparkles className="w-3.5 h-3.5 animate-pulse text-gold" />
          <span>Jodhpur Rajput Custom Bridal & Groom Season is Live</span>
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse ml-2" />
        </motion.div>
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center mt-12 md:mt-20">
        
        {/* Subtle Brand Tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="inline-flex items-center justify-center space-x-2 border-b border-gold/30 pb-3 mb-6"
        >
          <span className="text-gold tracking-[0.3em] text-xs uppercase font-serif font-semibold">ESTD JODHPUR • 4.9★ RATED EXCELLENCE</span>
        </motion.div>

        {/* Cinematic Hindi and English Brand Name */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="mb-4"
        >
          <h2 className="text-2xl md:text-3xl text-gold-light font-serif tracking-widest leading-relaxed">
            श्री दूल्हे राजा मेंस एथनिक वियर
          </h2>
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif tracking-tighter text-ivory font-extrabold leading-none mt-2">
            SHREE DULHE RAJA
          </h1>
        </motion.div>

        {/* Cinematic Headline & Subheadline */}
        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg sm:text-xl md:text-2xl font-serif text-gold tracking-wide max-w-3xl mx-auto mt-4"
        >
          &ldquo;Where Royal Tradition Meets Modern Elegance&rdquo;
        </motion.h3>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-sm md:text-md text-gray-300 max-w-2xl mx-auto mt-4 leading-relaxed font-sans"
        >
          Tailor-made Rajputi Sherwanis, Jodhpuri Achkans, and hand-bound authentic Safas hand-stitched by native Marwar artisans to make your special wedding day grand and absolute.
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
        >
          {/* Main Royal Visit Booking Button */}
          <button
            onClick={onBookVisit}
            id="hero-book-visit-btn"
            className="w-full sm:w-auto px-10 py-5 bg-maroon text-[#F9F6F0] border border-maroon hover:border-gold rounded-none font-serif tracking-[0.2em] text-xs uppercase transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] cursor-pointer flex items-center justify-center space-x-2"
          >
            <Calendar className="w-4 h-4 mr-2" />
            <span>Book Store Visit</span>
          </button>

          {/* Secondary AI Styling Assistant Button */}
          <button
            onClick={onAssistant}
            id="hero-assistant-btn"
            className="w-full sm:w-auto px-10 py-5 bg-charcoal/80 text-gold hover:text-ivory border border-gold/40 hover:border-gold rounded-none font-serif tracking-[0.2em] text-xs uppercase transition-all duration-300 hover:bg-gold/10 cursor-pointer flex items-center justify-center space-x-2"
          >
            <Compass className="w-4 h-4 mr-1.5 text-gold animate-spin" style={{ animationDuration: '8s' }} />
            <span>AI Style Advisor</span>
          </button>

          {/* Explore Catalog Button */}
          <button
            onClick={onExplore}
            id="hero-explore-btn"
            className="w-full sm:w-auto px-10 py-5 text-[#E2D1C3] hover:text-gold tracking-[0.2em] text-xs uppercase font-serif hover:underline cursor-pointer"
          >
            ↓ Browse Collection
          </button>
        </motion.div>

        {/* Trust Stats Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-16 pt-8 border-t border-gold/10 text-center"
        >
          <div className="flex flex-col items-center">
            <span className="text-xl md:text-2xl font-serif text-gold font-bold">4.9★</span>
            <span className="text-[10px] md:text-xs text-gray-400 uppercase tracking-widest mt-1">Jodhpur Highest Rated</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xl md:text-2xl font-serif text-gold font-bold">100%</span>
            <span className="text-[10px] md:text-xs text-gray-400 uppercase tracking-widest mt-1">Artisan Tailorship</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xl md:text-2xl font-serif text-gold font-bold">5,000+</span>
            <span className="text-[10px] md:text-xs text-gray-400 uppercase tracking-widest mt-1">Happy Grooms Styled</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xl md:text-2xl font-serif text-gold font-bold">Custom</span>
            <span className="text-[10px] md:text-xs text-gray-400 uppercase tracking-widest mt-1">Measures & Fittings</span>
          </div>
        </motion.div>
      </div>

      {/* Absolute Bottom Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center opacity-70">
        <span className="text-[9px] font-sans tracking-[0.4em] uppercase text-gold animate-pulse mb-1">Scroll to Experience</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-1.5 h-3 bg-gold rounded-full"
        />
      </div>
    </div>
  );
}
