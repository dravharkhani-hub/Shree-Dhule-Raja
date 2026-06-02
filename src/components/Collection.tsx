import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Upload, ChevronRight, Check, Scissors, Sparkles, MessageCircle } from "lucide-react";
import { PRODUCTS } from "../data";
import { Product } from "../types";

interface CollectionProps {
  onStyleAssistProduct: (productName: string) => void;
  onBookProductVisit: (productName: string) => void;
}

export default function Collection({ onStyleAssistProduct, onBookProductVisit }: CollectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [customImages, setCustomImages] = useState<Record<string, string>>({});

  const categories = ["All", "Sherwani", "Indo-Western", "Safa", "Kurta", "Accessory"];

  const filteredProducts = selectedCategory === "All" 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === selectedCategory);

  const handleImageUpload = (productId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCustomImages(prev => ({
          ...prev,
          [productId]: reader.result as string
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <section id="collection" className="py-24 bg-charcoal text-ivory relative overflow-hidden">
      {/* Decorative Traditional Border Accent */}
      <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-maroon via-gold to-maroon" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gold uppercase tracking-[0.25em] text-xs font-serif font-semibold"
          >
            Curated Marwar Bridal Heritage
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-5xl font-serif text-gold-light tracking-tight mt-2"
          >
            The Royal Rajput Collection
          </motion.h2>
          <div className="w-24 h-[1px] bg-gold/50 mx-auto mt-4 mb-6 relative">
            <span className="absolute -top-1 left-12 w-2 h-2 rounded-full bg-gold transform -translate-x-1/2" />
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm md:text-md text-gray-300 leading-relaxed font-sans"
          >
            Explore our masterpiece garments. Underneath each design lies exquisite Jodhpur handloom fabrics and hand-stitched detailing. Double-click or upload your custom reference photo on the card to visualize!
          </motion.p>
        </div>

        {/* Categories Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-16 max-w-3xl mx-auto">
          {categories.map((category) => (
            <button
              key={category}
              id={`category-btn-${category.toLowerCase()}`}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2.5 font-serif text-xs tracking-widest uppercase transition-all duration-300 rounded-none cursor-pointer border ${
                selectedCategory === category
                  ? "bg-maroon text-gold-light border-gold shadow-[0_0_15px_rgba(124,22,46,0.5)]"
                  : "bg-charcoalLight/50 text-gray-300 border-gold/20 hover:border-gold/50 hover:text-gold"
              }`}
            >
              {category === "All" ? "View All Royal Wear" : category}
            </button>
          ))}
        </div>

        {/* Dynamic Curated Layout Products Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center align-middle"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => {
              const hasCustomImage = !!customImages[product.id];

              return (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  id={`product-card-${product.id}`}
                  className="group bg-charcoalLight/40 backdrop-blur-md border border-gold/15 overflow-hidden flex flex-col hover:border-gold/60 transition-all duration-500 luxury-glow shadow-xl relative"
                >
                  
                  {/* Decorative corner brackets of Rajput architecture on active hover */}
                  <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-gold opacity-0 group-hover:opacity-100 transition-all duration-500" />
                  <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-gold opacity-0 group-hover:opacity-100 transition-all duration-500" />
                  <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-gold opacity-0 group-hover:opacity-100 transition-all duration-500" />
                  <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-gold opacity-0 group-hover:opacity-100 transition-all duration-500" />

                  {/* Product Category Badge & Custom Tag */}
                  <div className="absolute top-4 left-4 z-10 flex flex-col space-y-2">
                    <span className="px-3 py-1 bg-maroon/90 text-[10px] uppercase tracking-widest text-gold-light font-serif font-semibold border border-gold/20 shadow-md">
                      {product.category}
                    </span>
                    {product.badge && (
                      <span className="px-2.5 py-0.5 bg-black/85 text-[9px] uppercase tracking-widest text-[#FFDF79] font-sans font-medium rounded-full">
                        ★ {product.badge}
                      </span>
                    )}
                  </div>

                  {/* Interactive Visual Canvas (Upload / Styled Blueprint Pattern) */}
                  <div className="relative h-80 overflow-hidden w-full flex items-center justify-center bg-black/60">
                    
                    {hasCustomImage ? (
                      /* User Hand-Uploaded Actual Picture Display */
                      <img 
                        src={customImages[product.id]} 
                        alt={product.name} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      /* High-Lux Procedural SVG Fabric Textures / Patterns Blueprint Placeholders */
                      <div className={`w-full h-full bg-gradient-to-br ${product.patternStyle.bgGradient} flex flex-col items-center justify-center relative p-6 select-none`}>
                        {/* Traditional floral geometric patterns of Rajput architecture */}
                        <div className="absolute inset-4 border border-gold/10 pointer-events-none flex items-center justify-center">
                          <div className="w-11/12 h-11/12 border border-dashed border-gold/5" />
                        </div>
                        
                        {/* Huge stylized Initial crest insignia of item */}
                        <span className="text-8xl md:text-9xl font-serif font-black tracking-widest opacity-10 select-none text-gold-light">
                          {product.patternStyle.titleLetter}
                        </span>

                        {/* Intricate Royal Mandala Center Icon */}
                        <div className="absolute text-center flex flex-col items-center translate-y-[-10px]">
                          <svg width="48" height="48" viewBox="0 0 100 100" className="opacity-40 fill-none stroke-current" style={{ color: product.patternStyle.accentColor }}>
                            <polygon points="50,15 85,50 50,85 15,50" strokeWidth="1" />
                            <polygon points="50,25 75,50 50,75 25,50" strokeWidth="1" strokeDasharray="2,2" />
                            <circle cx="50" cy="50" r="10" strokeWidth="1.5" />
                            <line x1="50" y1="5" x2="50" y2="95" strokeWidth="0.5" />
                            <line x1="5" y1="50" x2="95" y2="50" strokeWidth="0.5" />
                          </svg>
                          <span className="font-serif text-[10px] tracking-[0.2em] font-medium text-gold/60 uppercase mt-4 block">
                            SHREE DULHE RAJA BLUEPRINT
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Drag & Drop Manual Image Overlay on Hover to promote personalization */}
                    <div className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4">
                      <p className="text-xs text-gold-light text-center font-serif tracking-widest mb-3 uppercase">
                        {hasCustomImage ? "Change Custom Image" : "Upload Reference Outfit Pic"}
                      </p>
                      
                      <label className="flex items-center space-x-2 bg-maroon hover:bg-maroon-dark text-white text-xs px-4 py-2 border border-gold/40 hover:border-gold rounded-none cursor-pointer tracking-widest uppercase font-serif transition-colors">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Browse Media</span>
                        <input 
                          type="file" 
                          accept="image/*" 
                          onChange={(e) => handleImageUpload(product.id, e)} 
                          className="hidden" 
                        />
                      </label>
                      <span className="text-[10px] text-gray-400 mt-2 text-center max-w-[200px]">
                        Save your actual Sherwani fittings right inside the card.
                      </span>
                    </div>
                  </div>

                  {/* Product Specification Info Drawer */}
                  <div className="p-6 flex-1 flex flex-col bg-charcoalLight/20 relative z-10">
                    
                    {/* Fabric details and tag */}
                    <div className="flex justify-between items-center text-[11px] text-gold/80 font-mono tracking-wider mb-2 uppercase border-b border-gold/10 pb-2">
                      <span>{product.fabric}</span>
                      <span className="text-ivory font-semibold">{product.priceRange}</span>
                    </div>

                    <h3 className="text-lg md:text-xl font-serif text-ivory font-bold tracking-tight group-hover:text-gold transition-colors pb-2">
                      {product.name}
                    </h3>

                    <p className="text-xs text-gray-400 leading-relaxed flex-1 pt-1">
                      {product.description}
                    </p>

                    {/* Features checklist bullet lists */}
                    <ul className="my-4 space-y-1.5 border-t border-gold/10 pt-3">
                      {product.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start text-[11px] text-gray-300">
                          <Check className="w-3 h-3 text-gold mr-1.5 mt-0.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Store visit, AI Styling and direction conversions CTAs */}
                    <div className="grid grid-cols-2 gap-2 mt-auto pt-2">
                      
                      {/* Launch Styling Bot with preloaded item */}
                      <button
                        onClick={() => onStyleAssistProduct(product.name)}
                        className="px-3 py-2 bg-charcoalLight border border-gold/30 hover:border-gold text-gold hover:text-white transition-all text-[10px] font-mono tracking-wider uppercase flex items-center justify-center cursor-pointer"
                        title="Style with wedding assistant AI"
                      >
                        <MessageCircle className="w-3.5 h-3.5 mr-1 text-gold" />
                        <span>AI Styling Chat</span>
                      </button>

                      {/* Launch Consultation booking */}
                      <button
                        onClick={() => onBookProductVisit(product.name)}
                        className="px-3 py-2 bg-maroon hover:bg-[#961f3a] text-gold-light text-[10px] font-serif tracking-widest uppercase flex items-center justify-center cursor-pointer"
                        title="Book store dress trial and size measurement"
                      >
                        <Scissors className="w-3.5 h-3.5 mr-1.5" />
                        <span>Book fitting</span>
                      </button>

                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Custom Dress Design Note on authenticity */}
        <div className="mt-16 text-center max-w-2xl mx-auto p-6 bg-gradient-to-br from-charcoalLight/30 to-charcoal border border-gold/10">
          <p className="text-xs text-gold-light font-mono tracking-widest uppercase mb-1">Authentic Jodhpur Tag</p>
          <p className="text-xs text-gray-400 leading-relaxed font-sans">
            Every thread woven inside Shree Dulhe Raja follows traditional hand-stitching procedures passed down through generations. Standard fitting timelines take 7–14 business days. For urgent Marwari Groom orders, kindly consult with our AI Assistant or book a direct custom visit.
          </p>
        </div>

      </div>
    </section>
  );
}
