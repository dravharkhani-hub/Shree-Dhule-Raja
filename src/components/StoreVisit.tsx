import React from "react";
import { MapPin, Phone, MessageSquare, Compass, ExternalLink, CalendarDays } from "lucide-react";
import { DESIGN_ACCENTS } from "../data";

interface StoreVisitProps {
  onBookAppointment: () => void;
  onTrackAction: (eventType: string) => void;
}

export default function StoreVisit({ onBookAppointment, onTrackAction }: StoreVisitProps) {
  
  const handleDirectionsClick = () => {
    onTrackAction("explore");
    window.open(DESIGN_ACCENTS.storeLocation.directionUrl, "_blank");
  };

  const handlePhoneClick = () => {
    onTrackAction("call");
    window.open(`tel:${DESIGN_ACCENTS.storeLocation.phone.replace(/\s+/g, "")}`);
  };

  const handleWhatsAppClick = () => {
    onTrackAction("whatsapp");
    const msg = encodeURIComponent("Khamma Ghani! Shree Dulhe Raja Store, I am looking to visit your showroom. Can you guide me on the best time for sherwani trials?");
    window.open(`https://wa.me/${DESIGN_ACCENTS.storeLocation.whatsapp}?text=${msg}`, "_blank");
  };

  return (
    <section id="visit" className="py-24 bg-charcoal text-ivory relative overflow-hidden">
      
      {/* Structural Gold Dividers */}
      <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block: Traditional Address Info Card */}
          <div className="lg:col-span-5 text-left space-y-8">
            <div>
              <span className="text-gold uppercase tracking-[0.2em] text-xs font-serif font-semibold block mb-2">Heritage Jodhpur Store Experience</span>
              <h2 className="text-3xl md:text-5xl font-serif text-gold-light tracking-tight">Visit Our Showroom</h2>
              <p className="text-xs text-gray-400 font-mono tracking-widest uppercase mt-2">Where fitting dreams become physical reality</p>
            </div>

            <p className="text-sm text-gray-300 leading-relaxed font-sans">
              Welcome to the ultimate showroom. Meet our master tailors, touch the premium quality velvet and brocade textures in person, and run complete fitting trials with custom refreshments.
            </p>

            {/* Address parameters */}
            <div className="space-y-4">
              <div className="flex items-start space-x-4 border-b border-gold/10 pb-4">
                <div className="w-10 h-10 border border-gold/30 bg-maroon/10 flex items-center justify-center text-gold flex-shrink-0 mt-1">
                  <MapPin className="w-5 h-5 animate-bounce" />
                </div>
                <div>
                  <h4 className="font-serif text-sm uppercase text-gold-light font-medium tracking-widest">Showroom Location</h4>
                  <p className="text-sm text-gray-300 mt-1 leading-snug">
                    Shree Dulhe Raja Mens Ethnic Wear, <br />
                    Nagori Gate Kila Road, Mahamandir Circle, <br />
                    Jodhpur, Rajasthan — 342006
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 border-b border-gold/10 pb-4">
                <div className="w-10 h-10 border border-gold/30 bg-maroon/10 flex items-center justify-center text-gold flex-shrink-0 mt-1">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-sm uppercase text-gold-light font-medium tracking-widest">Groom Hotline Enquiries</h4>
                  <p className="text-sm text-gray-300 mt-1 font-mono hover:text-gold transition-colors">
                    +91 91166 21115 sa
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 border border-gold/30 bg-maroon/10 flex items-center justify-center text-gold flex-shrink-0 mt-1">
                  <CalendarDays className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-sm uppercase text-gold-light font-medium tracking-widest">Store Schedule</h4>
                  <p className="text-sm text-gray-300 mt-1 font-sans">
                    Opened Daily: 10:30 AM — 9:30 PM <br />
                    (Prior reservation recommended for dedicated wedding consultations)
                  </p>
                </div>
              </div>
            </div>

            {/* Multi conversion CTA block */}
            <div className="flex flex-wrap gap-3 pt-4">
              
              <button
                onClick={handleDirectionsClick}
                className="px-5 py-3 bg-maroon text-gold-light border border-gold/60 hover:bg-[#8f1d39] transition-all text-xs tracking-widest font-serif uppercase cursor-pointer flex items-center space-x-2"
              >
                <Compass className="w-4 h-4 mr-1 text-gold" />
                <span>One-Click Directions</span>
              </button>

              <button
                onClick={handleWhatsAppClick}
                className="px-5 py-3 bg-charcoalLight/60 text-green-400 hover:text-white border border-green-500/30 hover:border-green-500 transition-all text-xs tracking-wider font-semibold cursor-pointer flex items-center space-x-2"
              >
                <MessageSquare className="w-4 h-4 mr-1 text-green-500" />
                <span>WhatsApp Store Chat</span>
              </button>

              <button
                onClick={handlePhoneClick}
                className="px-5 py-3 bg-charcoalLight/30 text-gray-300 hover:text-gold border border-gold/15 hover:border-gold/40 transition-all text-xs tracking-widest font-serif uppercase cursor-pointer flex items-center space-x-1.5"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Hotline</span>
              </button>

            </div>
          </div>

          {/* Right Block: Pure Artistically Woven Sandstone Geo-Map Replica */}
          <div className="lg:col-span-7 h-full w-full">
            <div className="relative border border-gold/20 p-4 bg-charcoalLight/25 backdrop-blur-md rounded-none overflow-hidden aspect-[4/3] flex flex-col justify-between select-none luxury-glow">
              
              <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_70%_30%,rgba(124,22,46,0.1),transparent_70%)]" strokeDasharray="5,5" />

              {/* Geo Vector Line Art describing Jodhpur's Mahamandir Circle */}
              <svg viewBox="0 0 500 375" className="absolute inset-0 w-full h-full opacity-35" fill="none" stroke={DESIGN_ACCENTS.colors.gold} strokeWidth="1">
                {/* Circular roads grid */}
                <circle cx="350" cy="180" r="45" strokeWidth="1.5" />
                <circle cx="350" cy="180" r="90" strokeDasharray="5,5" />
                
                {/* Main highways */}
                <line x1="50" y1="180" x2="305" y2="180" strokeWidth="2" />
                <line x1="395" y1="180" x2="480" y2="180" strokeWidth="2" strokeDasharray="10,5" />
                <line x1="350" y1="10" x2="350" y2="135" strokeWidth="2" />
                <line x1="350" y1="225" x2="350" y2="350" strokeWidth="2" />

                {/* Fort Hill landmark */}
                <polygon points="120,40 210,120 180,180 100,200" strokeWidth="0.5" strokeDasharray="3,3" />

                {/* Descriptive map labels of Jodhpur landmarks */}
                <text x="140" y="70" fill={DESIGN_ACCENTS.colors.goldLight} fontSize="9" letterSpacing="1" className="font-serif">MEHRANGARH HILL ROAD</text>
                <text x="310" y="184" fill={DESIGN_ACCENTS.colors.gold} fontSize="8" className="font-mono">MAHAMANDIR CIRCLE</text>
                <text x="110" y="240" fill={DESIGN_ACCENTS.colors.goldLight} fontSize="9" letterSpacing="1" className="font-serif">NAGORI GATE ROAD</text>
              </svg>

              {/* Physical Showroom Pin overlay */}
              <div 
                className="absolute left-[54%] top-[45%] z-20 flex flex-col items-center cursor-pointer" 
                onClick={handleDirectionsClick}
                title="Click to load standard Google Map"
              >
                <span className="w-3.5 h-3.5 rounded-full bg-red-600 animate-ping absolute top-0" />
                <div className="bg-maroon border border-gold p-3.5 flex flex-col items-center shadow-2xl relative translate-y-[-10px] scale-110">
                  <span className="text-gold font-serif text-[10px] font-bold uppercase tracking-widest leading-none">SHREE DULHE RAJA</span>
                  <span className="text-[8px] text-gray-300 font-sans mt-1">★ 4.9 RATED STORE</span>
                  
                  {/* Small architectural bracket bottom */}
                  <div className="absolute -bottom-1.5 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-maroon border-r border-b border-gold rotate-45" />
                </div>
              </div>

              {/* Bottom Card explaining Directions */}
              <div className="mt-auto relative z-10 p-5 bg-black/80 border border-gold/15 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="font-serif text-gold-light text-xs font-bold leading-none uppercase">Need standard GPS?</h4>
                  <p className="text-[10px] text-gray-400 font-sans mt-1.5 leading-snug">Redirects to our certified Google Maps registry showing real-life Storefront pictures instantly.</p>
                </div>
                
                <button
                  onClick={handleDirectionsClick}
                  className="px-3 py-2 bg-maroon hover:bg-[#8f1d39] text-gold-light text-[10px] font-mono tracking-wider uppercase flex items-center space-x-1.5 cursor-pointer"
                >
                  <span>Launch Google Maps</span>
                  <ExternalLink className="w-3 h-3 text-gold" />
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
