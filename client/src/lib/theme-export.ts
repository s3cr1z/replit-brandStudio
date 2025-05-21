import { IDEType } from "@shared/schema";
import { generateVSCodeThemeConfig } from "./themes";

// Generate a shareable URL for a theme
export function generateShareUrl(themeId: number): string {
  return `${window.location.origin}/theme/${themeId}`;
}

// Generate IDE-specific URLs for direct installation
export function generateInstallUrl(themeId: number, ide: IDEType): string {
  switch (ide) {
    case 'vscode':
      // VS Code extension URL format (would be a real extension ID/name in production)
      return `vscode:extension/install-theme?id=${themeId}`;
    case 'cursor':
      // Cursor extension URL format
      return `cursor://theme/install?id=${themeId}`;
    case 'windsurf':
      // Windsurf URL format
      return `windsurf://theme/install?id=${themeId}`;
    default:
      throw new Error(`Unsupported IDE: ${ide}`);
  }
}

// Generate theme JSON file for download
export function generateThemeJson(theme: any, ide: IDEType): string {
  switch (ide) {
    case 'vscode':
      return JSON.stringify(generateVSCodeThemeConfig(theme), null, 2);
    case 'cursor':
      // Modify the VS Code theme for Cursor compatibility
      const cursorTheme = generateVSCodeThemeConfig(theme);
      cursorTheme.ide = "cursor";
      return JSON.stringify(cursorTheme, null, 2);
    case 'windsurf':
      // Modify the VS Code theme for Windsurf compatibility
      const windsurfTheme = generateVSCodeThemeConfig(theme);
      windsurfTheme.ide = "windsurf";
      return JSON.stringify(windsurfTheme, null, 2);
    default:
      throw new Error(`Unsupported IDE: ${ide}`);
  }
}

// Helper to download theme as a file
export function downloadThemeFile(theme: any, ide: IDEType): void {
  const themeJson = generateThemeJson(theme, ide);
  const fileName = `${theme.name.toLowerCase().replace(/\s+/g, '-')}-${ide}.json`;
  
  // Create blob and download link
  const blob = new Blob([themeJson], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  
  // Clean up
  setTimeout(() => {
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, 100);
}
