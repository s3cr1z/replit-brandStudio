import { useState } from "react";
import { type ThemeWithColors, type IDEType } from "@shared/schema";
import CodeEditor from "@/components/CodeEditor";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Download, Share2, ChevronDown, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";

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
      {/* Theme actions toolbar */}
      <div className="bg-card border-b border-border p-4 flex justify-between items-center">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="text-xl font-semibold text-foreground">{theme.name}</h2>
            {theme.isNew && (
              <Badge variant="secondary" className="text-xs font-normal">New</Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground">{theme.description}</p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            size="sm"
            onClick={onShare}
            className="flex items-center"
          >
            <Share2 className="h-4 w-4 mr-2" />
            <span>Share</span>
          </Button>
          
          <div className="flex items-center">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="rounded-r-none border-r-0">
                  <i className={`${selectedIDEOption.icon} ${selectedIDEOption.color} mr-2`}></i>
                  <span>{selectedIDEOption.name}</span>
                  <ChevronDown className="h-3 w-3 ml-2 opacity-70" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {ideOptions.map((option) => (
                  <DropdownMenuItem 
                    key={option.id} 
                    onClick={() => handleIDESelect(option.id as IDEType)}
                    className="cursor-pointer"
                  >
                    <i className={`${option.icon} ${option.color} mr-2`}></i>
                    <span>{option.name}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            
            <Button 
              size="sm" 
              className="rounded-l-none"
              onClick={() => onInstall(selectedIDE)}
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              <span>Install</span>
            </Button>
          </div>
        </div>
      </div>
      
      {/* VS Code Editor Mockup */}
      <div className="flex-1 p-4 overflow-hidden">
        <CodeEditor theme={theme} />
      </div>
    </div>
  );
};

export default ThemePreview;
