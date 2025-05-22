import { themes, type Theme, type InsertTheme, themeRequests, type ThemeRequest, type InsertThemeRequest } from "@shared/schema";
import { db } from "./db";
import { eq, sql, asc } from "drizzle-orm";

export interface IStorage {
  // Theme methods
  getAllThemes(): Promise<Theme[]>;
  getThemeById(id: number): Promise<Theme | undefined>;
  getThemesByBrand(brand: string): Promise<Theme[]>;
  increaseThemePopularity(id: number): Promise<void>;
  createTheme(theme: InsertTheme): Promise<Theme>;
  
  // Theme request methods
  createThemeRequest(request: InsertThemeRequest): Promise<ThemeRequest>;
  getAllThemeRequests(): Promise<ThemeRequest[]>;
  
  // Database setup
  seedInitialData(): Promise<void>;
}

// Helper method to convert database integers to booleans for the frontend
function mapThemeToBooleans(theme: any): Theme {
  return {
    ...theme,
    isDark: Boolean(theme.isDark),
    isNew: Boolean(theme.isNew)
  };
}

function createLightVariant(theme: InsertTheme): InsertTheme {
  const colors = theme.colors;
  
  // Create a light variant of the theme
  return {
    ...theme,
    name: `${theme.name} Light`,
    isDark: false,
    colors: {
      background: "#FFFFFF",
      foreground: "#24292e",
      primary: colors.primary,
      secondary: colors.secondary,
      accent: colors.accent,
      selection: colors.selection.replace("0.6", "0.2"),
      activityBar: "#F5F5F5",
      sideBar: "#F0F0F0",
      editor: {
        keyword: colors.editor.keyword,
        string: darkify(colors.editor.string),
        comment: "#6A737D",
        function: darkify(colors.editor.function),
        variable: "#24292e",
        number: darkify(colors.editor.number),
        operator: darkify(colors.editor.operator),
        type: darkify(colors.editor.type)
      }
    }
  };
}

function darkify(color: string): string {
  // Simplified function to make colors darker for light theme variant
  if (color.startsWith("#")) {
    return color; // In a real app, we'd transform this to a darker shade
  }
  return color;
}

export class DatabaseStorage implements IStorage {
  // Get all themes from the database
  async getAllThemes(): Promise<Theme[]> {
    try {
      const result = await db.select().from(themes).orderBy(asc(themes.id));
      return result.map(theme => mapThemeToBooleans(theme));
    } catch (error) {
      console.error('Error fetching themes:', error);
      return [];
    }
  }

  // Get a theme by ID
  async getThemeById(id: number): Promise<Theme | undefined> {
    try {
      const [theme] = await db.select().from(themes).where(eq(themes.id, id));
      return theme ? mapThemeToBooleans(theme) : undefined;
    } catch (error) {
      console.error(`Error fetching theme with ID ${id}:`, error);
      return undefined;
    }
  }

  // Get themes by brand
  async getThemesByBrand(brand: string): Promise<Theme[]> {
    try {
      const result = await db.select().from(themes).where(eq(themes.brand, brand));
      return result.map(theme => mapThemeToBooleans(theme));
    } catch (error) {
      console.error(`Error fetching themes for brand ${brand}:`, error);
      return [];
    }
  }

  // Increase theme popularity
  async increaseThemePopularity(id: number): Promise<void> {
    try {
      await db.update(themes)
        .set({ popularity: sql`${themes.popularity} + 1` })
        .where(eq(themes.id, id));
    } catch (error) {
      console.error(`Error increasing popularity for theme with ID ${id}:`, error);
    }
  }

  // Create a new theme
  async createTheme(insertTheme: InsertTheme): Promise<Theme> {
    try {
      // Convert boolean values to integers for storage and ensure all fields are present
      const dbTheme = {
        name: insertTheme.name,
        brand: insertTheme.brand,
        description: insertTheme.description,
        colors: insertTheme.colors,
        isDark: insertTheme.isDark ? 1 : 0,
        isNew: insertTheme.isNew ? 1 : 0,
        popularity: 0
      };
      
      console.log('Creating theme:', dbTheme.name);
      const [result] = await db.insert(themes).values(dbTheme).returning();
      console.log('Theme created successfully:', result.id);
      return mapThemeToBooleans(result);
    } catch (error) {
      console.error('Error creating theme:', error, insertTheme);
      throw error;
    }
  }

  // Create a theme request
  async createThemeRequest(request: InsertThemeRequest): Promise<ThemeRequest> {
    try {
      const [result] = await db.insert(themeRequests).values({
        ...request,
        status: "pending",
        createdAt: new Date().toISOString()
      }).returning();
      
      return result;
    } catch (error) {
      console.error('Error creating theme request:', error);
      throw error;
    }
  }

  // Get all theme requests
  async getAllThemeRequests(): Promise<ThemeRequest[]> {
    try {
      return await db.select().from(themeRequests).orderBy(asc(themeRequests.id));
    } catch (error) {
      console.error('Error fetching theme requests:', error);
      return [];
    }
  }

