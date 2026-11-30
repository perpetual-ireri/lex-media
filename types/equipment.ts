export type EquipmentCategory = 
  | "Cameras" 
  | "Lenses" 
  | "Tripods" 
  | "Stabilizers" 
  | "Lighting" 
  | "Audio" 
  | "Drones" 
  | "Livestreaming" 
  | "Accessories";

export interface Equipment {
  id: string;
  name: string;
  category: EquipmentCategory;
  pricePerDay: number; // In KES
  features: string[];
  badge?: string; // e.g., "Heavy Duty", "HDMI Output"
  image?: string;
}

export interface CartItem extends Equipment {
  quantity: number;
}