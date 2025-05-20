import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation, useParams } from "wouter";
import { useTheme } from "@/hooks/use-theme";
import { useToast } from "@/hooks/use-toast";
import ThemeSidebar from "@/components/ThemeSidebar";
import ThemePreview from "@/components/ThemePreview";
import ShareModal from "@/components/ShareModal";
import RequestModal from "@/components/RequestModal";
import { ThemeWithColors, IDEType } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { generateShareUrl } from "@/lib/theme-export";

const Home = () => {
  const [showShareModal, setShowShareModal] = useState(false);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState<ThemeWithColors | null>(null);
  const [filterBrand, setFilterBrand] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const { isDark, toggleTheme } = useTheme();
  const { toast } = useToast();
  const [_, setLocation] = useLocation();
  const params = useParams<{ id: string }>();

  // Fetch all themes
  const { data, isLoading, isError } = useQuery({
    queryKey: ["/api/themes"],
  });

  // Filter themes based on search, brand, and dark/light mode
  const filteredThemes = data?.themes.filter((theme: ThemeWithColors) => {
    const matchesSearch = searchQuery === "" || 
      theme.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      theme.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesBrand = filterBrand === null || filterBrand === "all" || theme.brand === filterBrand;
    
    const matchesMode = theme.isDark === isDark;
    
    return matchesSearch && matchesBrand && matchesMode;
  }) || [];

  useEffect(() => {
    // If we have themes and there's an ID in the URL, load that theme
    if (data?.themes && params.id) {
      const themeId = parseInt(params.id);
      const themeFromUrl = data.themes.find((t: ThemeWithColors) => t.id === themeId);
      
      if (themeFromUrl) {
        setSelectedTheme(themeFromUrl);
      }
    }
    // If we have themes but no theme is selected yet, select the first one
    else if (data?.themes?.length > 0 && !selectedTheme) {
      // Find the first theme that matches the current dark/light mode
      const defaultTheme = data.themes.find((t: ThemeWithColors) => t.isDark === isDark);
      if (defaultTheme) {
        setSelectedTheme(defaultTheme);
      }
    }
  }, [data, params.id, isDark]);

  // When dark/light mode changes, update the selected theme
  useEffect(() => {
    if (selectedTheme && data?.themes) {
      // Find the matching theme with opposite dark/light mode
      const matchingTheme = data.themes.find((t: ThemeWithColors) => 
        t.brand === selectedTheme.brand && t.isDark === isDark
      );
      
      if (matchingTheme) {
        setSelectedTheme(matchingTheme);
      }
    }
  }, [isDark]);

  const handleThemeSelect = (theme: ThemeWithColors) => {
    setSelectedTheme(theme);
    setLocation(`/theme/${theme.id}`);
    
    // Increment theme popularity
    apiRequest("POST", `/api/themes/${theme.id}/popularity`).catch(() => {
      // Silent fail on popularity increase
    });
  };

  const handleShareTheme = () => {
    if (selectedTheme) {
      setShowShareModal(true);
    }
  };

  const handleExportTheme = async (ide: IDEType) => {
    if (!selectedTheme) return;
    
    try {
      // Increment popularity when exporting
      await apiRequest("POST", `/api/themes/${selectedTheme.id}/popularity`);
      
      // In a real app, this would generate and download a theme file
      // For now, just show a toast success message
      toast({
        title: "Theme exported successfully",
        description: `${selectedTheme.name} has been exported for ${ide}`,
      });
    } catch (error) {
      toast({
        title: "Export failed",
        description: "There was an error exporting the theme",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-md px-6 py-4 flex justify-between items-center">
        <div className="flex items-center">
          <i className="ri-code-s-slash-line text-blue-500 dark:text-blue-400 text-3xl mr-2"></i>
          <h1 className="text-xl font-semibold text-gray-900 dark:text-white">VS Code Theme Explorer</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center">
            <span className="mr-2 text-gray-700 dark:text-gray-300">Light</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox"
                checked={isDark}
                onChange={toggleTheme}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            </label>
            <span className="ml-2 text-gray-700 dark:text-gray-300">Dark</span>
          </div>
          
          <button className="flex items-center bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded">
            <i className="ri-github-fill mr-2"></i>
            <span>Login with GitHub</span>
          </button>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="flex flex-1 overflow-hidden">
        {/* Left Sidebar - Theme Selection */}
        <ThemeSidebar
          themes={filteredThemes}
          isLoading={isLoading}
          selectedTheme={selectedTheme}
          onThemeSelect={handleThemeSelect}
          onFilterChange={setFilterBrand}
          onSearchChange={setSearchQuery}
          onRequestTheme={() => setShowRequestModal(true)}
        />
        
        {/* Right Content - Preview */}
        {selectedTheme && (
          <ThemePreview
            theme={selectedTheme}
            onShare={handleShareTheme}
            onExport={handleExportTheme}
          />
        )}
      </main>

      {/* Modals */}
      {selectedTheme && (
        <>
          <ShareModal
            isOpen={showShareModal}
            onClose={() => setShowShareModal(false)}
            shareUrl={generateShareUrl(selectedTheme.id)}
            themeName={selectedTheme.name}
          />
          
          <RequestModal
            isOpen={showRequestModal}
            onClose={() => setShowRequestModal(false)}
          />
        </>
      )}
    </div>
  );
};

export default Home;
