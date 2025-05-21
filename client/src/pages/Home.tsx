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
import { generateShareUrl, generateInstallUrl } from "@/lib/theme-export";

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
  const { data, isLoading, isError } = useQuery<{ themes: ThemeWithColors[] }>({
    queryKey: ["/api/themes"],
  });

  // Filter themes based on search, brand, and dark/light mode
  const filteredThemes = data?.themes?.filter((theme: ThemeWithColors) => {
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
      const themeFromUrl = data.themes.find((t) => t.id === themeId);
      
      if (themeFromUrl) {
        setSelectedTheme(themeFromUrl);
      }
    }
    // If we have themes but no theme is selected yet, select the first one
    else if (data?.themes?.length > 0 && !selectedTheme) {
      // Find the first theme that matches the current dark/light mode
      const defaultTheme = data.themes.find((t) => t.isDark === isDark);
      if (defaultTheme) {
        setSelectedTheme(defaultTheme);
      }
    }
  }, [data, params.id, isDark, selectedTheme]);

  // When dark/light mode changes, update the selected theme
  useEffect(() => {
    if (selectedTheme && data?.themes) {
      // Find the matching theme with opposite dark/light mode
      const matchingTheme = data.themes.find((t) => 
        t.brand === selectedTheme.brand && t.isDark === isDark
      );
      
      if (matchingTheme) {
        setSelectedTheme(matchingTheme);
      }
    }
  }, [isDark, selectedTheme, data]);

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

  const handleInstallTheme = async (ide: IDEType) => {
    if (!selectedTheme) return;
    
    try {
      // Increment popularity when exporting
      await apiRequest("POST", `/api/themes/${selectedTheme.id}/popularity`);
      
      const installUrl = generateInstallUrl(selectedTheme.id, ide);
      
      // In a real app, this would open the appropriate IDE URL
      window.open(installUrl, '_blank');
      
      toast({
        title: "Theme installation initiated",
        description: `${selectedTheme.name} installation started for ${ide}`,
      });
    } catch (error) {
      toast({
        title: "Installation failed",
        description: "There was an error opening the installation link",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-2 flex justify-between items-center">
        <div className="flex items-center">
          <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center mr-3">
            <i className="ri-code-s-slash-line text-white text-lg"></i>
          </div>
          <h1 className="text-lg font-semibold text-foreground">Theme Studio</h1>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="flex items-center bg-muted p-1 rounded-full">
            <button 
              className={`px-3 py-1 rounded-full text-sm transition-colors ${!isDark ? "bg-white text-foreground shadow-sm" : "text-muted-foreground"}`}
              onClick={() => isDark && toggleTheme()}
            >
              Light
            </button>
            <button 
              className={`px-3 py-1 rounded-full text-sm transition-colors ${isDark ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground"}`}
              onClick={() => !isDark && toggleTheme()}
            >
              Dark
            </button>
          </div>
          
          <button className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
            <i className="ri-settings-4-line text-foreground"></i>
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
            onInstall={handleInstallTheme}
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
