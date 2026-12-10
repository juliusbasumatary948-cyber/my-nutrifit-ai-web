export type ProductCategory = "Training Gear" | "Hydration & Prep" | "Nutrition" | "Coaching";

export type ProductIllustrationId =
  | "core-roller"
  | "jump-rope"
  | "hydration-bottle"
  | "food-scale"
  | "meal-containers"
  | "protein-pouch";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  tagline: string;
  description: string;
  specs: string[];
  badge?: string;
  featured: boolean;
  illustration: ProductIllustrationId;
}

export const products: Product[] = [];

export const productCategories: ("All" | ProductCategory)[] = [
  "All",
  "Training Gear",
  "Hydration & Prep",
  "Nutrition",
];
