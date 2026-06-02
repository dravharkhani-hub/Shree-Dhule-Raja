import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, Sparkles, Send, Loader2, Calendar, IndianRupee, Scissors, ArrowRight, CheckCircle2, MessageCircle, AlertCircle } from "lucide-react";
import { ChatMessage, Lead } from "../types";
import { DESIGN_ACCENTS } from "../data";

interface AIOutfitAssistantProps {
  onLeadCaptured: () => void;
  overrideFirstProductPrompt: string | null;
  resetOverride: () => void;
}

export default function AIOutfitAssistant({ onLeadCaptured, overrideFirstProductPrompt, resetOverride }: AIOutfitAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "wel-1",
      role: "model",
      text: "Khamma Ghani Sa! 🙏 Welcome to the Royal Court of Shree Dulhe Raja. I am your AI Custom Stylist and Draper. \n\nTell me about your special wedding day. What event style or groom outfit details can we explore for you? (You can also fill the royal style questionnaire on the side to generate an immediate style profile!)",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);

  // Lead qualification form state
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [weddingDate, setWeddingDate] = useState("");
  const [budget, setBudget] = useState("");
  const [stylePreference, setStylePreference] = useState("Sherwani");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submittingLead, setSubmittingLead] = useState(false);

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom of chat
  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  // Handle outside product recommendations launch triggers
  useEffect(() => {
    if (overrideFirstProductPrompt) {
      triggerProductStylingPrompt(overrideFirstProductPrompt);
      resetOverride();
    }
  }, [overrideFirstProductPrompt]);

  const triggerProductStylingPrompt = async (productName: string) => {
    const userPrompt = `I am highly interested in styling your "${productName}". Can you recommend matching safas, stoles, necklaces, and tell me if you customize this to my measurements?`;
    await sendMessage(userPrompt);
  };

  // Chat Submission Handler
  const sendMessage = async (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim() || loading) return;

    if (!textToSend) setInputText("");

    const userMessage: ChatMessage = {
      id: "user-" + Math.random().toString(36).substr(2, 9),
      role: "user",
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);
    setErrorStatus(null);

    // Record analytics event
    try {
      await fetch("/api/analytics/event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ eventType: "outfit_generator" })
      });
    } catch (_) {}

    try {
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          chatHistory: messages.concat(userMessage).map(m => ({ role: m.role, text: m.text }))
        })
      });

      if (!response.ok) {
        throw new Error("Bespoke API returned an error status.");
      }

      const data = await response.json();
      
      const assistantMessage: ChatMessage = {
        id: "model-" + Math.random().toString(36).substr(2, 9),
        role: "model",
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, assistantMessage]);

    } catch (err: any) {
      console.error(err);
      setErrorStatus("Our royal link is busy. Showing custom boutique suggestion.");
      
      // Fallback local response
      const fallback: ChatMessage = {
        id: "model-fallback",
        role: "model",
        text: "Please accept my humblest apologies. Our high-fidelity royal stylist connection is crowded with custom Jodhpuri groom orders right now. \n\nHowever, for a magnificent groom appearance, we strongly recommend combining a **Maroon Silk Zardozi Sherwani** with our pristine **Panchrangi Jodhpuri Safa** and custom footwear. Our master fitting drapers are standing by at **Mahamandir Circle, Jodhpur**. Please schedule your physical consult on the left or click WhatsApp below for instant routing!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, fallback]);
    } finally {
      setLoading(false);
    }
  };

  // Submit Lead Qualification Profile Form
  const handleLeadFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName || !leadPhone) return;

    setSubmittingLead(true);
    
    const leadData: Lead = {
      name: leadName,
      phone: leadPhone,
      weddingDate: weddingDate,
      budget: budget,
      preference: stylePreference,
      safaColor: "Custom Rajput Matching",
      notes: `Captured via Royal Matching Quiz. Wedding: ${weddingDate}, Budget: ${budget}, Focus: ${stylePreference || "Bespoke"}`
    };

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(leadData)
      });

      if (response.ok) {
        setFormSubmitted(true);
        onLeadCaptured();
        
        // Also inject a custom bot response inside the chat pane to simulate real qualification flow!
        const successSystemMessage: ChatMessage = {
          id: "sys-" + Math.random().toString(36).substr(2, 9),
          role: "model",
          text: `Thank you, noble **${leadName} Sa**! I have securely recorded your royal wedding styling files. \n\n• **Wedding Date**: ${weddingDate || "Winter Season 2026"}\n• **Budget Range**: ${budget || "Luxury Custom Tier"}\n• **Design Style**: ${stylePreference}\n\nOur head draper Manish Harkhani is reviewing these parameters. Let's design exactly what you need. Is there any specific fabric texture or safa border style you want to match?`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages((prev) => [...prev, successSystemMessage]);
      }
    } catch (err) {
      console.error("Failed to submit lead:", err);
    } finally {
      setSubmittingLead(false);
    }
  };

  // Convert Chat thread to clean WhatsApp Enquiry Message
  const getWhatsAppLink = () => {
    const lastAssistantText = messages
      .filter(m => m.role === 'model')
      .slice(-1)[0]?.text || "Royal Custom Outfit Quote Request";

    const baseMessage = `Khamma Ghani! Shree Dulhe Raja Store Jodhpur, I have qualified my wedding profile on your website:\n\n` + 
      `Name: ${leadName || "Groom Detail"}\n` +
      `Wedding: ${weddingDate || "TBD"}\n` +
      `Budget: ${budget || "Bespoke Fitting"}\n` +
      `Outfit Preference: ${stylePreference}\n\n` +
      `Last AI Styling Recommendation:\n"${lastAssistantText.slice(0, 180)}..."\n\n` +
      `Please schedule an appointment for me.`;

    return `https://wa.me/${DESIGN_ACCENTS.storeLocation.whatsapp}?text=${encodeURIComponent(baseMessage)}`;
  };

  // Helper to render customized micro-marked text layout nicely without crashing
  const renderMessageText = (text: string) => {
    return text.split("\n").map((paragraph, index) => {
      if (!paragraph.trim()) return <div key={index} className="h-2" />;
      
      // Check for bullet lists
      if (paragraph.startsWith("• ") || paragraph.startsWith("- ")) {
        return (
          <li key={index} className="list-none pl-4 relative text-sm my-1 text-gray-200">
            <span className="absolute left-0 top-1 w-1.5 h-1.5 rounded-full bg-gold" />
            {paragraph.replace(/^[•-]\s+/, "")}
          </li>
        );
      }

      // Format bold elements beautifully
      let nodes: React.ReactNode = paragraph;
      if (paragraph.includes("**")) {
        const parts = paragraph.split("**");
        nodes = parts.map((part, pIdx) => (pIdx % 2 === 1 ? <strong key={pIdx} className="text-gold font-serif font-bold">{part}</strong> : part));
      }

      return <p key={index} className="text-sm leading-relaxed my-1.5">{nodes}</p>;
    });
  };

  return (
    <section id="ai-assistant" className="py-24 bg-[#0d0d0d] text-ivory relative overflow-hidden">
      
      {/* Visual top dividers */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gold/15" />
      
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center space-x-2 bg-gold/10 px-4 py-1.5 rounded-full border border-gold/30 text-[10px] tracking-[0.25em] text-gold uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
            <span>AI COGNITIVE STYLING CORE</span>
          </span>
          <h2 className="text-2xl md:text-4xl font-serif text-gold-light tracking-tight mt-1">
            Bespoke Rajput Royal Matchmaker
          </h2>
          <p className="text-xs text-gray-400 font-sans mt-3">
            Qualify your outfit preferences, calculate royal budget boundaries, and chat live with our digital drapers.
          </p>
        </div>

        {/* Master Double-Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
          
          {/* Left Block: Lead Capture Quiz Form */}
          <div className="lg:col-span-5 h-full">
            <div className="bg-charcoalLight/30 backdrop-blur-md border border-gold/15 p-8 h-full flex flex-col justify-between relative luxury-glow">
              <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-gold" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-gold" />

              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-gold block mb-1">Step 1 — Qualify Groom Profile</span>
                <h3 className="text-xl font-serif text-gold-light tracking-tight pb-3 border-b border-gold/15 mb-6">
                  Design Questionnaire
                </h3>

                {formSubmitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center"
                  >
                    <CheckCircle2 className="w-16 h-16 text-gold mx-auto mb-4 animate-bounce" />
                    <h4 className="font-serif text-lg text-gold-light">Profile Secured</h4>
                    <p className="text-xs text-gray-400 mt-2 max-w-[280px] mx-auto leading-relaxed">
                      Your qualified styles have been safely synced with Shree Dulhe Raja Jodhpur CRM & Styling dashboard.
                    </p>
                    
                    {/* Instant WhatsApp Redirection Bridge */}
                    <div className="mt-8 p-4 bg-maroon/20 border border-gold/20">
                      <p className="text-[11px] text-gold-light font-mono uppercase tracking-wider mb-2">Export To Owner</p>
                      <p className="text-[11px] text-gray-400 mb-4 font-sans leading-relaxed">
                        Ready to speak directly with our head fitting expert Manish Harkhani? Export your profile to custom WhatsApp chat instantly.
                      </p>
                      <a
                        href={getWhatsAppLink()}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white text-xs tracking-wider uppercase font-serif px-4 py-2 bg-opacity-90 hover:bg-opacity-100 transition-all cursor-pointer"
                      >
                        <MessageCircle className="w-4 h-4 mr-1 text-white" />
                        <span>Send styling to WhatsApp</span>
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleLeadFormSubmit} className="space-y-4 text-left">
                    {/* Basic credentials */}
                    <div>
                      <label className="block text-[10px] font-mono tracking-widest text-gray-300 uppercase mb-1">Your Full Name sa *</label>
                      <input 
                        type="text" 
                        required
                        value={leadName}
                        onChange={(e) => setLeadName(e.target.value)}
                        placeholder="e.g. Vikram Singh Rathore"
                        className="w-full bg-black/60 border border-gold/25 focus:border-gold px-3.5 py-2 text-xs text-ivory outline-none focus:ring-0 placeholder:text-gray-600"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono tracking-widest text-gray-300 uppercase mb-1">Contact WhatsApp Number *</label>
                      <input 
                        type="tel" 
                        required
                        value={leadPhone}
                        onChange={(e) => setLeadPhone(e.target.value)}
                        placeholder="e.g. +91 94140 XXXXX"
                        className="w-full bg-black/60 border border-gold/25 focus:border-gold px-3.5 py-2 text-xs text-ivory outline-none focus:ring-0 placeholder:text-gray-600"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono tracking-widest text-gray-300 uppercase mb-1">Wedding Date Sa</label>
                        <input 
                          type="date" 
                          value={weddingDate}
                          onChange={(e) => setWeddingDate(e.target.value)}
                          className="w-full bg-black/60 border border-gold/25 focus:border-gold p-2 text-xs text-ivory outline-none [color-scheme:dark]"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono tracking-widest text-gray-300 uppercase mb-1">Budget Target</label>
                        <select
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          className="w-full bg-black/60 border border-gold/25 focus:border-gold p-2 text-xs text-ivory outline-none"
                        >
                          <option value="">Choose Range</option>
                          <option value="₹15,000 - ₹30,000">₹15,000 - ₹30,000</option>
                          <option value="₹30,000 - ₹60,000">₹30,000 - ₹60,000</option>
                          <option value="₹60,000 - ₹1,20,000">₹60,000 - ₹1,20,000</option>
                          <option value="₹1,20,000+ Imperial">₹1,20,000+ Imperial</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono tracking-widest text-gray-300 uppercase mb-1">Primary Outfit Focus</label>
                      <div className="grid grid-cols-3 gap-2">
                        {["Sherwani", "Achkan", "Bandhgala"].map((style) => (
                          <button
                            type="button"
                            key={style}
                            onClick={() => setStylePreference(style)}
                            className={`px-2.5 py-2 text-[10px] font-mono tracking-wider uppercase border text-center transition-all cursor-pointer ${
                              stylePreference === style
                                ? "bg-maroon border-gold text-gold-light"
                                : "bg-black/40 border-gold/15 text-gray-400 hover:border-gold/40"
                            }`}
                          >
                            {style}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submittingLead || !leadName || !leadPhone}
                      className="w-full mt-4 py-3 bg-maroon text-gold-light hover:bg-[#8f1934] border border-gold/60 text-xs tracking-widest font-serif uppercase transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-55 disabled:cursor-not-allowed cursor-pointer"
                    >
                      {submittingLead ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin mr-2" />
                          <span>STITCHING PROFILE...</span>
                        </>
                      ) : (
                        <>
                          <Scissors className="w-3.5 h-3.5 mr-1.5" />
                          <span>Register & Submit Profile</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>

              {/* Secure Trust Stamp */}
              <div className="mt-6 pt-4 border-t border-gold/10 flex items-center space-x-2 text-[10px] text-gray-400">
                <CheckCircle2 className="w-4 h-4 text-gold flex-shrink-0" />
                <span>Your budget parameters strictly proxy styling limits. Privacy assured.</span>
              </div>
            </div>
          </div>

          {/* Right Block: Live Chat Bot with system instructions */}
          <div className="lg:col-span-7 h-full flex flex-col justify-between">
            <div className="bg-charcoal border border-gold/15 flex flex-col h-[520px] relative luxury-glow">
              <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-gold" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-gold" />

              {/* Chat Header */}
              <div className="p-4 bg-charcoalLight/30 border-b border-gold/10 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="relative w-8 h-8 rounded-full border border-gold/40 bg-maroon/20 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-gold animate-pulse" />
                    <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-green-500 border border-charcoal animate-pulse" />
                  </div>
                  <div>
                    <h4 className="text-sm font-serif text-gold-light font-medium leading-none">Royal AI Court Draper</h4>
                    <span className="text-[9px] text-gray-400 font-mono tracking-widest uppercase">Jodhpur, online 24/7</span>
                  </div>
                </div>

                {errorStatus && (
                  <span className="text-[10px] text-[#FF8585] flex items-center space-x-1 font-mono">
                    <AlertCircle className="w-3 h-3" />
                    <span>Fallbacks active</span>
                  </span>
                )}
              </div>

              {/* Live Message Flow Screen */}
              <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
                {messages.map((message) => {
                  const isModel = message.role === "model";
                  return (
                    <div
                      key={message.id}
                      className={`flex ${isModel ? "justify-start" : "justify-end"}`}
                    >
                      <div
                        className={`max-w-[85%] px-4 py-3 border rounded-none ${
                          isModel
                            ? "bg-charcoalLight/20 border-gold/10 text-ivory rounded-br-2xl"
                            : "bg-maroon/30 border-gold/40 text-gold-light rounded-bl-2xl font-serif"
                        }`}
                      >
                        {/* Render customized micro-marked text layout */}
                        {renderMessageText(message.text)}
                        
                        <div className={`text-[9px] text-gray-500 text-right mt-1.5 font-mono`}>
                          {message.timestamp}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {loading && (
                  <div className="flex justify-start">
                    <div className="bg-charcoalLight/20 border border-gold/10 px-4 py-3 rounded-br-2xl flex items-center space-x-2">
                      <Loader2 className="w-3.5 h-3.5 text-gold animate-spin" />
                      <span className="text-xs text-gray-400 font-mono italic">AI master drapers are weaving recommendations...</span>
                    </div>
                  </div>
                )}
                
                <div ref={chatEndRef} />
              </div>

              {/* Chat Send Input Box */}
              <div className="p-4 bg-black/40 border-t border-gold/10">
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                    placeholder="Ask about fabrics, safa matching, or boutique hours..."
                    className="flex-1 bg-black/70 border border-gold/20 focus:border-gold px-4 py-2.5 text-xs text-ivory outline-none"
                  />
                  <button
                    onClick={() => sendMessage()}
                    disabled={loading || !inputText.trim()}
                    className="p-2.5 bg-maroon hover:bg-[#8f1934] border border-gold/40 text-gold-light disabled:opacity-40 transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
