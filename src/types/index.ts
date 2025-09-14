// src/types.ts

// Food item details
export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;          // e.g., "Biryani", "Snacks"
  cuisine: string;           // e.g., "Indian", "Chinese"
  image: string;             // URL or local path
  safetyRating: number;      // e.g., 1-5 stars
  preparationTime: number;   // in minutes
  spiceLevel: 'Mild' | 'Medium' | 'Hot' | 'Extra Hot';
  tastes: string[];          // e.g., ["Spicy", "Savory"]
  allergens: string[];       // e.g., ["Peanuts", "Dairy"]
  isVeg: boolean;
  isJain: boolean;
  ingredients: string[];
}

// Train station details
export interface Station {
  id: string;
  name: string;
  code: string;
  state: string;
  deliveryAvailable: boolean;
}

// Individual order item
export interface OrderItem {
  foodItem: FoodItem;
  quantity: number;
  customizations?: string[];         // optional for custom requests
  specialInstructions?: string;      // optional
}

// Full order details
export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  totalAmount: number;
  orderTime: Date;
  deliveryStation: Station;
  trainNumber: string;
  coachNumber: string;
  seatNumber: string;
  status: 'placed' | 'preparing' | 'packed' | 'in-transit' | 'delivered';
  estimatedDelivery: Date;
}

// User details
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  preferences?: {
    spiceLevel?: 'Mild' | 'Medium' | 'Hot' | 'Extra Hot';
    dietaryRestrictions?: string[]; // e.g., ["Vegan", "Nut-Free"]
    favoriteCuisines?: string[];    // e.g., ["Indian", "Italian"]
  };
}
