import { type User, type InsertUser, type CropPrice, type WeatherData, type CropGuide, type GovernmentScheme, type MarketplaceListing, type InsertListing } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getPrices(market: string): Promise<CropPrice[]>;
  getWeather(location: string): Promise<WeatherData>;
  getCropGuides(): Promise<CropGuide[]>;
  getSchemes(): Promise<GovernmentScheme[]>;
  getMarketplaceListings(): Promise<MarketplaceListing[]>;
  createListing(listing: InsertListing): Promise<MarketplaceListing>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private listings: Map<string, MarketplaceListing>;

  constructor() {
    this.users = new Map();
    this.listings = new Map();
    this.initializeMockListings();
  }

  private initializeMockListings() {
    const mockListings: MarketplaceListing[] = [
      {
        id: "1",
        cropName: "Tomato",
        quantity: 500,
        unit: "kg",
        pricePerUnit: 45,
        sellerName: "Ramesh Kumar",
        location: "Chikodi",
        contact: "9876543210",
        type: "sell",
        description: "Fresh organic tomatoes from my farm. Best quality guaranteed.",
        postedAt: new Date(),
      },
      {
        id: "2",
        cropName: "Onion",
        quantity: 1000,
        unit: "kg",
        pricePerUnit: 28,
        sellerName: "Suresh Patil",
        location: "Belagavi",
        contact: "9876543211",
        type: "sell",
        description: "Red onions, properly dried and stored.",
        postedAt: new Date(),
      },
      {
        id: "3",
        cropName: "Rice",
        quantity: 50,
        unit: "quintal",
        pricePerUnit: 2800,
        sellerName: "Farmers Cooperative",
        location: "Bengaluru",
        contact: "9876543212",
        type: "buy",
        description: "Looking to buy Sona Masuri rice in bulk.",
        postedAt: new Date(),
      },
      {
        id: "4",
        cropName: "Cotton",
        quantity: 100,
        unit: "quintal",
        pricePerUnit: 6500,
        sellerName: "Mahesh Reddy",
        location: "Hubli",
        contact: "9876543213",
        type: "sell",
        description: "Premium quality cotton, ready for pickup.",
        postedAt: new Date(),
      },
      {
        id: "5",
        cropName: "Wheat",
        quantity: 200,
        unit: "quintal",
        pricePerUnit: 2400,
        sellerName: "AgriMart Traders",
        location: "Dharwad",
        contact: "9876543214",
        type: "buy",
        description: "Purchasing wheat for milling. Fair prices offered.",
        postedAt: new Date(),
      },
    ];

    mockListings.forEach((listing) => {
      this.listings.set(listing.id, listing);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getPrices(market: string): Promise<CropPrice[]> {
    const marketPrices: Record<string, CropPrice[]> = {
      chikodi: [
        { id: "1", name: "Tomato", category: "vegetables", todayPrice: 45, yesterdayPrice: 42, unit: "kg", market: "chikodi" },
        { id: "2", name: "Onion", category: "vegetables", todayPrice: 28, yesterdayPrice: 30, unit: "kg", market: "chikodi" },
        { id: "3", name: "Potato", category: "vegetables", todayPrice: 22, yesterdayPrice: 22, unit: "kg", market: "chikodi" },
        { id: "4", name: "Green Chilli", category: "vegetables", todayPrice: 65, yesterdayPrice: 60, unit: "kg", market: "chikodi" },
        { id: "5", name: "Brinjal", category: "vegetables", todayPrice: 35, yesterdayPrice: 38, unit: "kg", market: "chikodi" },
        { id: "6", name: "Cabbage", category: "vegetables", todayPrice: 18, yesterdayPrice: 20, unit: "kg", market: "chikodi" },
        { id: "7", name: "Cauliflower", category: "vegetables", todayPrice: 40, yesterdayPrice: 35, unit: "kg", market: "chikodi" },
        { id: "8", name: "Mango", category: "fruits", todayPrice: 80, yesterdayPrice: 85, unit: "kg", market: "chikodi" },
        { id: "9", name: "Banana", category: "fruits", todayPrice: 45, yesterdayPrice: 42, unit: "dozen", market: "chikodi" },
        { id: "10", name: "Papaya", category: "fruits", todayPrice: 35, yesterdayPrice: 35, unit: "kg", market: "chikodi" },
        { id: "11", name: "Rice", category: "crops", todayPrice: 42, yesterdayPrice: 40, unit: "kg", market: "chikodi" },
        { id: "12", name: "Wheat", category: "crops", todayPrice: 28, yesterdayPrice: 28, unit: "kg", market: "chikodi" },
        { id: "13", name: "Sugarcane", category: "crops", todayPrice: 350, yesterdayPrice: 340, unit: "quintal", market: "chikodi" },
      ],
      belagavi: [
        { id: "1", name: "Tomato", category: "vegetables", todayPrice: 48, yesterdayPrice: 45, unit: "kg", market: "belagavi" },
        { id: "2", name: "Onion", category: "vegetables", todayPrice: 30, yesterdayPrice: 28, unit: "kg", market: "belagavi" },
        { id: "3", name: "Potato", category: "vegetables", todayPrice: 24, yesterdayPrice: 23, unit: "kg", market: "belagavi" },
        { id: "4", name: "Green Chilli", category: "vegetables", todayPrice: 70, yesterdayPrice: 65, unit: "kg", market: "belagavi" },
        { id: "5", name: "Brinjal", category: "vegetables", todayPrice: 32, yesterdayPrice: 35, unit: "kg", market: "belagavi" },
        { id: "6", name: "Cabbage", category: "vegetables", todayPrice: 20, yesterdayPrice: 18, unit: "kg", market: "belagavi" },
        { id: "7", name: "Cauliflower", category: "vegetables", todayPrice: 42, yesterdayPrice: 40, unit: "kg", market: "belagavi" },
        { id: "8", name: "Mango", category: "fruits", todayPrice: 90, yesterdayPrice: 88, unit: "kg", market: "belagavi" },
        { id: "9", name: "Banana", category: "fruits", todayPrice: 48, yesterdayPrice: 45, unit: "dozen", market: "belagavi" },
        { id: "10", name: "Grapes", category: "fruits", todayPrice: 75, yesterdayPrice: 80, unit: "kg", market: "belagavi" },
        { id: "11", name: "Rice", category: "crops", todayPrice: 45, yesterdayPrice: 42, unit: "kg", market: "belagavi" },
        { id: "12", name: "Wheat", category: "crops", todayPrice: 30, yesterdayPrice: 30, unit: "kg", market: "belagavi" },
        { id: "13", name: "Cotton", category: "crops", todayPrice: 6500, yesterdayPrice: 6400, unit: "quintal", market: "belagavi" },
      ],
      bengaluru: [
        { id: "1", name: "Tomato", category: "vegetables", todayPrice: 55, yesterdayPrice: 50, unit: "kg", market: "bengaluru" },
        { id: "2", name: "Onion", category: "vegetables", todayPrice: 35, yesterdayPrice: 32, unit: "kg", market: "bengaluru" },
        { id: "3", name: "Potato", category: "vegetables", todayPrice: 28, yesterdayPrice: 26, unit: "kg", market: "bengaluru" },
        { id: "4", name: "Green Chilli", category: "vegetables", todayPrice: 75, yesterdayPrice: 70, unit: "kg", market: "bengaluru" },
        { id: "5", name: "Brinjal", category: "vegetables", todayPrice: 38, yesterdayPrice: 40, unit: "kg", market: "bengaluru" },
        { id: "6", name: "Carrot", category: "vegetables", todayPrice: 45, yesterdayPrice: 42, unit: "kg", market: "bengaluru" },
        { id: "7", name: "Beans", category: "vegetables", todayPrice: 55, yesterdayPrice: 58, unit: "kg", market: "bengaluru" },
        { id: "8", name: "Mango", category: "fruits", todayPrice: 100, yesterdayPrice: 95, unit: "kg", market: "bengaluru" },
        { id: "9", name: "Apple", category: "fruits", todayPrice: 150, yesterdayPrice: 145, unit: "kg", market: "bengaluru" },
        { id: "10", name: "Orange", category: "fruits", todayPrice: 60, yesterdayPrice: 65, unit: "kg", market: "bengaluru" },
        { id: "11", name: "Rice", category: "crops", todayPrice: 50, yesterdayPrice: 48, unit: "kg", market: "bengaluru" },
        { id: "12", name: "Ragi", category: "crops", todayPrice: 55, yesterdayPrice: 52, unit: "kg", market: "bengaluru" },
        { id: "13", name: "Jowar", category: "crops", todayPrice: 40, yesterdayPrice: 40, unit: "kg", market: "bengaluru" },
      ],
    };

    return marketPrices[market] || marketPrices["belagavi"];
  }

  async getWeather(location: string): Promise<WeatherData> {
    const weatherByLocation: Record<string, WeatherData> = {
      Chikodi: {
        location: "Chikodi, Karnataka",
        current: {
          temperature: 28,
          condition: "Partly Cloudy",
          humidity: 65,
          windSpeed: 12,
          feelsLike: 30,
        },
        forecast: [
          { day: "Today", date: "Dec 11", high: 30, low: 18, condition: "Partly Cloudy", rainProbability: 20, humidity: 65, windSpeed: 12 },
          { day: "Thu", date: "Dec 12", high: 31, low: 19, condition: "Sunny", rainProbability: 10, humidity: 60, windSpeed: 10 },
          { day: "Fri", date: "Dec 13", high: 29, low: 17, condition: "Cloudy", rainProbability: 40, humidity: 70, windSpeed: 15 },
          { day: "Sat", date: "Dec 14", high: 27, low: 16, condition: "Rainy", rainProbability: 80, humidity: 85, windSpeed: 18 },
          { day: "Sun", date: "Dec 15", high: 28, low: 17, condition: "Partly Cloudy", rainProbability: 30, humidity: 72, windSpeed: 14 },
          { day: "Mon", date: "Dec 16", high: 30, low: 18, condition: "Sunny", rainProbability: 5, humidity: 55, windSpeed: 8 },
          { day: "Tue", date: "Dec 17", high: 31, low: 19, condition: "Sunny", rainProbability: 5, humidity: 50, windSpeed: 10 },
        ],
        sunrise: "6:45 AM",
        sunset: "5:58 PM",
      },
      Belagavi: {
        location: "Belagavi, Karnataka",
        current: {
          temperature: 26,
          condition: "Sunny",
          humidity: 58,
          windSpeed: 10,
          feelsLike: 27,
        },
        forecast: [
          { day: "Today", date: "Dec 11", high: 28, low: 16, condition: "Sunny", rainProbability: 5, humidity: 58, windSpeed: 10 },
          { day: "Thu", date: "Dec 12", high: 29, low: 17, condition: "Sunny", rainProbability: 5, humidity: 55, windSpeed: 8 },
          { day: "Fri", date: "Dec 13", high: 30, low: 18, condition: "Partly Cloudy", rainProbability: 15, humidity: 60, windSpeed: 12 },
          { day: "Sat", date: "Dec 14", high: 28, low: 17, condition: "Cloudy", rainProbability: 35, humidity: 70, windSpeed: 15 },
          { day: "Sun", date: "Dec 15", high: 27, low: 16, condition: "Partly Cloudy", rainProbability: 25, humidity: 65, windSpeed: 11 },
          { day: "Mon", date: "Dec 16", high: 29, low: 17, condition: "Sunny", rainProbability: 10, humidity: 55, windSpeed: 9 },
          { day: "Tue", date: "Dec 17", high: 30, low: 18, condition: "Sunny", rainProbability: 5, humidity: 50, windSpeed: 8 },
        ],
        sunrise: "6:42 AM",
        sunset: "5:55 PM",
      },
      Bengaluru: {
        location: "Bengaluru, Karnataka",
        current: {
          temperature: 24,
          condition: "Partly Cloudy",
          humidity: 72,
          windSpeed: 8,
          feelsLike: 25,
        },
        forecast: [
          { day: "Today", date: "Dec 11", high: 26, low: 15, condition: "Partly Cloudy", rainProbability: 30, humidity: 72, windSpeed: 8 },
          { day: "Thu", date: "Dec 12", high: 27, low: 16, condition: "Cloudy", rainProbability: 45, humidity: 75, windSpeed: 10 },
          { day: "Fri", date: "Dec 13", high: 25, low: 15, condition: "Rainy", rainProbability: 70, humidity: 85, windSpeed: 12 },
          { day: "Sat", date: "Dec 14", high: 24, low: 14, condition: "Rainy", rainProbability: 65, humidity: 80, windSpeed: 14 },
          { day: "Sun", date: "Dec 15", high: 25, low: 15, condition: "Cloudy", rainProbability: 40, humidity: 75, windSpeed: 10 },
          { day: "Mon", date: "Dec 16", high: 26, low: 16, condition: "Partly Cloudy", rainProbability: 25, humidity: 70, windSpeed: 9 },
          { day: "Tue", date: "Dec 17", high: 27, low: 16, condition: "Sunny", rainProbability: 10, humidity: 65, windSpeed: 8 },
        ],
        sunrise: "6:35 AM",
        sunset: "5:52 PM",
      },
    };

    return weatherByLocation[location] || weatherByLocation["Belagavi"];
  }

  async getCropGuides(): Promise<CropGuide[]> {
    return [
      {
        id: "1",
        name: "Tomato",
        description: "Tomato is one of the most important vegetable crops grown in India. It is rich in vitamins A, C, and lycopene.",
        sowingTime: "June-July (Kharif), September-October (Rabi), January-February (Summer)",
        spacing: "60 cm between rows, 45 cm between plants",
        irrigation: "Drip irrigation recommended. Water every 3-4 days during vegetative growth, increase frequency during flowering and fruiting.",
        fertilizer: "Apply 25 tonnes FYM/ha as basal. NPK: 120:60:60 kg/ha. Split N application recommended.",
        yield: "25-30 tonnes/hectare under good management",
        duration: "120-150 days",
        season: "Kharif/Rabi/Summer",
      },
      {
        id: "2",
        name: "Onion",
        description: "Onion is a major spice crop grown throughout India. Used in cooking and has medicinal properties.",
        sowingTime: "Kharif: May-June, Rabi: October-November, Late Kharif: August-September",
        spacing: "15 cm between rows, 10 cm between plants",
        irrigation: "Light irrigation at 7-10 days interval. Stop irrigation 10-15 days before harvesting.",
        fertilizer: "Apply 20-25 tonnes FYM/ha. NPK: 100:50:50 kg/ha. Apply N in 3 splits.",
        yield: "25-35 tonnes/hectare for Rabi crop",
        duration: "140-160 days",
        season: "Rabi",
      },
      {
        id: "3",
        name: "Rice",
        description: "Rice is the staple food for more than half of the world's population. Major cereal crop in India.",
        sowingTime: "June-July for Kharif season, November-December for Rabi (irrigated)",
        spacing: "20 cm x 15 cm for transplanting",
        irrigation: "Maintain 5 cm standing water during vegetative stage. Drain field 2 weeks before harvest.",
        fertilizer: "Apply 10-12 tonnes FYM/ha. NPK: 120:60:40 kg/ha. Apply N in 3 splits.",
        yield: "4-6 tonnes/hectare for high-yielding varieties",
        duration: "120-150 days",
        season: "Kharif/Rabi",
      },
      {
        id: "4",
        name: "Wheat",
        description: "Wheat is the second most important cereal crop after rice. Primary source of carbohydrates.",
        sowingTime: "October-November (North India), November-December (Central & South India)",
        spacing: "20-22.5 cm between rows, continuous sowing in rows",
        irrigation: "4-6 irrigations at critical stages: Crown root, Tillering, Jointing, Flowering, Milking, Dough stage",
        fertilizer: "Apply 5-6 tonnes FYM/ha. NPK: 120:60:40 kg/ha. Apply half N as basal, half at first irrigation.",
        yield: "4-5 tonnes/hectare under irrigated conditions",
        duration: "120-150 days",
        season: "Rabi",
      },
      {
        id: "5",
        name: "Cotton",
        description: "Cotton is an important fiber crop known as 'White Gold'. India is the largest producer of cotton.",
        sowingTime: "April-May (irrigated), June-July (rainfed)",
        spacing: "90-120 cm between rows, 45-60 cm between plants",
        irrigation: "First irrigation 3-4 weeks after sowing. Critical stages: Flowering and Boll development.",
        fertilizer: "Apply 10-12 tonnes FYM/ha. NPK: 80:40:40 kg/ha for rainfed, 120:60:60 for irrigated.",
        yield: "15-25 quintals/hectare lint under good management",
        duration: "150-180 days",
        season: "Kharif",
      },
      {
        id: "6",
        name: "Sugarcane",
        description: "Sugarcane is an important commercial crop for sugar and jaggery production.",
        sowingTime: "February-March (Spring), October-November (Autumn)",
        spacing: "90-120 cm between rows",
        irrigation: "First irrigation immediately after planting. Subsequently at 7-10 days interval.",
        fertilizer: "Apply 25-30 tonnes FYM/ha. NPK: 250:100:120 kg/ha. Apply N in 3 splits.",
        yield: "80-100 tonnes/hectare cane yield",
        duration: "12-18 months",
        season: "Spring/Autumn",
      },
      {
        id: "7",
        name: "Potato",
        description: "Potato is one of the most important food crops. Rich in carbohydrates and vitamin C.",
        sowingTime: "October-November (Plains), February-March (Hills)",
        spacing: "60 cm between rows, 20-25 cm between tubers",
        irrigation: "Light irrigation at 7-10 days interval. Keep soil moist but not waterlogged.",
        fertilizer: "Apply 20-25 tonnes FYM/ha. NPK: 180:80:100 kg/ha.",
        yield: "25-30 tonnes/hectare",
        duration: "90-120 days",
        season: "Rabi",
      },
      {
        id: "8",
        name: "Chilli",
        description: "Chilli is an important spice crop grown for its pungency and color. Used fresh and dried.",
        sowingTime: "June-July (Kharif), September-October (Rabi)",
        spacing: "60 cm between rows, 45 cm between plants",
        irrigation: "Drip irrigation recommended. Water at 5-7 days interval.",
        fertilizer: "Apply 20-25 tonnes FYM/ha. NPK: 100:50:50 kg/ha.",
        yield: "2-3 tonnes/hectare dry chilli",
        duration: "150-180 days",
        season: "Kharif/Rabi",
      },
    ];
  }

  async getSchemes(): Promise<GovernmentScheme[]> {
    return [
      {
        id: "1",
        name: "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
        description: "Income support of Rs. 6000 per year to all farmer families across the country in three equal installments.",
        eligibility: [
          "All landholding farmer families",
          "Subject to exclusion criteria of higher income status",
          "Must have valid Aadhaar and bank account",
        ],
        documents: ["Aadhaar Card", "Bank Account Details", "Land Records", "Mobile Number"],
        applyLink: "https://pmkisan.gov.in/",
        category: "subsidy",
      },
      {
        id: "2",
        name: "PM Fasal Bima Yojana",
        description: "Crop insurance scheme providing financial support to farmers suffering crop loss due to natural calamities.",
        eligibility: [
          "All farmers growing notified crops in notified areas",
          "Both loanee and non-loanee farmers",
          "Sharecroppers and tenant farmers also eligible",
        ],
        documents: ["Land Records", "Bank Account", "Sowing Certificate", "Aadhaar Card", "Crop Details"],
        applyLink: "https://pmfby.gov.in/",
        category: "insurance",
      },
      {
        id: "3",
        name: "Kisan Credit Card (KCC)",
        description: "Credit facility to farmers for purchase of agricultural inputs, post-harvest expenses, and consumption needs.",
        eligibility: [
          "All farmers - owner cultivators, tenant farmers, oral lessees, sharecroppers",
          "Must have valid land documents or tenancy agreement",
          "Good credit history preferred",
        ],
        documents: ["Land Records", "Identity Proof", "Address Proof", "Passport Size Photo", "Income Certificate"],
        applyLink: "https://www.nabard.org/",
        category: "credit",
      },
      {
        id: "4",
        name: "Soil Health Card Scheme",
        description: "Provides farmers with soil health cards with nutrient status and recommendations for appropriate dosage of nutrients.",
        eligibility: [
          "All farmers across India",
          "Land ownership or cultivation rights",
          "Willingness to provide soil samples",
        ],
        documents: ["Land Records", "Aadhaar Card", "Mobile Number"],
        applyLink: "https://soilhealth.dac.gov.in/",
        category: "welfare",
      },
      {
        id: "5",
        name: "PM Krishi Sinchayee Yojana",
        description: "Scheme for water conservation, management, and micro irrigation to improve water use efficiency.",
        eligibility: [
          "Farmers with agricultural land",
          "Water source available or planned",
          "Willing to adopt micro-irrigation",
        ],
        documents: ["Land Records", "Bank Account", "Aadhaar Card", "Project Report"],
        applyLink: "https://pmksy.gov.in/",
        category: "subsidy",
      },
      {
        id: "6",
        name: "Agricultural Infrastructure Fund",
        description: "Financing facility for investment in post-harvest management and community farming assets.",
        eligibility: [
          "Farmers, FPOs, PACS, Agri-entrepreneurs",
          "Start-ups in agriculture sector",
          "Central/State agency or Local Body sponsored PPP Projects",
        ],
        documents: ["Project Report", "Land Documents", "Registration Certificate", "Bank Account", "Aadhaar Card"],
        applyLink: "https://agriinfra.dac.gov.in/",
        category: "credit",
      },
      {
        id: "7",
        name: "National Food Security Mission",
        description: "Increasing production of rice, wheat, pulses, and coarse cereals through area expansion and productivity enhancement.",
        eligibility: [
          "Farmers in identified districts",
          "Growing notified crops",
          "Willing to adopt recommended practices",
        ],
        documents: ["Land Records", "Aadhaar Card", "Bank Account"],
        applyLink: "https://nfsm.gov.in/",
        category: "subsidy",
      },
      {
        id: "8",
        name: "Rashtriya Krishi Vikas Yojana",
        description: "State plan scheme for agriculture and allied sectors development with flexibility in implementation.",
        eligibility: [
          "Farmers in participating states",
          "Projects aligned with state agricultural priorities",
          "Varies by state implementation",
        ],
        documents: ["State-specific requirements", "Land Records", "Identity Proof"],
        applyLink: "https://rkvy.nic.in/",
        category: "welfare",
      },
    ];
  }

  async getMarketplaceListings(): Promise<MarketplaceListing[]> {
    return Array.from(this.listings.values()).sort(
      (a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime()
    );
  }

  async createListing(insertListing: InsertListing): Promise<MarketplaceListing> {
    const id = randomUUID();
    const listing: MarketplaceListing = {
      ...insertListing,
      id,
      description: insertListing.description || "",
      postedAt: new Date(),
    };
    this.listings.set(id, listing);
    return listing;
  }
}

export const storage = new MemStorage();
