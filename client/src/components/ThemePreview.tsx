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
import { Download, Share2, ChevronDown } from "lucide-react";

interface ThemePreviewProps {
  theme: ThemeWithColors;
  onShare: () => void;
  onExport: (ide: IDEType) => void;
}

const ThemePreview = ({ theme, onShare, onExport }: ThemePreviewProps) => {
  const [showExportDropdown, setShowExportDropdown] = useState(false);

  return (
    <div className="w-3/4 flex flex-col bg-gray-100 dark:bg-gray-900">
      {/* Theme actions toolbar */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{theme.name}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">{theme.description}</p>
        </div>
        
        <div className="flex space-x-3">
          <Button 
            variant="outline" 
            size="sm"
            onClick={onShare}
            className="flex items-center"
          >
            <Share2 className="h-4 w-4 mr-2" />
            <span>Share</span>
          </Button>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="flex items-center">
                <Download className="h-4 w-4 mr-2" />
                <span>Export Theme</span>
                <ChevronDown className="h-4 w-4 ml-2" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onExport('vscode')}>
                <i className="ri-visual-studio-line mr-2 text-blue-500"></i>
                <span>VS Code</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onExport('cursor')}>
                <i className="ri-cursor-line mr-2 text-purple-500"></i>
                <span>Cursor</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onExport('windsurf')}>
                <i className="ri-windy-line mr-2 text-teal-500"></i>
                <span>Windsurf</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onExport('vscode')}>
                <i className="ri-file-download-line mr-2 text-gray-500"></i>
                <span>Download JSON</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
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
