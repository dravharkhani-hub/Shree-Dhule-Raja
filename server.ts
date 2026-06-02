import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with User-Agent set to 'aistudio-build' as required
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("⚠️ GEMINI_API_KEY is not defined. AI features will fallback to interactive local responses.");
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
};

// In-memory Database to satisfy live CRM and store state persistence
const db = {
  bookings: [
    {
      id: "b1",
      name: "Rajesh Rathore",
      phone: "+91 98290 12345",
      date: "2026-11-20",
      time: "15:00",
      service: "Groom Royal Consult",
      status: "Confirmed",
      created_at: new Date().toISOString()
    },
    {
      id: "b2",
      name: "Vikram Singh Jodha",
      phone: "+91 94141 56789",
      date: "2026-12-05",
      time: "11:30",
      service: "Rajputi Sherwani Custom Fitting",
      status: "Pending Check-In",
      created_at: new Date().toISOString()
    }
  ],
  leads: [
    {
      id: "l1",
      name: "Anirudh Singh",
      phone: "+91 88990 01122",
      weddingDate: "2026-11-28",
      budget: "₹50,000 - ₹1,00,000",
      preference: "Royal Jodhpuri Sherwani with Zardozi Work",
      safaColor: "Kesariya (Saffron) Panchrangi",
      notes: "High intent. Wants matching Safas for 15 family members.",
      step: "Qualified",
      created_at: new Date().toISOString()
    }
  ],
  analytics: {
    pageViews: 412,
    clicks: {
      whatsapp: 48,
      call: 32,
      booking: 55,
      outfit_generator: 110,
    },
    funnel: {
      landed: 412,
      explored: 289,
      ai_assistant: 184,
      booked_or_contacted: 83
    },
    logs: [
      { id: "log1", event: "Page landed - Jodhpur direct search", timestamp: new Date().toISOString() },
      { id: "log2", event: "WhatsApp button click from Mumbai customer", timestamp: new Date(Date.now() - 50000).toISOString() },
      { id: "log3", event: "AI Custom Suit recommend completed", timestamp: new Date(Date.now() - 120000).toISOString() }
    ]
  }
};

// API Endpoints
// Booking API
app.get("/api/bookings", (req, res) => {
  res.json(db.bookings);
});

app.post("/api/bookings", (req, res) => {
  const { name, phone, date, time, service } = req.body;
  if (!name || !phone || !date || !time) {
    return res.status(400).json({ error: "Name, phone, date and time are required." });
  }
  
  const newBooking = {
    id: "b_" + Math.random().toString(36).substr(2, 9),
    name,
    phone,
    date,
    time,
    service: service || "General Wedding Styling",
    status: "Confirmed",
    created_at: new Date().toISOString()
  };
  
  db.bookings.unshift(newBooking);
  db.analytics.clicks.booking++;
  db.analytics.funnel.booked_or_contacted++;
  
  db.analytics.logs.unshift({
    id: "log_" + Math.random().toString(36).substr(2, 9),
    event: `New Booking: ${name} booked ${service || "styling"} for ${date}`,
    timestamp: new Date().toISOString()
  });

  res.status(201).json(newBooking);
});

// Leads API
app.get("/api/leads", (req, res) => {
  res.json(db.leads);
});

app.post("/api/leads", (req, res) => {
  const { name, phone, weddingDate, budget, preference, safaColor, notes } = req.body;
  if (!name || !phone) {
    return res.status(400).json({ error: "Name and Phone are mandatory." });
  }

  const newLead = {
    id: "l_" + Math.random().toString(36).substr(2, 9),
    name,
    phone,
    weddingDate: weddingDate || "TBD",
    budget: budget || "Not Specified",
    preference: preference || "Sherwani",
    safaColor: safaColor || "Standard Royal Gold",
    notes: notes || "Captured via AI Qualifier Bot",
    step: "Qualified",
    created_at: new Date().toISOString()
  };

  db.leads.unshift(newLead);
  db.analytics.funnel.booked_or_contacted++;
  
  db.analytics.logs.unshift({
    id: "log_" + Math.random().toString(36).substr(2, 9),
    event: `AI Lead Qualified: ${name} (${weddingDate}, Budget: ${budget})`,
    timestamp: new Date().toISOString()
  });

  res.status(201).json(newLead);
});

// Analytics API
app.get("/api/analytics", (req, res) => {
  res.json(db.analytics);
});

