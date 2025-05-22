import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { type ThemeWithColors } from "@shared/schema";
import IllustratedThemeGallery from '@/components/IllustratedThemeGallery';
import ThemePreview from '@/components/ThemePreview';
import ShareModal from '@/components/ShareModal';
import { generateShareUrl } from '@/lib/theme-export';

export default function IllustratedThemes() {
  const [selectedTheme, setSelectedTheme] = useState<ThemeWithColors | null>(null);
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareUrl, setShareUrl] = useState('');

  // Fetch themes from API
  const { data, isLoading, error } = useQuery<{ themes: ThemeWithColors[] }>({
    queryKey: ['/api/themes'],
  });

  const handleThemeSelect = (theme: ThemeWithColors) => {
    setSelectedTheme(theme);
    // Scroll to the top when a theme is selected
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShare = () => {
    if (selectedTheme) {
      const url = generateShareUrl(selectedTheme.id);
      setShareUrl(url);
      setShowShareModal(true);
    }
  };

  const handleCloseShareModal = () => {
    setShowShareModal(false);
  };

  const handleInstallTheme = (ide: string) => {
    // Implementation for theme installation
    console.log(`Installing ${selectedTheme?.name} for ${ide}`);
  };

  if (isLoading) return <div className="flex items-center justify-center h-screen">Loading themes...</div>;
  if (error) return <div className="flex items-center justify-center h-screen">Error loading themes</div>;

  return (
    <div className="min-h-screen bg-background">
      {/* Theme Preview Section (only visible when a theme is selected) */}
      {selectedTheme && (
        <div className="border-b border-border">
          <div className="container mx-auto p-4">
            <ThemePreview 
              theme={selectedTheme}
              onShare={handleShare}
              onInstall={handleInstallTheme}
            />
          </div>
        </div>
      )}

      {/* Illustrated Theme Gallery */}
      <div className="container mx-auto">
        <IllustratedThemeGallery 
          themes={data?.themes || []}
          onThemeSelect={handleThemeSelect}
        />
      </div>

      {/* Share Modal */}
      {selectedTheme && (
        <ShareModal
          isOpen={showShareModal}
          onClose={handleCloseShareModal}
          shareUrl={shareUrl}
          themeName={selectedTheme.name}
        />
      )}
    </div>
  );
}