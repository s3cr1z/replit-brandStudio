import React from 'react';
import { type ThemeWithColors, type ThemeColors } from "@shared/schema";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

interface IllustratedThemeCardProps {
  theme: ThemeWithColors;
  onClick: () => void;
}

interface IllustrationProps {
  colors: ThemeColors;
  isDark: boolean;
}

export default function IllustratedThemeCard({ theme, onClick }: IllustratedThemeCardProps) {
  // Determine which illustration to use based on the theme brand
  const getIllustrationElement = () => {
    switch (theme.brand) {
      case 'github':
        return <GitHubIllustration colors={theme.colors} isDark={theme.isDark} />;
      case 'spotify':
        return <SpotifyIllustration colors={theme.colors} isDark={theme.isDark} />;
      case 'dropbox':
        return <DropboxIllustration colors={theme.colors} isDark={theme.isDark} />;
      case 'ibm':
        return <IBMIllustration colors={theme.colors} isDark={theme.isDark} />;
      case 'tryhackme':
        return <TryHackMeIllustration colors={theme.colors} isDark={theme.isDark} />;
      default:
        return <DefaultIllustration colors={theme.colors} isDark={theme.isDark} />;
    }
  };

  return (
    <motion.div 
      className={cn(
        "relative overflow-hidden rounded-xl transition-all duration-300",
        "border border-border shadow-md hover:shadow-lg",
        "flex flex-col h-full"
      )}
      whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
      onClick={onClick}
      style={{ backgroundColor: theme.colors.background }}
    >
      {/* Theme illustration */}
      <div className="w-full aspect-[4/3] overflow-hidden relative">
        {getIllustrationElement()}
        {theme.isNew && (
          <div className="absolute top-3 right-3 bg-primary text-white text-xs font-bold px-2 py-1 rounded-full shadow-md">
            NEW
          </div>
        )}
      </div>

      {/* Theme info */}
      <div className="p-4 flex flex-col flex-grow justify-between" style={{ color: theme.colors.foreground }}>
        <div>
          <h3 className="font-bold text-lg mb-1">{theme.name}</h3>
          <p className="text-sm opacity-80">{theme.description}</p>
        </div>
        
        <div className="mt-4 flex items-center justify-between">
          <div className="flex space-x-1">
            {['background', 'primary', 'secondary', 'accent'].map(colorKey => (
              <div 
                key={colorKey}
                className="w-4 h-4 rounded-full border border-white/20"
                style={{ backgroundColor: theme.colors[colorKey] }}
                title={`${colorKey}: ${theme.colors[colorKey]}`}
              />
            ))}
          </div>
          
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-xs group"
            style={{ color: theme.colors.primary }}
          >
            Explore
            <ChevronRight className="h-3 w-3 ml-1 group-hover:translate-x-0.5 transition-transform" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

// GitHub Illustration
const GitHubIllustration: React.FC<IllustrationProps> = ({ colors, isDark }) => (
  <div className="w-full h-full relative" style={{ backgroundColor: colors.background }}>
    <svg width="100%" height="100%" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* GitHub universe with stars and orbits */}
      <circle cx="200" cy="150" r="80" fill={colors.primary} fillOpacity="0.1" />
      <circle cx="200" cy="150" r="120" stroke={colors.primary} strokeOpacity="0.2" strokeWidth="1" strokeDasharray="5 5" />
      <circle cx="200" cy="150" r="60" stroke={colors.primary} strokeOpacity="0.3" strokeWidth="1" />
      
      {/* GitHub cat silhouette */}
      <path d="M200 90C167.5 90 140 117.5 140 150C140 175.5 157.5 197 181.5 203.5C185 204 186.5 202 186.5 200C186.5 198.5 186.5 193 186.5 187.5C170 191.5 166 180 166 180C163 172.5 158.5 170 158.5 170C152.5 165.5 159 165.5 159 165.5C165.5 166 169 173.5 169 173.5C175 184.5 185.5 180.5 187 178.5C187.5 173.5 189.5 170 191.5 168C178 166 164 159.5 164 137.5C164 130 167 124 169.5 119.5C169 118 166.5 111.5 170 100C170 100 176 98 186.5 105C191 103.5 196 103 200.5 103C205 103 210 103.5 214.5 105C225 98 231 100 231 100C234.5 111.5 232 118 231.5 119.5C234 124 237 130 237 137.5C237 159.5 223 166 209.5 168C212 170.5 214 175 214 182.5V200C214 202 215.5 204 219 203.5C243 197 260.5 175.5 260.5 150C260 117.5 232.5 90 200 90Z" 
        fill={isDark ? colors.primary : colors.secondary} />
      
      {/* Code repositories floating around */}
      <rect x="260" y="120" width="40" height="30" rx="4" fill={colors.secondary} fillOpacity="0.7" />
      <rect x="100" y="140" width="40" height="30" rx="4" fill={colors.accent} fillOpacity="0.7" />
      <rect x="180" y="230" width="40" height="30" rx="4" fill={colors.primary} fillOpacity="0.7" />
      <rect x="220" y="70" width="40" height="30" rx="4" fill={colors.editor.function} fillOpacity="0.7" />
      <rect x="140" y="70" width="40" height="30" rx="4" fill={colors.editor.keyword} fillOpacity="0.7" />
      
      {/* Pull request symbol */}
      <circle cx="320" cy="190" r="15" fill={colors.editor.string} fillOpacity="0.7" />
      <path d="M320 175V205M320 175L310 185M320 175L330 185" stroke={isDark ? "white" : "black"} strokeWidth="2" />
      
      {/* Issue symbol */}
      <circle cx="80" cy="190" r="15" fill={colors.editor.variable} fillOpacity="0.7" />
      <circle cx="80" cy="190" r="5" fill={isDark ? "white" : "black"} />
      
      {/* Stars */}
      <circle cx="90" cy="80" r="2" fill="white" />
      <circle cx="120" cy="110" r="2" fill="white" />
      <circle cx="320" cy="95" r="2" fill="white" />
      <circle cx="280" cy="220" r="2" fill="white" />
      <circle cx="350" cy="150" r="2" fill="white" />
      <circle cx="50" cy="150" r="2" fill="white" />
    </svg>
  </div>
);

// Spotify Illustration
const SpotifyIllustration: React.FC<IllustrationProps> = ({ colors, isDark }) => (
  <div className="w-full h-full relative" style={{ backgroundColor: colors.background }}>
    <svg width="100%" height="100%" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Sound waves */}
      <path d="M50 150C50 150 100 100 200 100C300 100 350 150 350 150" stroke={colors.primary} strokeWidth="6" strokeLinecap="round" />
      <path d="M75 180C75 180 125 130 200 130C275 130 325 180 325 180" stroke={colors.primary} strokeWidth="4" strokeLinecap="round" strokeOpacity="0.7" />
      <path d="M100 210C100 210 140 170 200 170C260 170 300 210 300 210" stroke={colors.primary} strokeWidth="3" strokeLinecap="round" strokeOpacity="0.5" />
      
      {/* Spotify logo */}
      <circle cx="200" cy="150" r="60" fill={colors.primary} />
      <path d="M175 175C175 175 190 165 200 165C210 165 225 175 225 175M170 155C170 155 185 145 200 145C215 145 230 155 230 155M165 135C165 135 185 125 200 125C215 125 235 135 235 135" 
        stroke={isDark ? "black" : "white"} strokeWidth="5" strokeLinecap="round" />
      
      {/* Music notes floating around */}
      <path d="M90 80C90 80 90 110 90 115C90 120 85 125 80 125C75 125 70 120 70 115C70 110 75 105 80 105C85 105 90 110 90 115" 
        stroke={colors.accent} strokeWidth="3" fill="none" />
      <circle cx="82" cy="80" r="5" fill={colors.accent} />
      
      <path d="M310 90C310 90 310 120 310 125C310 130 305 135 300 135C295 135 290 130 290 125C290 120 295 115 300 115C305 115 310 120 310 125" 
        stroke={colors.accent} strokeWidth="3" fill="none" />
      <circle cx="302" cy="90" r="5" fill={colors.accent} />
      
      <path d="M270 200C270 200 270 230 270 235C270 240 265 245 260 245C255 245 250 240 250 235C250 230 255 225 260 225C265 225 270 230 270 235" 
        stroke={colors.secondary} strokeWidth="3" fill="none" />
      <circle cx="262" cy="200" r="5" fill={colors.secondary} />
      
      <path d="M130 200C130 200 130 230 130 235C130 240 125 245 120 245C115 245 110 240 110 235C110 230 115 225 120 225C125 225 130 230 130 235" 
        stroke={colors.secondary} strokeWidth="3" fill="none" />
      <circle cx="122" cy="200" r="5" fill={colors.secondary} />
      
      {/* Equalizer bars */}
      <rect x="335" y="140" width="5" height="20" fill={colors.accent} />
      <rect x="345" y="130" width="5" height="40" fill={colors.accent} />
      <rect x="355" y="120" width="5" height="60" fill={colors.accent} />
      <rect x="365" y="150" width="5" height="30" fill={colors.accent} />
      
      <rect x="35" y="140" width="5" height="20" fill={colors.accent} />
      <rect x="45" y="130" width="5" height="40" fill={colors.accent} />
      <rect x="55" y="120" width="5" height="60" fill={colors.accent} />
      <rect x="65" y="150" width="5" height="30" fill={colors.accent} />
    </svg>
  </div>
);