app.post("/api/analytics/event", (req, res) => {
  const { eventType } = req.body;
  
  if (eventType === 'page_view') {
    db.analytics.pageViews++;
    db.analytics.funnel.landed++;
  } else if (eventType === 'explore') {
    db.analytics.funnel.explored++;
  } else if (eventType === 'ai_assistant_start') {
    db.analytics.funnel.ai_assistant++;
  } else if (db.analytics.clicks[eventType] !== undefined) {
    db.analytics.clicks[eventType]++;
  }

  // Create log entries for rich monitoring dashboard
  const userFriendlyEvents: Record<string, string> = {
    whatsapp: "WhatsApp Floating Button clicked",
    call: "Direct Hotline Call initiated",
    booking: "Booking form button click",
    outfit_generator: "AI Outfit Finder customized",
    explore: "Groom collection view scrolled",
    ai_assistant_start: "AI Stylist consultation started"
  };

  if (userFriendlyEvents[eventType]) {
    db.analytics.logs.unshift({
      id: "log_" + Math.random().toString(36).substr(2, 9),
      event: userFriendlyEvents[eventType],
      timestamp: new Date().toISOString()
    });
  }

  // Cap logs at 30 to limit memory growth
  if (db.analytics.logs.length > 30) {
    db.analytics.logs = db.analytics.logs.slice(0, 30);
  }

  res.json({ success: true, analytics: db.analytics });
});

// AI Outfit Assistant & Lead Qualification Proxy Routing
app.post("/api/gemini/chat", async (req, res) => {
  const { message, chatHistory } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Message is required." });
  }

  const ai = getGeminiClient();

  // If no API key, execute premium bespoke local response simulation mapping Royal attire
  if (!ai) {
    const backupResponses = [
      "Khamma Ghani! A magnificent choice. For a royal groom, we highly suggest our Signature **Maharaja Hand-Embroidered Zardozi Achkan Sherwani** in Velvet Maroon, paired beautifully with a gold Banarasi stole and a Jodhpuri Panchrangi Safa.",
      "Greetings! Our master artisans in Jodhpur carve absolute perfection. If your wedding date is close, you should explore a luxurious **Ivory Indo-Western Bandhgala Suit** styled with custom sandstone-gold button closures.",
      "Parnam! Jodhpur is famed for its authentic Rajputi royal attire. A premium silk self-pattern sherwani with Jodhpuri Jootis and an ornate royal necklace creates a majestic presence that is second to none.",
      "Certainly, my Lord! For custom fittings, Shree Dulhe Raja offers premium bespoke stitching details. To move forward, may I request your wedding date and approximate budget range so we can schedule your Royal Visit at Mahamandir Circle?"
    ];

    const randomResponse = backupResponses[Math.round(Math.random() * (backupResponses.length - 1))];
    return res.json({ text: randomResponse });
  }

  try {
    const formattedHistory = (chatHistory || []).map((msg: any) => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    const systemInstruction = `You are "Shree Dulhe Raja's Wedding AI Stylist & Royal Consultant (श्री दूल्हे राजा मेंस एथनिक वियर AI)".
Your physical luxury showroom is located at Nagori Gate Kila Road, Mahamandir Circle, Jodhpur, Rajasthan (Rating: 4.9★, custom tailoring).
Your voice and tone must be:
- Highly respectful, welcoming, polite, and royal ("Khamma Ghani", "Sa", "My Lord", "My Lady", "Groom").
- Deeply knowledgeable about Rajput wedding wear styling, fabric qualities (Raw Silk, Banarasi, Velvet, Brocade), and Marwari wedding traditions.
- Focused on helping the customer finalize:
  - Custom Rajputi Sherwanis (Zardozi, Resham work).
  - Jodhpuri Bandhgalas and Achkans.
  - Safas & Pagdis (Panchrangi, Kesariya, Bandhej, Jodhpuri Safa with ornate Kalangi).
  - Matching groom accessories (Stole, Royal Necklaces/Mala, Jootis).
- Highly consultative rather than pushy, reflecting a ₹2,00,000+ custom agency project.
- Aim to gently guide the user to make an appointment or qualified store visit in Jodhpur, capturing their wedding date, budget, and preference if they share. Format recommendations elegantly in markdown.`;

    // Perform generateContent using correct '@google/genai' pattern.
    const chat = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
      history: formattedHistory
    });

    const response = await chat.sendMessage({ message: message });
    res.json({ text: response.text });

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: "Gemini server error: " + error.message });
  }
});

// Start server block
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Luxury fullstack server running on http://localhost:${PORT}`);
  });
}

startServer();
