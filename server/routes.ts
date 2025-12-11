import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertListingSchema } from "@shared/schema";
import { z } from "zod";

const chatResponses: Record<string, string> = {
  tomato: "Current tomato prices are around ₹45-55 per kg depending on the market. Belagavi mandi shows ₹48/kg today. Prices have been rising due to lower supply this season.",
  onion: "Onion prices are currently stable at ₹28-35 per kg. Good time to sell if you have stock. Prices expected to remain steady for the next few weeks.",
  potato: "Potato is trading at ₹22-28 per kg. Cold storage rates are moderate, so you can store if prices are not favorable now.",
  pest: "For effective pest control:\n1. Use neem-based pesticides for organic farming\n2. Rotate crops to break pest cycles\n3. Monitor fields regularly for early detection\n4. Use pheromone traps for monitoring\n5. Consult your local KVK for specific pest issues",
  fertilizer: "General fertilizer recommendations:\n- For vegetables: NPK 120:60:60 kg/ha\n- For cereals: NPK 100:50:50 kg/ha\n- Always do soil testing before application\n- Split nitrogen application for better results\n- Organic manure (10-15 tonnes FYM/ha) improves soil health",
  irrigation: "Irrigation tips:\n- Use drip irrigation for water savings (40-60% reduction)\n- Morning irrigation is best to reduce disease\n- Critical stages: flowering and fruit development\n- Check soil moisture before watering\n- Mulching helps retain moisture",
  weather: "Weather conditions are important for farming:\n- Check rain probability before spraying pesticides\n- Protect crops during high wind conditions\n- Harvest during dry weather for better quality\n- Plan irrigation based on forecast",
  subsidy: "Major government subsidies available:\n1. PM-KISAN: ₹6000/year income support\n2. PM Fasal Bima: Crop insurance\n3. KCC: Low-interest crop loans\n4. Drip/Sprinkler: 50-90% subsidy\n5. Farm machinery: 25-50% subsidy\nVisit your nearest agriculture office for applications.",
  default: "I can help you with:\n- Crop prices and market information\n- Pest control and disease management\n- Fertilizer doses and application\n- Irrigation scheduling\n- Government schemes and subsidies\n- Weather-based farming advice\n\nPlease ask a specific question about any of these topics!",
};

function getChatResponse(message: string): string {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes("tomato") || lowerMessage.includes("tamatar")) {
    return chatResponses.tomato;
  }
  if (lowerMessage.includes("onion") || lowerMessage.includes("pyaz") || lowerMessage.includes("kanda")) {
    return chatResponses.onion;
  }
  if (lowerMessage.includes("potato") || lowerMessage.includes("aloo")) {
    return chatResponses.potato;
  }
  if (lowerMessage.includes("pest") || lowerMessage.includes("insect") || lowerMessage.includes("keet") || lowerMessage.includes("bug")) {
    return chatResponses.pest;
  }
  if (lowerMessage.includes("fertilizer") || lowerMessage.includes("fertiliser") || lowerMessage.includes("khad") || lowerMessage.includes("urea")) {
    return chatResponses.fertilizer;
  }
  if (lowerMessage.includes("irrigation") || lowerMessage.includes("water") || lowerMessage.includes("sinchai") || lowerMessage.includes("pani")) {
    return chatResponses.irrigation;
  }
  if (lowerMessage.includes("weather") || lowerMessage.includes("rain") || lowerMessage.includes("mausam") || lowerMessage.includes("barish")) {
    return chatResponses.weather;
  }
  if (lowerMessage.includes("subsidy") || lowerMessage.includes("scheme") || lowerMessage.includes("government") || lowerMessage.includes("yojana") || lowerMessage.includes("sarkar")) {
    return chatResponses.subsidy;
  }
  if (lowerMessage.includes("price") || lowerMessage.includes("rate") || lowerMessage.includes("bhav") || lowerMessage.includes("daam")) {
    return "For specific crop prices, please visit the Crop Prices page where you can see live mandi prices for vegetables, fruits, and crops from Chikodi, Belagavi, and Bengaluru markets.";
  }
  
  return chatResponses.default;
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Crop Prices API
  app.get("/api/prices", async (req, res) => {
    try {
      const market = (req.query.market as string) || "belagavi";
      const prices = await storage.getPrices(market);
      res.json(prices);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch prices" });
    }
  });

  // Weather API
  app.get("/api/weather", async (req, res) => {
    try {
      const location = (req.query.location as string) || "Belagavi";
      const weather = await storage.getWeather(location);
      res.json(weather);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch weather" });
    }
  });

  // Chat API
  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body;
      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Message is required" });
      }
      
      const reply = getChatResponse(message);
      res.json({ reply });
    } catch (error) {
      res.status(500).json({ error: "Failed to process chat" });
    }
  });

  // Farming Guides API
  app.get("/api/guides", async (req, res) => {
    try {
      const guides = await storage.getCropGuides();
      res.json(guides);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch guides" });
    }
  });

  // Government Schemes API
  app.get("/api/schemes", async (req, res) => {
    try {
      const schemes = await storage.getSchemes();
      res.json(schemes);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch schemes" });
    }
  });

  // Marketplace API
  app.get("/api/marketplace", async (req, res) => {
    try {
      const listings = await storage.getMarketplaceListings();
      res.json(listings);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch listings" });
    }
  });

  app.post("/api/marketplace", async (req, res) => {
    try {
      const parsed = insertListingSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.errors });
      }
      
      const listing = await storage.createListing(parsed.data);
      res.status(201).json(listing);
    } catch (error) {
      res.status(500).json({ error: "Failed to create listing" });
    }
  });

  return httpServer;
}
