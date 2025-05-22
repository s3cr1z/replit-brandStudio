import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'wouter';
import { type ThemeWithColors } from "@shared/schema";
import { Grid, Column, Tabs, Tab, Button, Tile } from '@carbon/react';
import { CarbonGradientInput } from '@/components/CarbonGradientInput';
import '@carbon/styles/css/styles.css';

export default function CarbonThemeEditor() {
  const params = useParams();
  const themeId = params.id ? parseInt(params.id) : null;
  
  // Fetch themes from API
  const { data, isLoading } = useQuery<{ themes: ThemeWithColors[] }>({
    queryKey: ['/api/themes'],
  });

  // Find the selected theme or use the first one
  const selectedTheme = themeId && data?.themes 
    ? data.themes.find(t => t.id === themeId) || data.themes[0]
    : data?.themes?.[0];
  
  const [themeValues, setThemeValues] = useState<any>(null);
  const [activeTab, setActiveTab] = useState(0);

  // Initialize theme values when data is loaded
  React.useEffect(() => {
    if (selectedTheme && !themeValues) {
      setThemeValues({
        name: selectedTheme.name,
        brand: selectedTheme.brand,
        description: selectedTheme.description,
        background: selectedTheme.colors.background,
        foreground: selectedTheme.colors.foreground,
        primary: selectedTheme.colors.primary,
        secondary: selectedTheme.colors.secondary,
        accent: selectedTheme.colors.accent,
        keyword: selectedTheme.colors.editor.keyword,
        string: selectedTheme.colors.editor.string,
        comment: selectedTheme.colors.editor.comment,
        function: selectedTheme.colors.editor.function,
      });
    }
  }, [selectedTheme, themeValues]);

  const handleInputChange = (field: string, value: string | number) => {
    setThemeValues(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Toggle between AI-generated and human-edited view
  const handleTabChange = (index: number) => {
    setActiveTab(index);
  };

  if (isLoading || !selectedTheme || !themeValues) {
    return <div className="p-8 text-center">Loading theme editor...</div>;
  }

  return (
    <div className="carbon-theme-editor p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Theme Editor with AI-Assisted Design</h1>
        <p className="text-gray-600 max-w-3xl">
          This interface uses Carbon Design System's gradient inputs to distinguish between AI-generated values 
          and human inputs. Gradient borders indicate AI suggestions with confidence levels.
        </p>
      </header>

      <Tabs selectedIndex={activeTab} onChange={handleTabChange}>
        <Tab label="AI-Generated Values" />
        <Tab label="Human-Edited Values" />
      </Tabs>

      <div className="mt-6">
        <Grid>
          <Column lg={8} md={8} sm={4}>
            <Tile className="p-6 mb-6">
              <h2 className="text-xl font-semibold mb-4">Theme Information</h2>
              
              <CarbonGradientInput
                id="theme-name"
                labelText="Theme Name"
                value={themeValues.name}
                onChange={(value) => handleInputChange('name', value)}
                aiGenerated={activeTab === 0}
                confidenceLevel="high"
              />
              
              <CarbonGradientInput
                id="theme-brand"
                labelText="Brand"
                value={themeValues.brand}
                onChange={(value) => handleInputChange('brand', value)}
                aiGenerated={activeTab === 0}
                confidenceLevel="high"
              />
              
              <CarbonGradientInput
                id="theme-description"
                labelText="Description"
                value={themeValues.description}
                onChange={(value) => handleInputChange('description', value)}
                aiGenerated={activeTab === 0}
                confidenceLevel="medium"
              />
            </Tile>
            
            <Tile className="p-6">
              <h2 className="text-xl font-semibold mb-4">Theme Colors</h2>
              <div className="grid grid-cols-2 gap-x-6">
                <CarbonGradientInput
                  id="background-color"
                  labelText="Background Color"
                  type="color"
                  value={themeValues.background}
                  onChange={(value) => handleInputChange('background', value)}
                  aiGenerated={activeTab === 0}
                  confidenceLevel="high"
                />
                
                <CarbonGradientInput
                  id="foreground-color"
                  labelText="Foreground Color"
                  type="color"
                  value={themeValues.foreground}
                  onChange={(value) => handleInputChange('foreground', value)}
                  aiGenerated={activeTab === 0}
                  confidenceLevel="high"
                />
                
                <CarbonGradientInput
                  id="primary-color"
                  labelText="Primary Color"
                  type="color"
                  value={themeValues.primary}
                  onChange={(value) => handleInputChange('primary', value)}
                  aiGenerated={activeTab === 0}
                  confidenceLevel="high"
                />
                
                <CarbonGradientInput
                  id="secondary-color"
                  labelText="Secondary Color"
                  type="color"
                  value={themeValues.secondary}
                  onChange={(value) => handleInputChange('secondary', value)}
                  aiGenerated={activeTab === 0}
                  confidenceLevel="medium"
                />
                
                <CarbonGradientInput
                  id="accent-color"
                  labelText="Accent Color"
                  type="color"
                  value={themeValues.accent}
                  onChange={(value) => handleInputChange('accent', value)}
                  aiGenerated={activeTab === 0}
                  confidenceLevel="medium"
                />
              </div>
            </Tile>
          </Column>
          
          <Column lg={4} md={8} sm={4}>
            <Tile className="p-6 h-full">
              <h2 className="text-xl font-semibold mb-4">Syntax Highlighting</h2>
              
              <CarbonGradientInput
                id="keyword-color"
                labelText="Keyword Color"
                type="color"
                value={themeValues.keyword}
                onChange={(value) => handleInputChange('keyword', value)}
                aiGenerated={activeTab === 0}
                confidenceLevel="high"
              />
              
              <CarbonGradientInput
                id="string-color"
                labelText="String Color"
                type="color"
                value={themeValues.string}
                onChange={(value) => handleInputChange('string', value)}
                aiGenerated={activeTab === 0}
                confidenceLevel="high"
              />
              
              <CarbonGradientInput
                id="comment-color"
                labelText="Comment Color"
                type="color"
                value={themeValues.comment}
                onChange={(value) => handleInputChange('comment', value)}
                aiGenerated={activeTab === 0}
                confidenceLevel="medium"
              />
              
              <CarbonGradientInput
                id="function-color"
                labelText="Function Color"
                type="color"
                value={themeValues.function}
                onChange={(value) => handleInputChange('function', value)}
                aiGenerated={activeTab === 0}
                confidenceLevel="low"
              />
              
              <div className="mt-8">
                <h3 className="text-lg font-medium mb-3">Preview</h3>
                <div 
                  className="p-4 rounded-md font-mono text-sm"
                  style={{ backgroundColor: themeValues.background, color: themeValues.foreground }}
                >
                  <pre><code>
                    <span style={{ color: themeValues.keyword }}>function</span> <span style={{ color: themeValues.function }}>example</span>() {'{'}
                    <br/>  <span style={{ color: themeValues.comment }}>// This is a comment</span>
                    <br/>  <span style={{ color: themeValues.keyword }}>const</span> message = <span style={{ color: themeValues.string }}>"Hello, World!"</span>;
                    <br/>  <span style={{ color: themeValues.keyword }}>return</span> message;
                    <br/>{'}'}
                  </code></pre>
                </div>
              </div>
              
              <div className="mt-8">
                <Button kind="primary">
                  {activeTab === 0 ? 'Apply AI Suggestions' : 'Save Theme'}
                </Button>
              </div>
            </Tile>
          </Column>
        </Grid>
      </div>
      
      <footer className="mt-8 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Gradient borders indicate AI-generated input suggestions with different confidence levels.
          </p>
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <div className="w-8 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded mr-2"></div>
              <span className="text-xs">High confidence</span>
            </div>
            <div className="flex items-center">
              <div className="w-8 h-1 bg-gradient-to-r from-teal-500 to-blue-500 rounded mr-2"></div>
              <span className="text-xs">Medium confidence</span>
            </div>
            <div className="flex items-center">
              <div className="w-8 h-1 bg-gradient-to-r from-yellow-500 to-orange-500 rounded mr-2"></div>
              <span className="text-xs">Low confidence</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}