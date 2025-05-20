import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertThemeRequestSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all themes
  app.get("/api/themes", async (req, res) => {
    try {
      const themes = await storage.getAllThemes();
      res.json({ themes });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch themes" });
    }
  });

  // Get themes by brand
  app.get("/api/themes/brand/:brand", async (req, res) => {
    try {
      const { brand } = req.params;
      const themes = await storage.getThemesByBrand(brand);
      res.json({ themes });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch themes by brand" });
    }
  });

  // Get theme by ID
  app.get("/api/themes/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid theme ID" });
      }

      const theme = await storage.getThemeById(id);
      if (!theme) {
        return res.status(404).json({ message: "Theme not found" });
      }

      res.json({ theme });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch theme" });
    }
  });

  // Increase theme popularity (when users download/share it)
  app.post("/api/themes/:id/popularity", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid theme ID" });
      }

      const theme = await storage.getThemeById(id);
      if (!theme) {
        return res.status(404).json({ message: "Theme not found" });
      }

      await storage.increaseThemePopularity(id);
      res.json({ message: "Theme popularity increased" });
    } catch (error) {
      res.status(500).json({ message: "Failed to update theme popularity" });
    }
  });

  // Submit theme request
  app.post("/api/theme-requests", async (req, res) => {
    try {
      const validationResult = insertThemeRequestSchema.safeParse(req.body);
      
      if (!validationResult.success) {
        return res.status(400).json({ 
          message: "Invalid request data", 
          errors: validationResult.error.format() 
        });
      }

      const themeRequest = await storage.createThemeRequest(validationResult.data);
      res.status(201).json({ themeRequest });
    } catch (error) {
      res.status(500).json({ message: "Failed to submit theme request" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
