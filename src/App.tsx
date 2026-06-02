import React, { useState, useEffect } from "react";
import { ArrowRight, Settings, Phone, Calendar, Compass, ShieldCheck, Heart, Sparkles, Star } from "lucide-react";
import Hero from "./components/Hero";
import Collection from "./components/Collection";
import Story from "./components/Story";
import StoreVisit from "./components/StoreVisit";
import AIOutfitAssistant from "./components/AIOutfitAssistant";
import AICrmDashboard from "./components/AICrmDashboard";
import FloatingWidgets from "./components/FloatingWidgets";

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isCrmOpen, setIsCrmOpen] = useState(false);
  const [analyticsRefreshKey, setAnalyticsRefreshKey] = useState(0);
  const [outfitPromptForAssistant, setOutfitPromptForAssistant] = useState<string | null>(null);

  // Trigger page land implicit analytics metric on startup
  useEffect(() => {
    trackUserEvent("page_view");
  }, []);

  const trackUserEvent = async (eventType: string) => {
    try {
      await fetch("/api/analytics/event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ eventType })
      });
      // Force refreshing the CRM analytics state if the dashboard lies active
      setAnalyticsRefreshKey((prev) => prev + 1);
    } catch (_) {}
  };

  const handleBookingSuccess = () => {
    trackUserEvent("booking");
  };

  const handleBookProductVisit = (productName: string) => {
    trackUserEvent("booking");
    setIsBookingOpen(true);
    // Focus or insert product into chat proxy notes
    console.log(`Product visit booking triggered: ${productName}`);
  };

  const handleStyleAssistantProduct = (productName: string) => {
    trackUserEvent("ai_assistant_start");
    setOutfitPromptForAssistant(productName);
    // Scroll smoothly to AI Assistant container
    const sec = document.getElementById("ai-assistant");
    if (sec) {
      sec.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bg-charcoal text-ivory min-h-screen font-sans selection:bg-gold selection:text-charcoal relative pt-12 overflow-x-hidden">
      
      {/* Background Dotted Radial Texture from Artistic Flair */}
      <div 
        className="absolute inset-0 opacity-[0.04] pointer-events-none z-0"
        style={{ 
          backgroundImage: "radial-gradient(#D4AF37 0.5px, transparent 0.5px)", 
          backgroundSize: "24px 24px" 
        }} 
      />
      
      {/* 1. CURATED NAVIGATION MENU BAR */}
      <header className="fixed top-8 sm:top-12 inset-x-0 z-30 transition-all duration-300 px-4 max-w-7xl mx-auto">
        <div className="bg-charcoal/80 backdrop-blur-md border border-gold/20 hover:border-gold/30 px-6 py-4 flex items-center justify-between shadow-2xl transition-all duration-300 relative">
          
          {/* Brand Monogram Moniker */}
          <a href="#hero" className="flex flex-col items-start leading-none group cursor-pointer select-none">
            <span className="text-[9px] text-gold tracking-[0.3em] font-serif font-bold group-hover:text-gold-light transition-colors">
              SHREE DULHE RAJA
            </span>
            <span className="text-[13px] text-ivory tracking-widest font-serif font-black mt-1 uppercase">
              श्री दूल्हे राजा
            </span>
          </a>

          {/* Desktop Nav Actions */}
          <nav className="hidden lg:flex items-center space-x-8 text-[11px] font-serif tracking-[0.2em] uppercase">
            <a 
              href="#collection" 
              onClick={() => trackUserEvent("explore")}
              className="text-gray-300 hover:text-gold transition-colors hover:underline"
            >
              Collection
            </a>
            <a 
              href="#story" 
              onClick={() => trackUserEvent("explore")}
              className="text-gray-300 hover:text-gold transition-colors hover:underline"
            >
              Our Story
            </a>
            <a 
              href="#ai-assistant" 
              onClick={() => trackUserEvent("ai_assistant_start")}
              className="text-gray-300 hover:text-gold transition-colors hover:underline"
            >
              Style Matcher
            </a>
            <a 
              href="#visit" 
              onClick={() => trackUserEvent("explore")}
              className="text-gray-300 hover:text-gold transition-colors hover:underline"
            >
              Jodhpur Showroom
            </a>
          </nav>

          {/* Call Conversions, Fitting book & Interactive CRM Toggle */}
          <div className="flex items-center space-x-3.5">
            {/* Direct Admin CRM key button */}
            <button
              onClick={() => {
                setAnalyticsRefreshKey(prev => prev + 1);
                setIsCrmOpen(true);
              }}
              className="p-2 border border-gold/40 hover:border-gold bg-maroon/10 hover:bg-gold/10 text-gold hover:text-white transition-all duration-300 cursor-pointer flex items-center space-x-1.5"
              title="Open Merchant CRM & Click Live Analytics"
              id="crm-dashboard-toggle-btn"
            >
              <Settings className="w-4 h-4 text-gold animate-spin" style={{ animationDuration: '10s' }} />
              <span className="text-[9px] font-serif tracking-widest uppercase hidden md:inline">Live CRM</span>
            </button>

            {/* Book Schedule direct slot click */}
            <button
              onClick={() => {
                trackUserEvent("booking");
                setIsBookingOpen(true);
              }}
              className="px-4 py-2 bg-maroon text-gold-light hover:bg-[#8f1d39] border border-gold/50 text-[10px] sm:text-xs font-serif tracking-widest uppercase transition-all duration-300 hover:shadow-[0_0_12px_rgba(212,175,55,0.3)] cursor-pointer"
            >
              Book Fitting
            </button>
          </div>

        </div>
      </header>

      {/* 2. CORE IMMERSIVE MODULES SECTIONS */}
      <main className="space-y-0">
        
        {/* Cinematic landing hero */}
        <Hero 
          onExplore={() => {
            trackUserEvent("explore");
            document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" });
          }}
          onBookVisit={() => {
            trackUserEvent("booking");
            setIsBookingOpen(true);
          }}
          onAssistant={() => {
            trackUserEvent("ai_assistant_start");
            document.getElementById("ai-assistant")?.scrollIntoView({ behavior: "smooth" });
          }}
        />

        {/* Inventory showcase with custom manual image uploader */}
        <Collection 
          onStyleAssistProduct={handleStyleAssistantProduct}
          onBookProductVisit={handleBookProductVisit}
        />

        {/* Narrative, counters and client slider reviews */}
        <Story />

        {/* AI Outfit Matcher Bot & Lead capturers */}
        <AIOutfitAssistant 
          onLeadCaptured={() => {
            setAnalyticsRefreshKey(prev => prev + 1);
          }}
          overrideFirstProductPrompt={outfitPromptForAssistant}
          resetOverride={() => setOutfitPromptForAssistant(null)}
        />

        {/* Landmark Directions showroom visit schedules */}
        <StoreVisit 
          onBookAppointment={() => setIsBookingOpen(true)}
          onTrackAction={trackUserEvent}
        />

      </main>

      {/* 3. CURATED DECORATIVE LUXURY FOOTER */}
      <footer className="bg-[#050505] border-t border-gold/15 py-16 text-gray-400 text-xs text-left relative z-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Footer monograms brand info */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-gold font-serif text-sm uppercase tracking-widest leading-none">श्री दूल्हे राजा मेंस एथनिक वियर</h4>
            <p className="text-gray-500 max-w-sm mt-2 text-xs leading-relaxed font-sans">
              Shree Dulhe Raja Mens Ethnic Wear, located beautifully in Nagori Gate Kila Road, Mahamandir Circle Jodhpur. Offering bespoke Maharaja Sherwanis, authentic traditional Rajputi Safas, and royal designer fitting procedures.
            </p>
            <div className="flex items-center space-x-1 text-gold text-xs font-serif font-semibold">
              <span>Google store rating: 4.9★</span>
              <div className="flex text-gold ml-1">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
              </div>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-3 space-y-3 font-serif uppercase tracking-wider text-[11px]">
            <h4 className="text-gold-light text-xs font-serif font-bold">Registry Directory</h4>
            <div className="flex flex-col space-y-2 text-gray-400">
              <a href="#hero" className="hover:text-gold transition-colors">↑ Royal Throne</a>
              <a href="#collection" className="hover:text-gold transition-colors">Curated Collection</a>
              <a href="#story" className="hover:text-gold transition-colors">Our Marwar Heritage</a>
              <a href="#ai-assistant" className="hover:text-gold transition-colors">Bespoke Matchmaker</a>
              <a href="#visit" className="hover:text-gold transition-colors text-gold">Physical Store directions</a>
            </div>
          </div>

          {/* Google coordinates info */}
          <div className="md:col-span-5 space-y-3">
            <h4 className="text-gold font-serif text-sm uppercase">Contact Jodhpur Hotline</h4>
            <p className="font-sans leading-relaxed text-gray-500">
              Address: Nagori Gate Kila Road, Near Mahamandir Circle Jodhpur, Rajasthan 342006 <br />
              Email Desk: support@shreedulheraja.com <br />
              Phone Direct: <span className="text-gold-light font-mono">+91 91166 21115</span>
            </p>
            
            <p className="text-[10px] text-gray-600 block mt-4 font-mono">
              Designed for luxury wedding conversions. Real-time logging holds certified. Custom sandstone gold styling.
            </p>
          </div>

        </div>

        {/* Bottom copyright alignment */}
        <div className="max-w-7xl mx-auto px-6 pt-12 mt-12 border-t border-gold/10 flex flex-col sm:flex-row items-center justify-between text-[10px] text-gray-500 text-center gap-4 uppercase font-serif tracking-widest">
          <div>© Shree Dulhe Raja Jodhpur. All Imperial Rights Reserved.</div>
          <div className="flex items-center space-x-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-maroon fill-current mx-1 animate-pulse" />
            <span>for Rajput Grooms • 2026 Season</span>
          </div>
        </div>
      </footer>

      {/* 4. HIGH-CONVERTING CONSOLE & SCHEDULERS DIALOGS */}
      <AICrmDashboard 
        isOpen={isCrmOpen} 
        onClose={() => setIsCrmOpen(false)} 
        analyticsTriggerRefresher={analyticsRefreshKey}
      />

      <FloatingWidgets 
        isBookingOpen={isBookingOpen}
        onBookingClose={() => setIsBookingOpen(false)}
        onBookingSuccess={handleBookingSuccess}
        onTrackAction={trackUserEvent}
      />

    </div>
  );
}