// Dropbox Illustration
const DropboxIllustration: React.FC<IllustrationProps> = ({ colors, isDark }) => (
  <div className="w-full h-full relative" style={{ backgroundColor: colors.background }}>
    <svg width="100%" height="100%" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Clouds */}
      <path d="M310 100C310 77.9086 292.091 60 270 60C247.909 60 230 77.9086 230 100C230 122.091 247.909 140 270 140C292.091 140 310 122.091 310 100Z" fill={colors.primary} fillOpacity="0.3" />
      <path d="M200 80C200 57.9086 182.091 40 160 40C137.909 40 120 57.9086 120 80C120 102.091 137.909 120 160 120C182.091 120 200 102.091 200 80Z" fill={colors.primary} fillOpacity="0.3" />
      <path d="M160 130C160 107.909 142.091 90 120 90C97.9086 90 80 107.909 80 130C80 152.091 97.9086 170 120 170C142.091 170 160 152.091 160 130Z" fill={colors.secondary} fillOpacity="0.3" />
      
      {/* Dropbox main shape */}
      <path d="M170 120L200 140L230 120L200 100L170 120Z" fill={colors.primary} />
      <path d="M230 120L200 140L230 160L260 140L230 120Z" fill={colors.primary} fillOpacity="0.9" />
      <path d="M170 120L200 140L170 160L140 140L170 120Z" fill={colors.primary} fillOpacity="0.8" />
      <path d="M200 140L170 160L200 180L230 160L200 140Z" fill={colors.primary} fillOpacity="0.7" />
      
      {/* Floating files */}
      <rect x="130" y="220" width="30" height="40" rx="3" fill={colors.secondary} />
      <path d="M130 230L160 230" stroke="white" strokeWidth="1" strokeOpacity="0.5" />
      <path d="M130 240L160 240" stroke="white" strokeWidth="1" strokeOpacity="0.5" />
      <path d="M130 250L150 250" stroke="white" strokeWidth="1" strokeOpacity="0.5" />
      
      <rect x="240" y="220" width="30" height="40" rx="3" fill={colors.accent} />
      <path d="M240 230L270 230" stroke="white" strokeWidth="1" strokeOpacity="0.5" />
      <path d="M240 240L270 240" stroke="white" strokeWidth="1" strokeOpacity="0.5" />
      <path d="M240 250L260 250" stroke="white" strokeWidth="1" strokeOpacity="0.5" />
      
      <rect x="70" y="200" width="30" height="40" rx="3" fill={colors.editor.keyword} />
      <path d="M70 210L100 210" stroke="white" strokeWidth="1" strokeOpacity="0.5" />
      <path d="M70 220L100 220" stroke="white" strokeWidth="1" strokeOpacity="0.5" />
      <path d="M70 230L90 230" stroke="white" strokeWidth="1" strokeOpacity="0.5" />
      
      <rect x="300" y="200" width="30" height="40" rx="3" fill={colors.editor.function} />
      <path d="M300 210L330 210" stroke="white" strokeWidth="1" strokeOpacity="0.5" />
      <path d="M300 220L330 220" stroke="white" strokeWidth="1" strokeOpacity="0.5" />
      <path d="M300 230L320 230" stroke="white" strokeWidth="1" strokeOpacity="0.5" />
      
      {/* Connection lines */}
      <path d="M175 180C175 180 145 200 145 220" stroke={colors.primary} strokeWidth="1" strokeDasharray="3 3" />
      <path d="M225 180C225 180 255 200 255 220" stroke={colors.primary} strokeWidth="1" strokeDasharray="3 3" />
      <path d="M150 120C150 120 100 150 100 200" stroke={colors.primary} strokeWidth="1" strokeDasharray="3 3" />
      <path d="M250 120C250 120 300 150 300 200" stroke={colors.primary} strokeWidth="1" strokeDasharray="3 3" />
    </svg>
  </div>
);

