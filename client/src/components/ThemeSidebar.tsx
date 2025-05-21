import { useState } from "react";
import { ThemeCard } from "@/components/ui/theme-card";
import { Skeleton } from "@/components/ui/skeleton";
import { ThemeWithColors } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

interface ThemeSidebarProps {
  themes: ThemeWithColors[];
  isLoading: boolean;
  selectedTheme: ThemeWithColors | null;
  onThemeSelect: (theme: ThemeWithColors) => void;
  onFilterChange: (brand: string | null) => void;
  onSearchChange: (query: string) => void;
  onRequestTheme: () => void;
}

const brands = [
  { id: "all", name: "All" },
  { id: "github", name: "GitHub" },
  { id: "spotify", name: "Spotify" },
  { id: "dropbox", name: "Dropbox" },
  { id: "ibm", name: "IBM" },
  { id: "tryhackme", name: "TryHackMe" },
];

const ThemeSidebar = ({
  themes,
  isLoading,
  selectedTheme,
  onThemeSelect,
  onFilterChange,
  onSearchChange,
  onRequestTheme,
}: ThemeSidebarProps) => {
  const [activeBrand, setActiveBrand] = useState<string>("all");

  const handleBrandFilter = (brand: string) => {
    setActiveBrand(brand);
    onFilterChange(brand === "all" ? null : brand);
  };

  return (
    <div className="w-72 bg-card border-r border-border overflow-hidden flex flex-col">
      <div className="p-4 border-b border-border">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search themes..."
            className="w-full pl-10 pr-4 py-2 rounded-lg bg-muted border-0"
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      </div>
      
      <div className="p-4 border-b border-border">
        <h2 className="font-medium text-sm text-muted-foreground mb-3">BRANDS</h2>
        <div className="flex flex-wrap gap-2">
          {brands.map((brand) => (
            <button
              key={brand.id}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                activeBrand === brand.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted hover:bg-muted/80 text-foreground"
              }`}
              onClick={() => handleBrandFilter(brand.id)}
            >
              {brand.name}
            </button>
          ))}
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {isLoading ? (
          // Loading skeletons
          Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="bg-card rounded-lg p-3 border border-border">
              <div className="flex justify-between items-start mb-2">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-4 w-16" />
              </div>
              <div className="flex space-x-1 mb-2">
                <Skeleton className="w-5 h-5 rounded-full" />
                <Skeleton className="w-5 h-5 rounded-full" />
                <Skeleton className="w-5 h-5 rounded-full" />
                <Skeleton className="w-5 h-5 rounded-full" />
              </div>
              <Skeleton className="h-4 w-full" />
            </div>
          ))
        ) : themes.length > 0 ? (
          themes.map((theme) => (
            <ThemeCard
              key={theme.id}
              theme={theme}
              isSelected={selectedTheme?.id === theme.id}
              onClick={() => onThemeSelect(theme)}
            />
          ))
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            No themes found matching your criteria.
          </div>
        )}
      </div>
      
      <div className="p-4 border-t border-border mt-auto">
        <Button 
          variant="outline" 
          className="w-full"
          onClick={onRequestTheme}
        >
          <i className="ri-add-line mr-2"></i>
          <span>Request New Theme</span>
        </Button>
      </div>
    </div>
  );
};

export default ThemeSidebar;
