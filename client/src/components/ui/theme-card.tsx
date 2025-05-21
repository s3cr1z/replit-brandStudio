import { type ThemeWithColors } from "@shared/schema";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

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
        "theme-card bg-card border border-border rounded-lg p-3 cursor-pointer transition-all hover:shadow-md",
        isSelected && "ring-1 ring-primary border-primary"
      )}
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-medium text-sm text-foreground">{theme.name}</h3>
        {(theme.isNew || theme.popularity > 10) && (
          <Badge variant="secondary" className="text-[10px] px-1.5 py-0 font-normal">
            {theme.isNew ? "New" : "Popular"}
          </Badge>
        )}
      </div>
      <div className="flex space-x-1.5 mb-2">
        {colorPreview.map((color, index) => (
          <div 
            key={index} 
            className={cn(
              "w-5 h-5 rounded-full border border-border",
              isSelected && index === 0 && "ring-1 ring-primary"
            )}
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
      <p className="text-xs text-muted-foreground line-clamp-2">{theme.description}</p>
    </div>
  );
}
