import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Crop Price Types
export interface CropPrice {
  id: string;
  name: string;
  category: "vegetables" | "fruits" | "crops";
  todayPrice: number;
  yesterdayPrice: number;
  unit: string;
  market: string;
}

export interface Market {
  id: string;
  name: string;
  location: string;
}

// Weather Types
export interface WeatherData {
  location: string;
  current: {
    temperature: number;
    condition: string;
    humidity: number;
    windSpeed: number;
    feelsLike: number;
  };
  forecast: DayForecast[];
  sunrise: string;
  sunset: string;
}

export interface DayForecast {
  day: string;
  date: string;
  high: number;
  low: number;
  condition: string;
  rainProbability: number;
  humidity: number;
  windSpeed: number;
}

// Chat Types
export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface ChatRequest {
  message: string;
}

export interface ChatResponse {
  reply: string;
}

// Farming Guide Types
export interface CropGuide {
  id: string;
  name: string;
  description: string;
  sowingTime: string;
  spacing: string;
  irrigation: string;
  fertilizer: string;
  yield: string;
  duration: string;
  season: string;
}

// Government Scheme Types
export interface GovernmentScheme {
  id: string;
  name: string;
  description: string;
  eligibility: string[];
  documents: string[];
  applyLink: string;
  category: string;
}

// Marketplace Types
export interface MarketplaceListing {
  id: string;
  cropName: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  sellerName: string;
  location: string;
  contact: string;
  type: "sell" | "buy";
  description: string;
  postedAt: Date;
}

export const insertListingSchema = z.object({
  cropName: z.string().min(1, "Crop name is required"),
  quantity: z.number().positive("Quantity must be positive"),
  unit: z.string().min(1, "Unit is required"),
  pricePerUnit: z.number().positive("Price must be positive"),
  sellerName: z.string().min(1, "Name is required"),
  location: z.string().min(1, "Location is required"),
  contact: z.string().min(10, "Valid contact is required"),
  type: z.enum(["sell", "buy"]),
  description: z.string().optional(),
});

export type InsertListing = z.infer<typeof insertListingSchema>;