// IBM Illustration
const IBMIllustration: React.FC<IllustrationProps> = ({ colors, isDark }) => (
  <div className="w-full h-full relative" style={{ backgroundColor: colors.background }}>
    <svg width="100%" height="100%" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* IBM iconic stripes pattern */}
      <rect x="130" y="100" width="140" height="10" fill={colors.primary} />
      <rect x="130" y="120" width="140" height="10" fill={colors.primary} />
      <rect x="130" y="140" width="140" height="10" fill={colors.primary} />
      <rect x="130" y="160" width="140" height="10" fill={colors.primary} />
      <rect x="130" y="180" width="140" height="10" fill={colors.primary} />
      
      {/* IBM text logo */}
      <path d="M150 130H170V150H150V130Z" fill={colors.primary} />
      <rect x="180" y="130" width="10" height="20" fill={colors.primary} />
      <path d="M200 130H220V135H200V130Z" fill={colors.primary} />
      <path d="M200 140H220V145H200V140Z" fill={colors.primary} />
      <path d="M200 150H220V155H200V150Z" fill={colors.primary} />
      <path d="M230 130H240V150H250V130H260V150H230V130Z" fill={colors.primary} />
      
      {/* Abstract circuit patterns */}
      <circle cx="100" cy="150" r="30" stroke={colors.secondary} strokeWidth="2" fill="none" />
      <circle cx="100" cy="150" r="15" stroke={colors.secondary} strokeWidth="2" fill="none" />
      <path d="M100 120V90" stroke={colors.secondary} strokeWidth="2" />
      <path d="M100 180V210" stroke={colors.secondary} strokeWidth="2" />
      <path d="M70 150H40" stroke={colors.secondary} strokeWidth="2" />
      
      <circle cx="300" cy="150" r="30" stroke={colors.secondary} strokeWidth="2" fill="none" />
      <circle cx="300" cy="150" r="15" stroke={colors.secondary} strokeWidth="2" fill="none" />
      <path d="M300 120V90" stroke={colors.secondary} strokeWidth="2" />
      <path d="M300 180V210" stroke={colors.secondary} strokeWidth="2" />
      <path d="M330 150H360" stroke={colors.secondary} strokeWidth="2" />
      
      {/* Data flow visualization */}
      <path d="M40 90H360" stroke={colors.accent} strokeWidth="1" strokeOpacity="0.5" strokeDasharray="5 5" />
      <path d="M40 210H360" stroke={colors.accent} strokeWidth="1" strokeOpacity="0.5" strokeDasharray="5 5" />
      
      <circle cx="60" cy="90" r="5" fill={colors.editor.function} />
      <circle cx="140" cy="90" r="5" fill={colors.editor.function} />
      <circle cx="220" cy="90" r="5" fill={colors.editor.function} />
      <circle cx="300" cy="90" r="5" fill={colors.editor.function} />
      
      <circle cx="100" cy="210" r="5" fill={colors.editor.keyword} />
      <circle cx="180" cy="210" r="5" fill={colors.editor.keyword} />
      <circle cx="260" cy="210" r="5" fill={colors.editor.keyword} />
      <circle cx="340" cy="210" r="5" fill={colors.editor.keyword} />
      
      {/* Carbon design pattern suggestion */}
      <rect x="60" y="240" width="40" height="20" rx="2" fill={colors.primary} fillOpacity="0.7" />
      <rect x="120" y="240" width="40" height="20" rx="2" fill={colors.primary} fillOpacity="0.5" />
      <rect x="180" y="240" width="40" height="20" rx="2" fill={colors.primary} fillOpacity="0.7" />
      <rect x="240" y="240" width="40" height="20" rx="2" fill={colors.primary} fillOpacity="0.5" />
      <rect x="300" y="240" width="40" height="20" rx="2" fill={colors.primary} fillOpacity="0.7" />
    </svg>
  </div>
);

