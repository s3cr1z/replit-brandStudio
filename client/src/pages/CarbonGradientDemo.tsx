import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'wouter';
import { type ThemeWithColors } from "@shared/schema";
import { CarbonGradientInput } from '@/components/CarbonInputs';

export default function CarbonGradientDemo() {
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
  
  const [themeValues, setThemeValues] = useState<{
    name: string;
    brand: string;
    description: string;
    background: string;
    foreground: string;
    primary: string;
    secondary: string;
    accent: string;
    keyword: string;
    string: string;
    comment: string;
    function: string;
  } | null>(null);
  
  const [activeSection, setActiveSection] = useState('ai'); // 'ai' or 'human'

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

  const handleInputChange = (field: string, value: string) => {
    if (themeValues) {
      setThemeValues({
        ...themeValues,
        [field]: value
      });
    }
  };

  const toggleSection = () => {
    setActiveSection(activeSection === 'ai' ? 'human' : 'ai');
  };

  if (isLoading || !selectedTheme || !themeValues) {
    return <div className="p-8 text-center">Loading theme editor...</div>;
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold mb-4">Carbon Design System Gradient Inputs</h1>
        <p className="text-gray-600 max-w-3xl mx-auto mb-6">
          This demo showcases IBM's Carbon Design System gradient inputs that visually distinguish 
          AI-generated values from human-entered data, creating a more transparent and trustworthy interface.
        </p>
        
        <div className="flex justify-center mb-6">
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <button 
              className={`px-6 py-2 ${activeSection === 'ai' ? 'bg-blue-500 text-white' : 'bg-gray-100'}`}
              onClick={() => setActiveSection('ai')}
            >
              AI-Generated Values
            </button>
            <button 
              className={`px-6 py-2 ${activeSection === 'human' ? 'bg-blue-500 text-white' : 'bg-gray-100'}`}
              onClick={() => setActiveSection('human')}
            >
              Human-Entered Values
            </button>
          </div>
        </div>
        
        <div className="flex justify-center space-x-6 mb-4">
          <div className="flex items-center">
            <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded mr-2"></div>
            <span className="text-sm">High confidence</span>
          </div>
          <div className="flex items-center">
            <div className="w-12 h-1 bg-gradient-to-r from-teal-500 to-blue-500 rounded mr-2"></div>
            <span className="text-sm">Medium confidence</span>
          </div>
          <div className="flex items-center">
            <div className="w-12 h-1 bg-gradient-to-r from-yellow-500 to-orange-500 rounded mr-2"></div>
            <span className="text-sm">Low confidence</span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Theme Information */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Theme Information</h2>
          
          <CarbonGradientInput
            id="theme-name"
            label="Theme Name"
            type="text"
            value={themeValues.name}
            onChange={(value) => handleInputChange('name', value)}
            aiGenerated={activeSection === 'ai'}
            confidenceLevel="high"
          />
          
          <CarbonGradientInput
            id="theme-brand"
            label="Brand"
            type="text"
            value={themeValues.brand}
            onChange={(value) => handleInputChange('brand', value)}
            aiGenerated={activeSection === 'ai'}
            confidenceLevel="high"
          />
          
          <CarbonGradientInput
            id="theme-description"
            label="Description"
            type="text"
            value={themeValues.description}
            onChange={(value) => handleInputChange('description', value)}
            aiGenerated={activeSection === 'ai'}
            confidenceLevel="medium"
          />
        </div>
        
        {/* Theme Colors */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Theme Colors</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <CarbonGradientInput
              id="background-color"
              label="Background Color"
              type="color"
              value={themeValues.background}
              onChange={(value) => handleInputChange('background', value)}
              aiGenerated={activeSection === 'ai'}
              confidenceLevel="high"
            />
            
            <CarbonGradientInput
              id="foreground-color"
              label="Foreground Color"
              type="color"
              value={themeValues.foreground}
              onChange={(value) => handleInputChange('foreground', value)}
              aiGenerated={activeSection === 'ai'}
              confidenceLevel="high"
            />
            
            <CarbonGradientInput
              id="primary-color"
              label="Primary Color"
              type="color"
              value={themeValues.primary}
              onChange={(value) => handleInputChange('primary', value)}
              aiGenerated={activeSection === 'ai'}
              confidenceLevel="high"
            />
            
            <CarbonGradientInput
              id="secondary-color"
              label="Secondary Color"
              type="color"
              value={themeValues.secondary}
              onChange={(value) => handleInputChange('secondary', value)}
              aiGenerated={activeSection === 'ai'}
              confidenceLevel="medium"
            />
          </div>
        </div>
        
        {/* Syntax Highlighting */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Syntax Highlighting</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <CarbonGradientInput
              id="keyword-color"
              label="Keyword Color"
              type="color"
              value={themeValues.keyword}
              onChange={(value) => handleInputChange('keyword', value)}
              aiGenerated={activeSection === 'ai'}
              confidenceLevel="high"
            />
            
            <CarbonGradientInput
              id="string-color"
              label="String Color"
              type="color"
              value={themeValues.string}
              onChange={(value) => handleInputChange('string', value)}
              aiGenerated={activeSection === 'ai'}
              confidenceLevel="medium"
            />
            
            <CarbonGradientInput
              id="comment-color"
              label="Comment Color"
              type="color"
              value={themeValues.comment}
              onChange={(value) => handleInputChange('comment', value)}
              aiGenerated={activeSection === 'ai'}
              confidenceLevel="medium"
            />
            
            <CarbonGradientInput
              id="function-color"
              label="Function Color"
              type="color"
              value={themeValues.function}
              onChange={(value) => handleInputChange('function', value)}
              aiGenerated={activeSection === 'ai'}
              confidenceLevel="low"
            />
          </div>
        </div>
        
        {/* Code Preview */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Live Preview</h2>
          
          <div 
            className="p-4 rounded-md font-mono text-sm"
            style={{ 
              backgroundColor: themeValues.background, 
              color: themeValues.foreground,
              minHeight: "300px"
            }}
          >
            <pre><code>
              <span style={{ color: themeValues.keyword }}>function</span> <span style={{ color: themeValues.function }}>createTheme</span>() {'{'}
              <br/>  <span style={{ color: themeValues.comment }}>// Generate a theme based on brand colors</span>
              <br/>  <span style={{ color: themeValues.keyword }}>const</span> colors = {'{'}
              <br/>    primary: <span style={{ color: themeValues.string }}>{themeValues.primary}</span>,
              <br/>    background: <span style={{ color: themeValues.string }}>{themeValues.background}</span>,
              <br/>    text: <span style={{ color: themeValues.string }}>{themeValues.foreground}</span>
              <br/>  {'}'};
              <br/>
              <br/>  <span style={{ color: themeValues.comment }}>// Calculate complementary colors automatically</span>
              <br/>  <span style={{ color: themeValues.keyword }}>const</span> theme = generateTheme(colors);
              <br/>  
              <br/>  <span style={{ color: themeValues.keyword }}>return</span> theme;
              <br/>{'}'}
            </code></pre>
          </div>
          
          <div className="mt-6">
            <button 
              className="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
              onClick={toggleSection}
            >
              {activeSection === 'ai' ? 'Switch to Human-Entered Mode' : 'Switch to AI-Generated Mode'}
            </button>
          </div>
        </div>
      </div>
      
      <footer className="mt-12 pt-6 text-center text-gray-500 text-sm">
        <p>Carbon Design System gradient inputs provide a visual distinction between AI-generated and human-entered data.</p>
        <p>This helps create a more transparent, trustworthy interface when working with AI-assisted tools.</p>
      </footer>
    </div>
  );
}