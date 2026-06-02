import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, Calendar, Users, X, ShoppingBag, Gift, Ticket, MessageSquare, Compass, Scissors, Check } from "lucide-react";
import { Booking } from "../types";
import { DESIGN_ACCENTS } from "../data";

interface FloatingWidgetsProps {
  isBookingOpen: boolean;
  onBookingClose: () => void;
  onBookingSuccess: () => void;
  onTrackAction: (eventType: string) => void;
}

export default function FloatingWidgets({ isBookingOpen, onBookingClose, onBookingSuccess, onTrackAction }: FloatingWidgetsProps) {
  const [showExitPopup, setShowExitPopup] = useState(false);
  const [hasShownExitPopup, setHasShownExitPopup] = useState(false);
  const [showSeasonBanner, setShowSeasonBanner] = useState(true);

  // Form states for booking fittings
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [service, setService] = useState("Royal Groom Custom Fitting");
  const [submittingBooking, setSubmittingBooking] = useState(false);
  const [bookingCompleted, setBookingCompleted] = useState(false);

  // Trigger Exit Intent Event Handler
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY < 20 && !hasShownExitPopup) {
        setShowExitPopup(true);
        setHasShownExitPopup(true);
        onTrackAction("explore");
      }
    };
    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, [hasShownExitPopup]);

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !date || !time) return;

    setSubmittingBooking(true);
    const bookingData: Booking = {
      name,
      phone,
      date,
      time,
      service
    };

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData)
      });

      if (response.ok) {
        setBookingCompleted(true);
        onBookingSuccess();
        setTimeout(() => {
          // Reset form on success
          setBookingCompleted(false);
          setName("");
          setPhone("");
          setDate("");
          setTime("");
          onBookingClose();
        }, 3500);
      }
    } catch (err) {
      console.error("Failed to post booking:", err);
    } finally {
      setSubmittingBooking(false);
    }
  };

  const claimGiftVoucher = () => {
    setShowExitPopup(false);
    onBookingClose();
    // Pre-fill and open booking with gift voucher tag!
    setService("Royal Fit Trial + ₹2100 Gift Card Claim");
    // Trigger open
    setShowExitPopup(false);
    // Open standard booking frame
    setTimeout(() => {
      // Trigger booking open
      alert("Noble Seva! Exclusive ₹2,100 Royal Discount Code 'RAJPUTI2100' holds activated on your session. Record your trial reservation below.");
    }, 100);
  };

  return (
    <>
      {/* 1. TOP SEASON LIMITS BANNER */}
      {showSeasonBanner && (
        <div className="fixed top-0 inset-x-0 z-40 bg-maroon border-b border-gold/40 text-gold-light py-2 text-center text-[11px] font-serif tracking-[0.15em] uppercase flex items-center justify-center px-4 shadow-md">
          <Ticket className="w-3.5 h-3.5 text-gold animate-pulse mr-2 flex-shrink-0" />
          <span>Limited Wedding Season Booking: Claim ₹2,100 Off Custom Raw Silk Sherwanis this week only!</span>
          <button 
            onClick={() => setShowSeasonBanner(false)}
            className="ml-4 text-gold hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 2. PERSISTENT FLOATING WHATSAPP ICON (Right Column) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3">
        {/* Floating Phone hotline quick trigger on hover */}
        <a
          href={`tel:${DESIGN_ACCENTS.storeLocation.phone.replace(/\s+/g, "")}`}
          onClick={() => onTrackAction("call")}
          className="w-12 h-12 rounded-none bg-maroon hover:bg-maroon-dark border border-gold/70 flex items-center justify-center text-gold hover:text-white shadow-xl transition-all duration-300 hover:scale-110 cursor-pointer"
          title="Direct Groom Hotline Call"
        >
          <Phone className="w-4.5 h-4.5" />
        </a>

        {/* Ornate WhatsApp bubble */}
        <a
          href={`https://wa.me/${DESIGN_ACCENTS.storeLocation.whatsapp}?text=${encodeURIComponent("Khamma Ghani! Shree Dulhe Raja store Jodhpur, I would like to book an appointment for custom wedding clothing fitting.")}`}
          target="_blank"
          rel="noreferrer"
          onClick={() => onTrackAction("whatsapp")}
          className="w-12 h-12 rounded-none bg-green-600 hover:bg-green-700 border border-green-400 flex items-center justify-center text-white shadow-xl transition-all duration-300 hover:scale-110 cursor-pointer"
          title="Quick WhatsApp Chat"
        >
          <MessageSquare className="w-5 h-5 fill-current" />
        </a>
      </div>

      {/* 3. MOBILE ONLY STICKY BOTTOM QUICK CTA ROW */}
      <div className="fixed bottom-0 inset-x-0 z-35 sm:hidden p-3 bg-charcoal/90 border-t border-gold/20 backdrop-blur-md flex justify-stretch gap-2">
        <button
          onClick={() => {
            onTrackAction("booking");
            // Clear prior states
            setBookingCompleted(false);
            // Open scheduler
            // We launch the modal trigger directly!
            const trigger = document.getElementById("hero-book-visit-btn");
            if (trigger) trigger.click();
          }}
          className="flex-1 py-3 bg-maroon text-gold-light text-xs font-serif tracking-widest uppercase border border-gold/50 flex items-center justify-center space-x-1.5 cursor-pointer"
        >
          <Calendar className="w-4 h-4 text-gold" />
          <span>Book Fitting sa</span>
        </button>
      </div>

      {/* 4. APPOINTMENT RESERVATION DIALOG MODAL */}
      <AnimatePresence>
        {isBookingOpen && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="bg-[#121212] border border-gold/30 p-8 w-full max-w-md relative luxury-glow"
            >
              {/* Ornate corner styling brackets */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-gold" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-gold" />
              
              <button
                onClick={onBookingClose}
                className="absolute top-4 right-4 text-gold hover:text-white transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="text-center mb-6">
                <span className="text-gold uppercase tracking-[0.2em] text-[10px] font-mono block mb-1">Authentic Jodhpur Tailorship</span>
                <h3 className="text-xl font-serif text-gold-light tracking-tight border-b border-gold/15 pb-2">Schedule Store Trial</h3>
              </div>

              {bookingCompleted ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-10 text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-full border border-green-500/50 bg-green-950/20 text-green-400 mx-auto flex items-center justify-center animate-bounce">
                    <Check className="w-8 h-8" />
                  </div>
                  <h4 className="font-serif text-gold-light text-lg">Royal Timing Reserved!</h4>
                  <p className="text-xs text-gray-400 leading-relaxed max-w-[280px] mx-auto">
                    Noble Seva! Your physical consult at Nagori Gate Near Mahamandir Circle stands booked. A master draper has been locked into your selected slot.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-4 text-left">
                  <div>
                    <label className="block text-[10px] font-mono tracking-widest text-gray-300 uppercase mb-1">Your Full Name sa *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Suryaveer Singh Rathore"
                      className="w-full bg-black/60 border border-gold/25 focus:border-gold px-3.5 py-2 text-xs text-ivory outline-none placeholder:text-gray-600"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono tracking-widest text-gray-300 uppercase mb-1">WhatsApp Number sa *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 91166 XXXXX"
                      className="w-full bg-black/60 border border-gold/25 focus:border-gold px-3.5 py-2 text-xs text-ivory outline-none placeholder:text-gray-600"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono tracking-widest text-gray-300 uppercase mb-1">Trial Date *</label>
                      <input
                        type="date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-black/60 border border-gold/25 focus:border-gold p-2 text-xs text-ivory outline-none [color-scheme:dark]"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono tracking-widest text-gray-300 uppercase mb-1">Select Hour *</label>
                      <select
                        required
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full bg-black/60 border border-gold/25 focus:border-gold p-2 text-xs text-ivory outline-none"
                      >
                        <option value="">Time Slot</option>
                        <option value="11:00 AM">11:00 AM — Morning Fit</option>
                        <option value="12:30 PM">12:30 PM — Afternoon Fit</option>
                        <option value="03:00 PM">03:00 PM — Royal Matinee Trial</option>
                        <option value="05:30 PM">05:30 PM — Sunset Custom Fitting</option>
                        <option value="07:30 PM">07:30 PM — Late Reception Trial</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono tracking-widest text-gray-300 uppercase mb-1">Service Required</label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full bg-black/60 border border-gold/25 focus:border-gold p-2 text-xs text-ivory outline-none"
                    >
                      <option value="Royal Groom Custom Fitting">Royal Groom Custom Fitting & Trial</option>
                      <option value="Rajputi Sherwani Measure">Bespoke Sherwani Size Measurement</option>
                      <option value="Panchrangi Safa Draping Course">Panchrangi Safa Selection & Trial</option>
                      <option value="General Wedding Consultation">Groom & Guest Party Dress Consultation</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={submittingBooking || !name || !phone || !date || !time}
                    className="w-full mt-4 py-3 bg-maroon text-gold-light border border-gold/50 text-xs tracking-widest font-serif uppercase hover:bg-maroon-dark transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-45"
                  >
                    {submittingBooking ? "STITCHING TIMINGS..." : "Confirm Imperial Slot sa"}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 5. LUXURIOUS EXIT INTENT DIALOG MODAL */}
      <AnimatePresence>
        {showExitPopup && (
          <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#121212] border-2 border-gold max-w-md w-full p-8 text-center relative overflow-hidden luxury-glow"
            >
              {/* Diagonal Watermark Banner style */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-maroon transform rotate-45 translate-x-12 translate-y-[-12px] border-b border-gold pointer-events-none" />

              <button
                onClick={() => setShowExitPopup(false)}
                className="absolute top-4 right-4 text-gold hover:text-white transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mb-4">
                <Gift className="w-14 h-14 text-gold mx-auto animate-bounce mt-2" />
              </div>

              <span className="text-[10px] font-mono uppercase tracking-widest text-gold block mb-1">A Royal Gesture of Rajasthan Hospitality</span>
              <h3 className="text-2xl font-serif text-gold-light tracking-tight mb-2">Exclusive Royal Blessing</h3>
              
              <p className="text-xs text-gray-300 leading-relaxed font-sans max-w-sm mx-auto mb-6">
                Before you depart, Shree Dulhe Raja invites you to lock-in our **₹2,100 Wedding Blessing Voucher** applicable towards your custom Zardozi Sherwani stitching!
              </p>

              {/* Unique Voucher Code Card */}
              <div className="bg-charcoal p-4 border border-gold/40 border-dashed rounded-none mb-6">
                <span className="text-[9px] font-mono uppercase tracking-widest text-gray-500 block mb-1">Show this code on showroom visit</span>
                <span className="text-lg md:text-xl font-mono text-gold-light tracking-wider font-extrabold">RAJPUTI2100</span>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  onClick={claimGiftVoucher}
                  className="w-full py-3.5 bg-maroon hover:bg-maroon-dark text-gold-light border border-gold/50 text-xs tracking-widest font-serif uppercase cursor-pointer"
                >
                  Claim & Book Trial Now
                </button>
                <button
                  onClick={() => setShowExitPopup(false)}
                  className="text-[10px] text-gray-400 font-sans hover:underline cursor-pointer py-1"
                >
                  No, I prefer paying full price
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