// TryHackMe Illustration
const TryHackMeIllustration: React.FC<IllustrationProps> = ({ colors, isDark }) => (
  <div className="w-full h-full relative" style={{ backgroundColor: colors.background }}>
    <svg width="100%" height="100%" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Digital grid background */}
      <path d="M50 50H350M50 100H350M50 150H350M50 200H350M50 250H350M50 50V250M100 50V250M150 50V250M200 50V250M250 50V250M300 50V250M350 50V250" 
        stroke={colors.secondary} strokeOpacity="0.2" strokeWidth="1" />
      
      {/* Padlock symbol */}
      <rect x="160" y="130" width="80" height="60" rx="5" fill={colors.primary} />
      <path d="M180 130V110C180 99 190 90 200 90C210 90 220 99 220 110V130" stroke={colors.background} strokeWidth="8" />
      <circle cx="200" cy="160" r="10" fill={colors.background} />
      <rect x="195" y="160" width="10" height="15" fill={colors.background} />
      
      {/* Terminal with hacking code */}
      <rect x="60" y="60" width="100" height="70" rx="5" fill={colors.accent} fillOpacity="0.8" />
      <rect x="65" y="65" width="90" height="60" rx="3" fill={colors.background} />
      <path d="M70 75L85 85L70 95" stroke={colors.editor.string} strokeWidth="2" />
      <path d="M90 80H110" stroke={colors.editor.function} strokeWidth="2" />
      <path d="M90 90H105" stroke={colors.editor.keyword} strokeWidth="2" />
      <path d="M70 105H110" stroke={colors.editor.variable} strokeWidth="2" />
      <path d="M70 115H100" stroke={colors.editor.variable} strokeWidth="2" />
      
      {/* Server racks */}
      <rect x="270" y="70" width="60" height="80" rx="2" fill={colors.secondary} fillOpacity="0.7" />
      <rect x="275" y="75" width="50" height="10" rx="1" fill={colors.background} fillOpacity="0.6" />
      <rect x="275" y="90" width="50" height="10" rx="1" fill={colors.background} fillOpacity="0.6" />
      <rect x="275" y="105" width="50" height="10" rx="1" fill={colors.background} fillOpacity="0.6" />
      <rect x="275" y="120" width="50" height="10" rx="1" fill={colors.background} fillOpacity="0.6" />
      <rect x="275" y="135" width="50" height="10" rx="1" fill={colors.background} fillOpacity="0.6" />
      
      {/* Cyber attack visualization */}
      <path d="M60 200C60 200 100 180 140 200C180 220 220 180 260 200C300 220 340 200 340 200" 
        stroke={colors.editor.string} strokeWidth="2" strokeDasharray="5 5" />
      
      {/* Shield and sword */}
      <path d="M80 200L100 190V220L80 230L60 220V190L80 200Z" fill={colors.editor.keyword} fillOpacity="0.8" />
      <path d="M320 200L340 190V220L320 230L300 220V190L320 200Z" fill={colors.editor.function} fillOpacity="0.8" />
      
      {/* Binary code */}
      <text x="70" y="250" fill={colors.foreground} opacity="0.7" fontSize="8">10110101</text>
      <text x="120" y="250" fill={colors.foreground} opacity="0.7" fontSize="8">01001101</text>
      <text x="170" y="250" fill={colors.foreground} opacity="0.7" fontSize="8">11100010</text>
      <text x="220" y="250" fill={colors.foreground} opacity="0.7" fontSize="8">00111011</text>
      <text x="270" y="250" fill={colors.foreground} opacity="0.7" fontSize="8">10010110</text>
      <text x="320" y="250" fill={colors.foreground} opacity="0.7" fontSize="8">01101001</text>
    </svg>
  </div>
);

