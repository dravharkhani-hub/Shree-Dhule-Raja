export interface Product {
  id: string;
  name: string;
  priceRange: string;
  category: "Sherwani" | "Indo-Western" | "Kurta" | "Safa" | "Accessory";
  description: string;
  features: string[];
  fabric: string;
  badge?: string;
  // A procedural/SVG pattern style to make placeholders look high-luxury
  patternStyle: {
    bgGradient: string;
    accentColor: string;
    accentBorder: string;
    titleLetter: string;
  };
}

export interface Booking {
  id?: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  service: string;
  status?: string;
  created_at?: string;
}

export interface Lead {
  id?: string;
  name: string;
  phone: string;
  weddingDate?: string;
  budget?: string;
  preference?: string;
  safaColor?: string;
  notes?: string;
  step?: "Qualified" | "In Contact" | "Scheduled" | "Completed";
  created_at?: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  snippet: string;
  highlightText: string;
  userBadge?: string;
  date: string;
}

export interface Analytics {
  pageViews: number;
  clicks: {
    whatsapp: number;
    call: number;
    booking: number;
    outfit_generator: number;
  };
  funnel: {
    landed: number;
    explored: number;
    ai_assistant: number;
    booked_or_contacted: number;
  };
  logs: Array<{
    id: string;
    event: string;
    timestamp: string;
  }>;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: string;
}
