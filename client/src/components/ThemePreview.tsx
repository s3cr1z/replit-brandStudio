import { useState } from "react";
import { type ThemeWithColors, type IDEType } from "@shared/schema";
import CodeEditor from "@/components/CodeEditor";
import { AnimatedThemeTransition, AnimatedTextColorTransition } from "@/components/AnimatedThemeTransition";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Download, Share2, ChevronDown, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

interface ThemePreviewProps {
  theme: ThemeWithColors;
  onShare: () => void;
  onInstall: (ide: IDEType) => void;
}

const ideOptions = [
  { id: 'vscode', name: 'VS Code', icon: 'ri-visual-studio-line', color: 'text-blue-500' },
  { id: 'cursor', name: 'Cursor', icon: 'ri-cursor-line', color: 'text-purple-500' },
  { id: 'windsurf', name: 'Windsurf', icon: 'ri-windy-line', color: 'text-teal-500' },
];

const ThemePreview = ({ theme, onShare, onInstall }: ThemePreviewProps) => {
  const [selectedIDE, setSelectedIDE] = useState<IDEType>('vscode');

  const handleIDESelect = (ide: IDEType) => {
    setSelectedIDE(ide);
  };

  // Find the selected IDE details
  const selectedIDEOption = ideOptions.find(option => option.id === selectedIDE) || ideOptions[0];

  return (
    <div className="flex-1 flex flex-col bg-background">
      <AnimatedThemeTransition theme={theme}>
        {/* Theme actions toolbar */}
        <div className="bg-card border-b border-border p-4 flex justify-between items-center">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-xl font-semibold text-foreground">
                <AnimatedTextColorTransition color={theme.colors.foreground}>
                  {theme.name}
                </AnimatedTextColorTransition>
              </h2>
              {theme.isNew && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 15 }}
                >
                  <Badge variant="secondary" className="text-xs font-normal">New</Badge>
                </motion.div>
              )}
            </div>
            <p className="text-sm">
              <AnimatedTextColorTransition color={theme.colors.foreground} className="opacity-60">
                {theme.description}
              </AnimatedTextColorTransition>
            </p>
          </motion.div>
          
          <motion.div 
            className="flex items-center gap-3"
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <Button 
              variant="outline" 
              size="sm"
              onClick={onShare}
              className="flex items-center gap-2 bg-gradient-to-b from-muted/50 to-muted hover:from-muted/70 hover:to-muted/50 transition-all group"
            >
              <Share2 className="h-4 w-4 group-hover:scale-110 transition-transform" />
              <span className="font-medium">Share</span>
            </Button>
            
            <div className="flex items-center">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="relative group rounded-r-none border-r-0 bg-gradient-to-b from-muted/50 to-muted hover:from-muted/70 hover:to-muted/50 transition-all"
                  >
                    <span className="flex items-center gap-2">
                      <i className={`${selectedIDEOption.icon} ${selectedIDEOption.color} text-base`}></i>
                      <span className="text-sm font-medium">{selectedIDEOption.name}</span>
                    </span>
                    <ChevronDown className="h-3 w-3 ml-2 opacity-70 group-hover:translate-y-0.5 transition-transform" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="min-w-[140px] p-1">
                  {ideOptions.map((option) => (
                    <DropdownMenuItem 
                      key={option.id} 
                      onClick={() => handleIDESelect(option.id as IDEType)}
                      className={`cursor-pointer flex items-center gap-2 my-0.5 rounded-md text-sm px-3 py-2 hover:bg-primary/10 
                        ${selectedIDE === option.id ? 'bg-primary/10 font-medium' : ''}`}
                    >
                      <i className={`${option.icon} ${option.color} text-base`}></i>
                      <span>{option.name}</span>
                      {selectedIDE === option.id && (
                        <motion.div 
                          layoutId="activeIndicator"
                          className="ml-auto h-1.5 w-1.5 rounded-full bg-primary"
                        ></motion.div>
                      )}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              
              <Button 
                size="sm" 
                className="rounded-l-none relative group overflow-hidden transition-all duration-300 shadow-md hover:shadow-lg"
                onClick={() => onInstall(selectedIDE)}
                style={{
                  backgroundColor: theme.colors.primary,
                }}
              >
                <span className="flex items-center gap-2 relative z-10">
                  <span className="font-medium">Install</span>
                  <ExternalLink className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/0 to-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Button>
            </div>
          </motion.div>
        </div>
        
        {/* VS Code Editor Mockup */}
        <div className="flex-1 p-4 overflow-hidden">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-full"
          >
            <CodeEditor theme={theme} />
          </motion.div>
        </div>
      </AnimatedThemeTransition>
    </div>
  );
};

export default ThemePreview;
