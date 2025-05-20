import { ThemeWithColors } from "@shared/schema";

// Function to generate a shareable theme URL
export function generateThemeUrl(themeId: number): string {
  // Get the base URL from the current location
  const baseUrl = window.location.origin;
  return `${baseUrl}/theme/${themeId}`;
}

// Function to generate a VS Code theme JSON configuration
export function generateVSCodeThemeConfig(theme: ThemeWithColors): any {
  return {
    name: theme.name,
    type: theme.isDark ? "dark" : "light",
    colors: {
      "editor.background": theme.colors.background,
      "editor.foreground": theme.colors.foreground,
      "activityBar.background": theme.colors.activityBar,
      "sideBar.background": theme.colors.sideBar,
      "editor.selectionBackground": theme.colors.selection,
      // Add more VS Code specific color mappings here
    },
    tokenColors: [
      {
        name: "Keywords",
        scope: ["keyword", "storage.type", "storage.modifier"],
        settings: {
          foreground: theme.colors.editor.keyword
        }
      },
      {
        name: "Strings",
        scope: ["string", "string.template", "string.quoted"],
        settings: {
          foreground: theme.colors.editor.string
        }
      },
      {
        name: "Comments",
        scope: ["comment", "punctuation.definition.comment"],
        settings: {
          foreground: theme.colors.editor.comment
        }
      },
      {
        name: "Functions",
        scope: ["entity.name.function", "support.function"],
        settings: {
          foreground: theme.colors.editor.function
        }
      },
      {
        name: "Variables",
        scope: ["variable", "support.variable"],
        settings: {
          foreground: theme.colors.editor.variable
        }
      },
      {
        name: "Numbers",
        scope: ["constant.numeric"],
        settings: {
          foreground: theme.colors.editor.number
        }
      },
      {
        name: "Operators",
        scope: ["keyword.operator"],
        settings: {
          foreground: theme.colors.editor.operator
        }
      },
      {
        name: "Types",
        scope: ["entity.name.type", "support.type"],
        settings: {
          foreground: theme.colors.editor.type
        }
      }
    ]
  };
}