  // Seed the database with initial themes if empty
  async seedInitialData(): Promise<void> {
    try {
      // Check if we already have themes
      const existingThemes = await db.select({ count: sql<number>`count(*)` }).from(themes);
      console.log('Database check - themes count:', existingThemes[0].count);
      
      if (existingThemes[0].count === 0) {
        console.log('Seeding initial themes...');
        
        // Initial themes data
        const initialThemes: InsertTheme[] = [
          {
            name: "GitHub Theme",
            brand: "github",
            description: "Clean and professional theme inspired by GitHub's interface",
            isDark: true,
            isNew: false,
            colors: {
              background: "#0E1117",
              foreground: "#c9d1d9",
              primary: "#2188FF",
              secondary: "#79B8FF",
              accent: "#FFAB70",
              selection: "rgba(38, 79, 120, 0.6)",
              activityBar: "#0E1117",
              sideBar: "#161B22",
              editor: {
                keyword: "#ff7b72",
                string: "#A5D6FF",
                comment: "#8B949E",
                function: "#D2A8FF",
                variable: "#79C0FF",
                number: "#79C0FF",
                operator: "#FF7B72",
                type: "#7EE787"
              }
            }
          },
          {
            name: "Spotify Theme",
            brand: "spotify",
            description: "Dark theme with Spotify's iconic green accents",
            isDark: true,
            isNew: true,
            colors: {
              background: "#121212",
              foreground: "#FFFFFF",
              primary: "#1DB954",
              secondary: "#1ED760",
              accent: "#1DB954",
              selection: "rgba(29, 185, 84, 0.3)",
              activityBar: "#121212",
              sideBar: "#181818",
              editor: {
                keyword: "#1DB954",
                string: "#FFFFFF",
                comment: "#B3B3B3",
                function: "#1ED760",
                variable: "#FFFFFF",
                number: "#1ED760",
                operator: "#1DB954",
                type: "#1ED760"
              }
            }
          },
          {
            name: "Dropbox Theme",
            brand: "dropbox",
            description: "Calm and focused theme using Dropbox's blue palette",
            isDark: true,
            isNew: false,
            colors: {
              background: "#0D2F81",
              foreground: "#FFFFFF",
              primary: "#007EE5",
              secondary: "#7B68EE",
              accent: "#E9F0F7",
              selection: "rgba(0, 126, 229, 0.4)",
              activityBar: "#051e55",
              sideBar: "#0a2970",
              editor: {
                keyword: "#007EE5",
                string: "#E9F0F7",
                comment: "#7a9dcb",
                function: "#7B68EE",
                variable: "#FFFFFF",
                number: "#a5c5ff",
                operator: "#007EE5",
                type: "#7B68EE"
              }
            }
          },
          {
            name: "IBM Carbon Theme",
            brand: "ibm",
            description: "Professional and accessible theme based on IBM's Carbon Design System",
            isDark: true,
            isNew: false,
            colors: {
              background: "#161616",
              foreground: "#F4F4F4",
              primary: "#0F62FE",
              secondary: "#4589FF",
              accent: "#FFFFFF",
              selection: "rgba(15, 98, 254, 0.4)",
              activityBar: "#161616",
              sideBar: "#262626",
              editor: {
                keyword: "#0F62FE",
                string: "#42BE65",
                comment: "#6F6F6F",
                function: "#4589FF",
                variable: "#F4F4F4",
                number: "#FF7EB6",
                operator: "#0F62FE",
                type: "#4589FF"
              }
            }
          },
          {
            name: "TryHackMe Theme",
            brand: "tryhackme",
            description: "Cybersecurity-inspired theme with TryHackMe's bold color scheme",
            isDark: true,
            isNew: false,
            colors: {
              background: "#1C2538",
              foreground: "#FFFFFF",
              primary: "#A42E42",
              secondary: "#88CC14",
              accent: "#2F4D8A",
              selection: "rgba(164, 46, 66, 0.4)",
              activityBar: "#131b28",
              sideBar: "#192132",
              editor: {
                keyword: "#A42E42",
                string: "#88CC14",
                comment: "#5D7096",
                function: "#2F4D8A",
                variable: "#FFFFFF",
                number: "#88CC14",
                operator: "#A42E42",
                type: "#2F4D8A"
              }
            }
          }
        ];
        
        // Create light variants of each theme
        const lightThemes = initialThemes.map(theme => createLightVariant(theme));
        
        // Convert all themes for database storage and insert them one by one
        for (const theme of [...initialThemes, ...lightThemes]) {
          await this.createTheme(theme);
        }
        
        console.log('Seeded initial themes successfully');
      }
    } catch (error) {
      console.error('Error seeding initial data:', error);
    }
  }
}

// Export a singleton instance of the database storage
export const storage = new DatabaseStorage();
