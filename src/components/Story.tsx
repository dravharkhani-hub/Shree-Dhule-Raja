import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, Shield, Award, Sparkles, Quote, ChevronLeft, ChevronRight, User } from "lucide-react";
import { REVIEWS } from "../data";

export default function Story() {
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);

  // Auto-slide reviews every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveReviewIndex((prev) => (prev + 1) % REVIEWS.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const nextReview = () => {
    setActiveReviewIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const prevReview = () => {
    setActiveReviewIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  return (
    <section id="story" className="py-24 bg-gradient-to-b from-charcoal to-[#0d0d0d] text-ivory relative overflow-hidden">
      
      {/* Visual Ambient Gold Halo Light Background */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-maroon/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Module 1: Brand Story Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          
          {/* Aesthetic Luxury Jodhpur Architectural Story Board Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="border border-gold/20 p-8 sm:p-12 bg-charcoalLight/30 backdrop-blur-md relative overflow-hidden luxury-glow">
              <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-gold" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-gold" />
              
              <span className="text-gold tracking-[0.3em] font-serif text-[10px] uppercase block mb-3">Established Jodhpur, Rajasthan</span>
              <h3 className="text-2xl md:text-3xl font-serif text-gold-light tracking-tight mb-6">Our Royal Marwar Legacy</h3>
              
              <p className="text-xs text-gray-400 font-mono tracking-wide leading-relaxed mb-4 uppercase">
                &ldquo;A wedding attire is not just a clothing. It is an act of coronation.&rdquo;
              </p>
              
              <p className="text-sm text-gray-300 leading-relaxed mb-6">
                Deeply settled in the heart of Jodhpur, near the majestic Mehrangarh foothills at Mahamandir Circle, Shree Dulhe Raja stands as an authentic guardian of traditional Rajput wedding aesthetics. 
              </p>
              
              <p className="text-sm text-gray-300 leading-relaxed">
                Our designs draw heavy inspiration from Rajput architecture, fort frescoes, and Marwari royal drapes. Every Sherwani, Bandhgala, and Panchrangi Safa is meticulously crafted to empower grooms with absolute honor on their coronation day.
              </p>

              <div className="mt-8 pt-6 border-t border-gold/15 flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full border border-gold/30 bg-maroon/20 flex items-center justify-center font-serif text-lg font-bold text-gold">4.9</div>
                <div>
                  <div className="flex text-gold">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
                  </div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-widest mt-1 block">Google Customer Rating</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Core Handcrafted Values Storytelling */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <span className="text-gold uppercase tracking-[0.25em] text-xs font-serif font-semibold">Exquisite Tailoring Philosophy</span>
            <h2 className="text-2xl md:text-4xl font-serif text-gold-light mt-1 mb-6">Craftsmanship For Elegant Grooms</h2>
            
            <p className="text-sm md:text-md text-gray-300 leading-relaxed mb-10 max-w-2xl">
              We operate completely devoid of the fast-fashion mindset. To us, stitching is a patient ritual. We help clients choose premium base fabrics, determine customized Rajput cuts, and embroider custom medallions.
            </p>

            {/* Why customer choose us grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex space-x-4">
                <div className="flex-shrink-0 w-10 h-10 border border-gold/40 bg-maroon/10 flex items-center justify-center text-gold">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-md text-ivory font-medium">Premium Quality Fabrics</h4>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed">Handpicked dual-yarn silks, soft raw cotton brocades, and genuine high-pile weavers.</p>
                </div>
              </div>

              <div className="flex space-x-4">
                <div className="flex-shrink-0 w-10 h-10 border border-gold/40 bg-maroon/10 flex items-center justify-center text-gold">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-md text-ivory font-medium">Bespoke Fitting Specialist</h4>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed">Highly customized measurements capturing the exact body contouring for sharp royal postures.</p>
                </div>
              </div>

              <div className="flex space-x-4">
                <div className="flex-shrink-0 w-10 h-10 border border-gold/40 bg-maroon/10 flex items-center justify-center text-gold">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-md text-ivory font-medium">Authentic Rajputi Safas</h4>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed">Finest Jodhpuri and Panchrangi Safas draped in iconic diagonal patterns to capture grand pride.</p>
                </div>
              </div>

              <div className="flex space-x-4">
                <div className="flex-shrink-0 w-10 h-10 border border-gold/40 bg-maroon/10 flex items-center justify-center text-gold">
                  <Star className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <h4 className="font-serif text-md text-ivory font-medium">Excellent Customer Honor</h4>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed">Treated with deepest Rajasthani hospitality (Deep respect, custom refreshments, personalized trials).</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Module 2: High-converting Client Statistics Banner */}
        <div className="border-y border-gold/15 py-12 mb-24 grid grid-cols-2 md:grid-cols-4 gap-8 text-center bg-charcoalLight/10">
          <motion.div initial={{ scale: 0.95 }} whileInView={{ scale: 1 }} className="flex flex-col items-center">
            <span className="text-3xl md:text-5xl font-serif text-gold font-extrabold">4.9★</span>
            <span className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-widest mt-2">Authentic Rating</span>
          </motion.div>
          <motion.div initial={{ scale: 0.95 }} whileInView={{ scale: 1 }} className="flex flex-col items-center">
            <span className="text-3xl md:text-5xl font-serif text-gold font-extrabold">15+</span>
            <span className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-widest mt-2">Years of Heritage</span>
          </motion.div>
          <motion.div initial={{ scale: 0.95 }} whileInView={{ scale: 1 }} className="flex flex-col items-center">
            <span className="text-3xl md:text-5xl font-serif text-gold font-extrabold">100%</span>
            <span className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-widest mt-2">Custom Measurements</span>
          </motion.div>
          <motion.div initial={{ scale: 0.95 }} whileInView={{ scale: 1 }} className="flex flex-col items-center">
            <span className="text-3xl md:text-5xl font-serif text-gold font-extrabold">5,000+</span>
            <span className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-widest mt-2">Grooms Styled</span>
          </motion.div>
        </div>

        {/* Module 2.5: Live Showroom Visual Exhibits */}
        <div id="showroom-gallery" className="mb-24 space-y-10">
          <div className="text-center">
            <span className="text-gold uppercase tracking-[0.25em] text-xs font-serif font-semibold">Step Inside The House of Royalty</span>
            <h3 className="text-2xl md:text-3xl font-serif text-gold-light mt-1 mb-3">Nagori Gate Showroom Atmosphere</h3>
            <p className="text-xs text-gray-400 max-w-lg mx-auto leading-relaxed">
              Verify our physical presence with real photograph snapshots of our luxury interiors & imperial custom inventories registered on Google Maps.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {/* Showroom Photo 1: Interior and Setup */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative border border-gold/20 p-3 bg-charcoalLight/20 backdrop-blur-md rounded-none overflow-hidden hover:border-gold/50 transition-all duration-300"
            >
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-gold" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-gold" />
              
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-black border border-gold/10">
                <img 
                  src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAHcrRAGG0gp17o1MnQ0ws1ddNy2t3F0_CRPdUDMci44JNjVCgGl7oRd8498q28m_P6FWNziVG0GVMjj319Gx2I5O2tBSacP6yZ7yMqMwQ4V5pGZYE2HkzcNbXq8oKof8ftsLLOdfWs-5pY=w1200"
                  alt="Regal Showroom Heritage Interior"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90" />
                <span className="absolute bottom-3 left-3 text-[9px] font-mono bg-maroon/90 text-gold-light tracking-widest uppercase border border-gold/30 px-2 py-0.5">
                  1. Showroom Lounge
                </span>
              </div>
              
              <div className="mt-3 text-left">
                <h4 className="font-serif text-gold-light text-sm">Imperial Seating</h4>
                <p className="text-[11px] text-gray-400 leading-relaxed mt-1">
                  Experience personal royal custom draper trials in our premium Jodhpur lounge.
                </p>
              </div>
            </motion.div>

            {/* Showroom Photo 2: Premium Velvet & Raw Silk Outfits Display */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative border border-gold/20 p-3 bg-charcoalLight/20 backdrop-blur-md rounded-none overflow-hidden hover:border-gold/50 transition-all duration-300"
            >
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-gold" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-gold" />
              
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-black border border-gold/10">
                <img 
                  src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAG2MOxE9-whaMd6EGw4H0qLK-OMtjHaysrsxic2vA21KoK_VhkE-jJNqfaf9JSpNj-ngOSs9Xzu16Ya_9y0jZfMXxuc0sja0OASc-hqTe_p5Y0VfCEsjuvn4szR207yHczFO3g5p34f2hzm=w1200"
                  alt="Shree Dulhe Raja Rajput Sherwani Wear"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90" />
                <span className="absolute bottom-3 left-3 text-[9px] font-mono bg-maroon/90 text-gold-light tracking-widest uppercase border border-gold/30 px-2 py-0.5">
                  2. Zardozi Sherwanis
                </span>
              </div>
              
              <div className="mt-3 text-left">
                <h4 className="font-serif text-gold-light text-sm">Bespoke Embroidery</h4>
                <p className="text-[11px] text-gray-400 leading-relaxed mt-1">
                  Browse physical premium velvet jackets, pure banarasi fabrics, and waistcoats.
                </p>
              </div>
            </motion.div>

            {/* Showroom Photo 3: Custom Traditional Safas & Store Front Exhibit */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative border border-gold/20 p-3 bg-charcoalLight/20 backdrop-blur-md rounded-none overflow-hidden hover:border-gold/50 transition-all duration-300"
            >
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-gold" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-gold" />
              
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-black border border-gold/10">
                <img 
                  src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAGzm-kh7qU_mOEOW2TwBwZ272NAnKDcH4OKdKtOgsUKxpU1FUvdCWiDAOPWDl_q3TM2ITGbxVVvVTcJfuWonjIGDQZ2ZD18Ua3GS7Jv0r7NMXSX7LXA6Hc__mquPmZAXgLsPFCm6AsyOoAa=w1200"
                  alt="Traditional Safa Turbans Store Front"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90" />
                <span className="absolute bottom-3 left-3 text-[9px] font-mono bg-maroon/90 text-gold-light tracking-widest uppercase border border-gold/30 px-2 py-0.5">
                  3. Storefront Exhibits
                </span>
              </div>
              
              <div className="mt-3 text-left">
                <h4 className="font-serif text-gold-light text-sm">Imperial Turbans</h4>
                <p className="text-[11px] text-gray-400 leading-relaxed mt-1">
                  Adorn hand-draped Panchrangi Safas and experience native Marwar tailoring mastery.
                </p>
              </div>
            </motion.div>

            {/* Showroom Photo 4: Exquisite Bridal / Groom Royal Fabric Display (The new one) */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative border border-gold/20 p-3 bg-charcoalLight/20 backdrop-blur-md rounded-none overflow-hidden hover:border-gold/50 transition-all duration-300"
            >
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-gold" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-gold" />
              
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-black border border-gold/10">
                <img 
                  src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAGCboqkFVfX42Jos-LQljE3slhER0enISOqJwN9a5C5tdCmuk0XpajJ855ZvBcWdAuOTDLhx26q0pLypnZMPTg2ku9fojin0d53hQ1f59QEguOQ0dhsQN_o5f1DQDMledUsJAFYIQ=w1200"
                  alt="Dulhe Raja Bespoke Wedding Suit Catalog"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90" />
                <span className="absolute bottom-3 left-3 text-[9px] font-mono bg-maroon/90 text-gold-light tracking-widest uppercase border border-gold/30 px-2 py-0.5">
                  4. Bridal & Groom Suit
                </span>
              </div>
              
              <div className="mt-3 text-left">
                <h4 className="font-serif text-gold-light text-sm">Bespoke Fitting Suite</h4>
                <p className="text-[11px] text-gray-400 leading-relaxed mt-1">
                  Behold our masterfully woven custom fabrics with intricate motifs styled for modern grooms.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Module 3: Customer Reviews Slider Section */}
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="text-gold uppercase tracking-[0.2em] text-xs font-serif font-medium">Genuine Wedding Testimonials</span>
            <h3 className="text-2xl md:text-3xl font-serif text-gold-light mt-1">Honorable Words from Rajputi Families</h3>
          </div>

          <div className="relative min-h-[280px] bg-charcoalLight/25 border border-gold/10 p-8 md:p-12 backdrop-blur-md rounded-none">
            {/* Absolute Watermark quote icon */}
            <Quote className="absolute right-8 bottom-6 w-24 h-24 text-gold/[0.03] pointer-events-none" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeReviewIndex}
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -10 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col h-full justify-between"
              >
                <div>
                  {/* Ornate Gold Star rating */}
                  <div className="flex text-gold space-x-1 mb-5 justify-center">
                    {[...Array(REVIEWS[activeReviewIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>

                  {/* Core master headline requested in master prompt */}
                  <h4 className="text-lg md:text-xl font-serif font-semibold text-center text-gold-light tracking-wide mb-4">
                    &ldquo;{REVIEWS[activeReviewIndex].highlightText}&rdquo;
                  </h4>

                  {/* Context of review */}
                  <p className="text-sm text-gray-300 text-center leading-relaxed italic max-w-2xl mx-auto mb-6 font-sans">
                    {REVIEWS[activeReviewIndex].snippet}
                  </p>
                </div>

                {/* Person details */}
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full border border-gold/30 bg-maroon/20 flex items-center justify-center text-gold-light mb-2">
                    <User className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-serif font-semibold text-ivory">{REVIEWS[activeReviewIndex].name}</span>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-gold mt-0.5">
                    {REVIEWS[activeReviewIndex].userBadge} • {REVIEWS[activeReviewIndex].date}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Navigation controllers */}
            <div className="absolute top-1/2 -translate-y-1/2 left-2 md:-left-6">
              <button
                id="review-prev-btn"
                onClick={prevReview}
                className="w-10 h-10 rounded-none bg-maroon border border-gold/50 flex items-center justify-center text-gold hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>

            <div className="absolute top-1/2 -translate-y-1/2 right-2 md:-right-6">
              <button
                id="review-next-btn"
                onClick={nextReview}
                className="w-10 h-10 rounded-none bg-maroon border border-gold/50 flex items-center justify-center text-gold hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