// Default Illustration as a fallback
const DefaultIllustration: React.FC<IllustrationProps> = ({ colors, isDark }) => (
  <div className="w-full h-full relative" style={{ backgroundColor: colors.background }}>
    <svg width="100%" height="100%" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="200" cy="150" r="80" fill={colors.primary} fillOpacity="0.2" />
      <circle cx="200" cy="150" r="60" fill={colors.primary} fillOpacity="0.3" />
      <circle cx="200" cy="150" r="40" fill={colors.primary} fillOpacity="0.4" />
      <circle cx="200" cy="150" r="20" fill={colors.primary} fillOpacity="0.6" />
      
      <path d="M120 150H280" stroke={colors.secondary} strokeWidth="3" strokeLinecap="round" />
      <path d="M200 70V230" stroke={colors.secondary} strokeWidth="3" strokeLinecap="round" />
      
      <path d="M140 110L260 190" stroke={colors.accent} strokeWidth="2" strokeLinecap="round" />
      <path d="M140 190L260 110" stroke={colors.accent} strokeWidth="2" strokeLinecap="round" />
      
      <rect x="160" y="110" width="80" height="80" rx="4" stroke={colors.editor.keyword} strokeWidth="2" fill="none" />
      
      <circle cx="100" cy="80" r="10" fill={colors.editor.string} fillOpacity="0.7" />
      <circle cx="300" cy="80" r="10" fill={colors.editor.function} fillOpacity="0.7" />
      <circle cx="100" cy="220" r="10" fill={colors.editor.variable} fillOpacity="0.7" />
      <circle cx="300" cy="220" r="10" fill={colors.editor.comment} fillOpacity="0.7" />
    </svg>
  </div>
);