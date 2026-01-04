import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, real } from "drizzle-orm/pg-core";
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

export type BadgeType = "best_quality" | "best_price" | "sensitive_skin";

export type SPFLevel = "30" | "50" | "50+";
export type ProductType = "mineral" | "chemical" | "hybrid";
export type UseCase = "bambini" | "viso" | "sport" | "corpo";
export type PriceRange = "€" | "€€" | "€€€";

export interface Product {
  id: string;
  name: string;
  brand: string;
  imageUrl: string;
  spf: SPFLevel;
  type: ProductType;
  useCase: UseCase[];
  priceRange: PriceRange;
  price: number;
  pros: string[];
  cons: string[];
  badge?: BadgeType;
  whyWeLikeIt: string;
  whenNotSuitable: string;
  keyIngredients: string[];
  warnings?: string;
  sourceUrl?: string;
  affiliateUrl: string;
}

export interface FilterState {
  spf: SPFLevel | null;
  type: ProductType | null;
  useCase: UseCase | null;
  priceRange: PriceRange | null;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
