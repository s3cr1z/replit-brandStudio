import { type ThemeWithColors } from "@shared/schema";
import { cn } from "@/lib/utils";

interface ThemeCardProps {
  theme: ThemeWithColors;
  isSelected: boolean;
  onClick: () => void;
}

export function ThemeCard({ theme, isSelected, onClick }: ThemeCardProps) {
  // Extract primary colors for the theme color preview circles
  const colorPreview = [
    theme.colors.background,
    theme.colors.primary,
    theme.colors.secondary,
    theme.colors.accent,
  ];

  return (
    <div 
      className={cn(
        "theme-card bg-white dark:bg-gray-800 rounded-lg p-3 cursor-pointer shadow-sm transition-all hover:translate-y-[-5px] hover:shadow-md",
        isSelected && "ring-2 ring-blue-500"
      )}
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-medium text-gray-900 dark:text-white">{theme.name}</h3>
        {(theme.isNew || theme.popularity > 10) && (
          <span className="text-xs px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-gray-800 dark:text-gray-200">
            {theme.isNew ? "New" : "Popular"}
          </span>
        )}
      </div>
      <div className="flex space-x-1 mb-2">
        {colorPreview.map((color, index) => (
          <div 
            key={index} 
            className="w-6 h-6 rounded-full" 
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400">{theme.description}</p>
    </div>
  );
}
