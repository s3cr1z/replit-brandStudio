import { themes, type Theme, type InsertTheme, themeRequests, type ThemeRequest, type InsertThemeRequest } from "@shared/schema";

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
}

export class MemStorage implements IStorage {
  private themes: Map<number, Theme>;
  private themeRequests: Map<number, ThemeRequest>;
  private currentThemeId: number;
  private currentRequestId: number;

  constructor() {
    this.themes = new Map();
    this.themeRequests = new Map();
    this.currentThemeId = 1;
    this.currentRequestId = 1;
    
    // Populate with initial themes
    this.initializeThemes();
  }
  
  // Helper method to convert database integers to booleans for the frontend
  private mapThemeToBooleans(theme: any): Theme {
    return {
      ...theme,
      isDark: Boolean(theme.isDark),
      isNew: Boolean(theme.isNew)
    };
  }

  private initializeThemes() {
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
    
    // Add light variants
    const lightThemes: InsertTheme[] = initialThemes.map(theme => {
      const lightVariant: InsertTheme = { 
        ...theme,
        name: `${theme.name} Light`,
        isDark: false,
        colors: this.convertToDarkColors(theme.colors)
      };
      return lightVariant;
    });

    // Add all themes to the map
    [...initialThemes, ...lightThemes].forEach(theme => {
      this.createTheme(theme);
    });
  }

  private convertToDarkColors(colors: any): any {
    // Convert dark theme colors to light variant
    // This is a simplified conversion - in a real app, this would be more sophisticated
    return {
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
    };
  }

  async getAllThemes(): Promise<Theme[]> {
    return Array.from(this.themes.values()).map(theme => this.mapThemeToBooleans(theme));
  }

  async getThemeById(id: number): Promise<Theme | undefined> {
    const theme = this.themes.get(id);
    return theme ? this.mapThemeToBooleans(theme) : undefined;
  }

  async getThemesByBrand(brand: string): Promise<Theme[]> {
    return Array.from(this.themes.values())
      .filter((theme) => theme.brand === brand)
      .map(theme => this.mapThemeToBooleans(theme));
  }

  async increaseThemePopularity(id: number): Promise<void> {
    const theme = this.themes.get(id);
    if (theme) {
      theme.popularity += 1;
      this.themes.set(id, theme);
    }
  }

  async createTheme(insertTheme: InsertTheme): Promise<Theme> {
    const id = this.currentThemeId++;
    // Create a theme object matching our type definition
    const theme: Theme = { 
      id, 
      name: insertTheme.name,
      brand: insertTheme.brand,
      description: insertTheme.description,
      colors: insertTheme.colors,
      popularity: 0,
      isDark: insertTheme.isDark,
      isNew: insertTheme.isNew
    };
    this.themes.set(id, theme);
    return theme;
  }

  async createThemeRequest(insertRequest: InsertThemeRequest): Promise<ThemeRequest> {
    const id = this.currentRequestId++;
    // Create a theme request object matching our type definition
    const themeRequest: ThemeRequest = { 
      id,
      brandName: insertRequest.brandName,
      brandWebsite: insertRequest.brandWebsite,
      reason: insertRequest.reason,
      email: insertRequest.email || null,
      status: "pending", 
      createdAt: new Date().toISOString()
    };
    this.themeRequests.set(id, themeRequest);
    return themeRequest;
  }

  async getAllThemeRequests(): Promise<ThemeRequest[]> {
    return Array.from(this.themeRequests.values());
  }
}

function darkify(color: string): string {
  // Simplified function to make colors darker for light theme variant
  if (color.startsWith("#")) {
    return color; // In a real app, we'd transform this to a darker shade
  }
  return color;
}

export const storage = new MemStorage();
