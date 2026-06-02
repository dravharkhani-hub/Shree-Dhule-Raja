import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Users, BarChart3, Clock, Settings2, ShieldCheck, RefreshCw, Smartphone, TrendingUp, Sparkles, X, PlusCircle, Check, Map } from "lucide-react";
import { Lead, Booking, Analytics } from "../types";

interface AICrmDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  analyticsTriggerRefresher: number;
}

export default function AICrmDashboard({ isOpen, onClose, analyticsTriggerRefresher }: AICrmDashboardProps) {
  const [activeTab, setActiveTab] = useState<"leads" | "bookings" | "analytics" | "heatmap">("analytics");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchDashboardState();
    }
  }, [isOpen, analyticsTriggerRefresher]);

  const fetchDashboardState = async () => {
    setLoading(true);
    try {
      const [leadsRes, bookingsRes, analyticsRes] = await Promise.all([
        fetch("/api/leads").then((r) => r.json()),
        fetch("/api/bookings").then((r) => r.json()),
        fetch("/api/analytics").then((r) => r.json())
      ]);

      setLeads(leadsRes);
      setBookings(bookingsRes);
      setAnalytics(analyticsRes);
    } catch (err) {
      console.error("Error loading CRM state:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleBookingCheckIn = async (id: string) => {
    // In-Memory state update fallback
    setBookings(prev => 
      prev.map(b => b.id === id ? { ...b, status: "Checked In" } : b)
    );
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 30 }}
        className="bg-[#121212] border border-gold/30 w-full max-w-5xl h-[90vh] flex flex-col justify-between shadow-2xl overflow-hidden relative"
      >
        
        {/* Top Banner decoration */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-maroon via-gold to-maroon" />

        {/* Dashboard Header */}
        <div className="p-6 bg-charcoal border-b border-gold/15 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 border border-gold bg-maroon/20 flex items-center justify-center text-gold">
              <Settings2 className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[9px] font-mono bg-gold/10 text-gold px-2 py-0.5 border border-gold/20 uppercase tracking-widest font-semibold rounded">Owner Console</span>
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />
              </div>
              <h2 className="text-lg md:text-xl font-serif text-gold-light tracking-wide mt-1">Shree Dulhe Raja CRM & Live Analytics Console</h2>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={fetchDashboardState}
              className="p-2 border border-gold/20 hover:border-gold/50 text-gold hover:text-white transition-all bg-charcoalLight/30 cursor-pointer"
              title="Refresh live charts"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>
            <button
              onClick={onClose}
              className="p-2 border border-gold/20 hover:border-gold/50 text-gold hover:text-white transition-all bg-charcoalLight/30 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Inner Tabs selectors */}
        <div className="flex border-b border-gold/10 bg-black/40 text-xs">
          {[
            { id: "analytics", label: "Live Analytics & Funnel", icon: BarChart3 },
            { id: "leads", label: "AI Raw Leads CRM", icon: Users },
            { id: "bookings", label: "Custom Fittings Appointments", icon: Clock },
            { id: "heatmap", label: "Store Layout Hotspots", icon: Map }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 py-3 px-4 border-r border-gold/10 font-serif tracking-widest uppercase text-[10px] md:text-xs text-center flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-maroon text-gold-light font-bold"
                    : "text-gray-400 hover:text-gold hover:bg-charcoalLight/10"
                }`}
              >
                <Icon className="w-3.5 h-3.5 text-gold" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Display workspace views */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 text-left">
          
          <AnimatePresence mode="wait">
            
            {/* Tab 1: Live Analytics & Funnels */}
            {activeTab === "analytics" && analytics && (
              <motion.div
                key="analytics-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                {/* Micro KPIs layout */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-charcoal/40 p-4 border border-gold/10">
                    <span className="text-[10px] uppercase tracking-widest text-gray-400 font-mono">Total Page Views</span>
                    <p className="text-2xl md:text-3xl font-serif text-gold-light font-extrabold mt-1">{analytics.pageViews}</p>
                  </div>
                  <div className="bg-charcoal/40 p-4 border border-gold/10">
                    <span className="text-[10px] uppercase tracking-widest text-gray-400 font-mono">WhatsApp Enquiries</span>
                    <p className="text-2xl md:text-3xl font-serif text-gold-light font-extrabold mt-1">{analytics.clicks.whatsapp}</p>
                  </div>
                  <div className="bg-charcoal/40 p-4 border border-gold/10">
                    <span className="text-[10px] uppercase tracking-widest text-gray-400 font-mono">Hotline Direct Calls</span>
                    <p className="text-2xl md:text-3xl font-serif text-gold-light font-extrabold mt-1">{analytics.clicks.call}</p>
                  </div>
                  <div className="bg-charcoal/40 p-4 border border-gold/10">
                    <span className="text-[10px] uppercase tracking-widest text-gray-400 font-mono">Consult Bookings Done</span>
                    <p className="text-2xl md:text-3xl font-serif text-gold-light font-extrabold mt-1">{analytics.clicks.booking}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Conversion Funnel visually designed */}
                  <div className="lg:col-span-7 bg-charcoal/40 p-6 border border-gold/10">
                    <h3 className="font-serif text-gold-light text-sm tracking-wide uppercase border-b border-gold/10 pb-2 mb-4">
                      Wedding Stylist Conversion Funnel
                    </h3>
                    
                    <div className="space-y-4">
                      {[
                        { step: "Landed on Website", val: analytics.funnel.landed, percentage: 100 },
                        { step: "Scrolled Collections", val: analytics.funnel.explored, percentage: Math.round((analytics.funnel.explored / analytics.funnel.landed) * 100) },
                        { step: "consulted AI Decor & Outfitter", val: analytics.funnel.ai_assistant, percentage: Math.round((analytics.funnel.ai_assistant / analytics.funnel.landed) * 100) },
                        { step: "Engaged Fit Book/Contact", val: analytics.funnel.booked_or_contacted, percentage: Math.round((analytics.funnel.booked_or_contacted / analytics.funnel.landed) * 100) }
                      ].map((item, idx) => (
                        <div key={idx} className="space-y-1">
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-gray-300 font-mono uppercase text-[10px]">{idx + 1}. {item.step}</span>
                            <span className="text-gold font-mono">{item.val} ({item.percentage}%)</span>
                          </div>
                          <div className="w-full bg-black h-2.5 overflow-hidden border border-gold/10">
                            <div className="bg-gradient-to-r from-maroon to-gold h-full" style={{ width: `${item.percentage}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Real-Time Live Activity Event Logger */}
                  <div className="lg:col-span-5 bg-charcoal/40 p-6 border border-gold/10 flex flex-col justify-between">
                    <h3 className="font-serif text-gold-light text-sm tracking-wide uppercase border-b border-gold/10 pb-2 mb-3">
                      Live Stream Activity Logger
                    </h3>

                    <div className="flex-1 overflow-y-auto space-y-2.5 max-h-48 pr-2 font-mono text-[10px]">
                      {analytics.logs.map((log) => (
                        <div key={log.id} className="p-2 bg-black/50 border-l-2 border-gold flex justify-between items-start space-x-2">
                          <span className="text-gray-300">{log.event}</span>
                          <span className="text-gray-500 text-[8px] flex-shrink-0">{new Date(log.timestamp).toLocaleTimeString()}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Tab 2: AI Raw Leads CRM with segmentations */}
            {activeTab === "leads" && (
              <motion.div
                key="leads-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div className="flex justify-between items-center pb-3 border-b border-gold/10">
                  <span className="text-xs font-mono uppercase text-gold">Captured Bride & Groom Style Profiles ({leads.length})</span>
                  <span className="text-[10px] text-gray-500 font-mono">Segmented by budget metrics</span>
                </div>

                <div className="space-y-4">
                  {leads.length === 0 ? (
                    <div className="py-12 text-center text-gray-500 text-xs font-sans">No leads captured yet. Try submitting the Style Matchmaker form on the website to see live entries.</div>
                  ) : (
                    leads.map((lead) => {
                      const isHighBudget = lead.budget?.includes("₹60,000") || lead.budget?.includes("₹1,20,000");
                      return (
                        <div key={lead.id} className="bg-charcoal/40 p-5 border border-gold/15 flex flex-col sm:flex-row justify-between sm:items-center gap-4 relative">
                          <div className="absolute top-2 right-2 flex space-x-2">
                            {isHighBudget && (
                              <span className="px-2 py-0.5 bg-maroon/80 border border-gold text-[8px] text-gold-light uppercase tracking-widest rounded-full font-serif">
                                High Budget Groom
                              </span>
                            )}
                            <span className="px-2 py-0.5 bg-green-950/80 border border-green-500/30 text-[8px] text-green-300 uppercase tracking-widest rounded-full font-serif">
                              AI Qualified
                            </span>
                          </div>

                          <div className="space-y-1.5">
                            <h4 className="font-serif text-gold-light text-md font-bold">{lead.name}</h4>
                            
                            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-gray-300">
                              <div><span className="text-gray-500 font-mono uppercase text-[9px]">Phone:</span> <span className="font-mono text-gold-light">{lead.phone}</span></div>
                              <div><span className="text-gray-500 font-mono uppercase text-[9px]">Wedding:</span> {lead.weddingDate}</div>
                              <div><span className="text-gray-500 font-mono uppercase text-[9px]">Budget:</span> {lead.budget}</div>
                              <div><span className="text-gray-500 font-mono uppercase text-[9px]">Preference:</span> {lead.preference}</div>
                            </div>
                            
                            <p className="text-[11px] text-gray-400 italic font-sans m-0">{lead.notes}</p>
                          </div>

                          <div className="flex-shrink-0 flex sm:flex-col gap-2">
                            <a
                              href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, "")}`}
                              target="_blank"
                              rel="noreferrer"
                              className="px-3.5 py-1.5 bg-green-700 hover:bg-green-800 text-white text-[10px] uppercase font-serif tracking-wider text-center cursor-pointer"
                            >
                              Message WhatsApp
                            </a>
                            <button className="px-3.5 py-1.5 bg-charcoal border border-gold/20 hover:border-gold/50 text-gold-light text-[10px] uppercase font-serif tracking-wider transition-colors cursor-pointer">
                              Dispatch automated follow-up
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </motion.div>
            )}

            {/* Tab 3: Structured Appointments calendar */}
            {activeTab === "bookings" && (
              <motion.div
                key="bookings-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div className="flex justify-between items-center pb-3 border-b border-gold/10">
                  <span className="text-xs font-mono uppercase text-gold">Showroom Fittings Schedule ({bookings.length})</span>
                  <span className="text-[10px] text-gray-500 font-mono">Location: Nagori Gate, Mahamandir Circle Jodhpur</span>
                </div>

                <div className="space-y-3">
                  {bookings.map((booking) => (
                    <div key={booking.id} className="bg-charcoal/30 border border-gold/10 p-4 flex justify-between items-center">
                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className="font-serif text-ivory font-bold">{booking.name}</h4>
                          <span className="text-[9px] font-mono bg-maroon/20 text-gold-light px-1.5 border border-gold/20 rounded uppercase">
                            {booking.service}
                          </span>
                        </div>
                        <div className="text-xs text-gray-300 mt-1 flex space-x-4">
                          <span>Phone: <span className="font-mono text-gold-light">{booking.phone}</span></span>
                          <span className="text-gray-500">|</span>
                          <span>Consult Time: {booking.date} at {booking.time}</span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3">
                        <span className={`text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 border ${
                          booking.status === 'Confirmed' || booking.status === 'Checked In'
                            ? "border-green-500/30 text-green-300 bg-green-950/20"
                            : "border-gold/30 text-gold bg-gold/5"
                        }`}>
                          {booking.status}
                        </span>

                        {booking.status !== 'Checked In' && (
                          <button
                            onClick={() => handleBookingCheckIn(booking.id!)}
                            className="p-1 px-3.5 py-1 bg-maroon border border-gold/40 text-gold-light text-[10px] font-serif uppercase tracking-widest hover:bg-maroon-dark transition-colors cursor-pointer"
                          >
                            Ready fitting check-in
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Tab 4: Page hotspot click heatmaps */}
            {activeTab === "heatmap" && (
              <motion.div
                key="heatmap-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6 text-center"
              >
                <div className="text-left pb-3 border-b border-gold/10">
                  <h4 className="font-serif text-gold-light text-md uppercase">UX Hotspot Heatmap Index</h4>
                  <p className="text-xs text-gray-400 mt-1">Simulated click density metric on the customer landing page.</p>
                </div>

                <div className="relative max-w-2xl mx-auto border border-gold/25 p-4 bg-black/60 aspect-[16/9] flex flex-col justify-between rounded-lg overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(124,22,46,0.2),transparent_60%)]" />
                  
                  {/* Decorative map elements */}
                  <div className="grid grid-cols-2 gap-4 h-full relative z-10 text-[10px] font-mono uppercase text-gray-400">
                    <div className="border border-dashed border-gold/10 p-3 flex flex-col justify-between bg-charcoal/20">
                      <span>1. HERO CALL TO ACTION BOUNDARY</span>
                      <div className="flex items-center space-x-2">
                        <span className="w-3.5 h-3.5 rounded-full bg-[#FF4500] animate-ping" />
                        <span className="text-red-400">HIGH DENSITY (65% clicks)</span>
                      </div>
                    </div>

                    <div className="border border-dashed border-gold/10 p-3 flex flex-col justify-between bg-charcoal/20">
                      <span>2. CURATED COLLECTION CARDS</span>
                      <div className="flex items-center space-x-2">
                        <span className="w-3.5 h-3.5 rounded-full bg-[#FFA500] animate-ping" />
                        <span className="text-orange-400">MEDIUM DENSITY (42% clicks)</span>
                      </div>
                    </div>

                    <div className="border border-dashed border-gold/10 p-3 flex flex-col justify-between bg-charcoal/20">
                      <span>3. AI STYLE QUIZ SYSTEM</span>
                      <div className="flex items-center space-x-2">
                        <span className="w-3.5 h-3.5 rounded-full bg-[#FF1493] animate-ping" style={{ animationDuration: '1.2s' }} />
                        <span className="text-pink-400">ULTRA DENSITY (88% submissions)</span>
                      </div>
                    </div>

                    <div className="border border-dashed border-gold/10 p-3 flex flex-col justify-between bg-charcoal/20">
                      <span>4. MAPS & WhatsApp WIDGETS</span>
                      <div className="flex items-center space-x-2">
                        <span className="w-3.5 h-3.5 rounded-full bg-green-500 animate-ping" style={{ animationDuration: '2s' }} />
                        <span className="text-green-400">STABLE ACTION (55% conversions)</span>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-orange-400 font-sans border border-orange-500/20 max-w-lg mx-auto p-3">
                  ⚠️ Note: Click density index points heavily to the **AI Style Quiz System** as our major acquisition channel. Keep Jodhpur customized stock active!
                </p>
              </motion.div>
            )}

          </AnimatePresence>

        </div>

        {/* Console Footing */}
        <div className="p-4 bg-black/60 border-t border-gold/15 flex flex-col sm:flex-row items-center justify-between text-[10px] text-gray-400 text-center gap-2">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-gold" />
            <span>Database state saved in memory securely proxying server APIs.</span>
          </div>
          <div>ESTD 2026 • JODHPUR • MARRIAGE REGISTRY SECURED</div>
        </div>

      </motion.div>
    </div>
  );
}
