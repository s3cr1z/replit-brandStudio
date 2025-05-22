import React from 'react';
import { type ThemeWithColors } from "@shared/schema";
import IllustratedThemeCard from './IllustratedThemeCard';
import { motion } from "framer-motion";

interface IllustratedThemeGalleryProps {
  themes: ThemeWithColors[];
  onThemeSelect: (theme: ThemeWithColors) => void;
}

export default function IllustratedThemeGallery({ themes, onThemeSelect }: IllustratedThemeGalleryProps) {
  // Group themes by brand for better organization
  const themesByBrand = themes.reduce((acc, theme) => {
    const brand = theme.brand;
    if (!acc[brand]) {
      acc[brand] = [];
    }
    acc[brand].push(theme);
    return acc;
  }, {} as Record<string, ThemeWithColors[]>);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  return (
    <div className="py-8 px-4">
      <h1 className="text-3xl font-bold mb-8 text-center">Discover Beautiful VS Code Themes</h1>
      <p className="text-center text-lg mb-12 max-w-2xl mx-auto text-muted-foreground">
        Browse our collection of brand-inspired themes with detailed illustrations.
        Each theme tells a visual story and brings unique personality to your coding environment.
      </p>

      {Object.entries(themesByBrand).map(([brand, brandThemes]) => (
        <div key={brand} className="mb-16">
          <h2 className="text-2xl font-semibold mb-6 capitalize">{brand} Themes</h2>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={container}
            initial="hidden"
            animate="show"
          >
            {brandThemes.map(theme => (
              <motion.div key={theme.id} variants={item}>
                <IllustratedThemeCard 
                  theme={theme}
                  onClick={() => onThemeSelect(theme)}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      ))}

      <div className="mt-12 text-center">
        <p className="text-muted-foreground mb-4">
          Can't find what you're looking for? Request a custom theme.
        </p>
        <button className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors">
          Request a Theme
        </button>
      </div>
    </div>
  );
}