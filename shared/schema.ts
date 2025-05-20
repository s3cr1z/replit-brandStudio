import { pgTable, text, serial, integer, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const themes = pgTable("themes", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  brand: text("brand").notNull(),
  description: text("description").notNull(),
  isDark: integer("is_dark").notNull().default(1), // Use integer instead of boolean
  colors: jsonb("colors").notNull(),
  popularity: integer("popularity").notNull().default(0),
  isNew: integer("is_new").notNull().default(0), // Use integer instead of boolean
});

export const themeRequests = pgTable("theme_requests", {
  id: serial("id").primaryKey(),
  brandName: text("brand_name").notNull(),
  brandWebsite: text("brand_website").notNull(),
  reason: text("reason").notNull(),
  email: text("email"),
  status: text("status").notNull().default("pending"),
  createdAt: text("created_at").notNull().default(new Date().toISOString()), // Use ISO string for dates
});

// Theme schemas
export const insertThemeSchema = createInsertSchema(themes, {
  isDark: z.boolean(),
  isNew: z.boolean(),
  colors: z.any(),
}).omit({
  id: true,
  popularity: true,
});

export const themeColorSchema = z.object({
  background: z.string(),
  foreground: z.string(),
  primary: z.string(),
  secondary: z.string(),
  accent: z.string(),
  selection: z.string(),
  activityBar: z.string(),
  sideBar: z.string(),
  editor: z.object({
    keyword: z.string(),
    string: z.string(),
    comment: z.string(),
    function: z.string(),
    variable: z.string(),
    number: z.string(),
    operator: z.string(),
    type: z.string(),
  }),
});

// Theme request schema
export const insertThemeRequestSchema = createInsertSchema(themeRequests, {
  email: z.string().nullable().optional(),
}).omit({
  id: true,
  status: true,
  createdAt: true,
});

// Types
export type InsertTheme = z.infer<typeof insertThemeSchema>;
export type ThemeColors = z.infer<typeof themeColorSchema>;
export type Theme = {
  id: number;
  name: string;
  brand: string;
  description: string;
  isDark: boolean;
  colors: any;
  popularity: number;
  isNew: boolean;
};
export type InsertThemeRequest = z.infer<typeof insertThemeRequestSchema>;
export type ThemeRequest = {
  id: number;
  brandName: string;
  brandWebsite: string;
  reason: string;
  email: string | null;
  status: string;
  createdAt: string;
};

// Utility types for frontend
export type ThemeWithColors = Theme & {
  colors: ThemeColors;
};

export type IDEType = 'vscode' | 'cursor' | 'windsurf';
