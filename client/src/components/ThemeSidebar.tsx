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
    <div className="w-1/4 bg-gray-50 dark:bg-gray-800 overflow-y-auto p-4 border-r border-gray-200 dark:border-gray-700">
      <div className="mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Search themes..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      </div>
      
      <div className="mb-4">
        <h2 className="font-semibold text-lg mb-2 text-gray-900 dark:text-gray-100">Brands</h2>
        <div className="flex flex-wrap gap-2">
          {brands.map((brand) => (
            <button
              key={brand.id}
              className={`px-3 py-1 rounded-full text-sm ${
                activeBrand === brand.id
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200"
              }`}
              onClick={() => handleBrandFilter(brand.id)}
            >
              {brand.name}
            </button>
          ))}
        </div>
      </div>
      
      <div className="space-y-3">
        {isLoading ? (
          // Loading skeletons
          Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="bg-white dark:bg-gray-700 rounded-lg p-3 shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-4 w-16" />
              </div>
              <div className="flex space-x-1 mb-2">
                <Skeleton className="w-6 h-6 rounded-full" />
                <Skeleton className="w-6 h-6 rounded-full" />
                <Skeleton className="w-6 h-6 rounded-full" />
                <Skeleton className="w-6 h-6 rounded-full" />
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
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            No themes found matching your criteria.
          </div>
        )}
      </div>
      
      <div className="mt-6">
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
