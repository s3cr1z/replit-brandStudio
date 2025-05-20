import { useEffect, useRef } from "react";
import { type ThemeWithColors } from "@shared/schema";
import { javascriptExample } from "@/lib/code-examples";

interface CodeEditorProps {
  theme: ThemeWithColors;
}

const CodeEditor = ({ theme }: CodeEditorProps) => {
  const editorRef = useRef<HTMLDivElement>(null);

  // Apply theme colors to the editor
  useEffect(() => {
    if (editorRef.current) {
      // Apply editor theme colors
      const editor = editorRef.current;
      const codeElements = editor.querySelectorAll(".code-editor");
      
      codeElements.forEach(el => {
        (el as HTMLElement).style.backgroundColor = theme.colors.background;
        (el as HTMLElement).style.color = theme.colors.foreground;
      });

      // Apply syntax highlighting colors
      const keywordElements = editor.querySelectorAll(".text-editor-keyword");
      const stringElements = editor.querySelectorAll(".text-editor-string");
      const commentElements = editor.querySelectorAll(".text-editor-comment");
      const functionElements = editor.querySelectorAll(".text-editor-function");
      const variableElements = editor.querySelectorAll(".text-editor-variable");
      const numberElements = editor.querySelectorAll(".text-editor-number");
      const operatorElements = editor.querySelectorAll(".text-editor-operator");
      const typeElements = editor.querySelectorAll(".text-editor-type");

      keywordElements.forEach(el => {
        (el as HTMLElement).style.color = theme.colors.editor.keyword;
      });
      
      stringElements.forEach(el => {
        (el as HTMLElement).style.color = theme.colors.editor.string;
      });
      
      commentElements.forEach(el => {
        (el as HTMLElement).style.color = theme.colors.editor.comment;
      });
      
      functionElements.forEach(el => {
        (el as HTMLElement).style.color = theme.colors.editor.function;
      });
      
      variableElements.forEach(el => {
        (el as HTMLElement).style.color = theme.colors.editor.variable;
      });
      
      numberElements.forEach(el => {
        (el as HTMLElement).style.color = theme.colors.editor.number;
      });
      
      operatorElements.forEach(el => {
        (el as HTMLElement).style.color = theme.colors.editor.operator;
      });
      
      typeElements.forEach(el => {
        (el as HTMLElement).style.color = theme.colors.editor.type;
      });
    }
  }, [theme]);

  return (
    <div 
      ref={editorRef}
      className="h-full bg-white dark:bg-gray-900 rounded-lg shadow-lg overflow-hidden flex flex-col border border-gray-200 dark:border-gray-800"
      style={{ backgroundColor: theme.colors.background }}
    >
      {/* VS Code Title Bar */}
      <div 
        className="px-3 py-2 flex items-center justify-between border-b"
        style={{ 
          backgroundColor: theme.colors.background,
          borderColor: theme.colors.primary
        }}
      >
        <div className="flex items-center">
          <div className="flex space-x-2 mr-4">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <span 
            className="text-xs"
            style={{ color: theme.colors.foreground }}
          >
            main.js - VS Code Theme Explorer
          </span>
        </div>
      </div>
      
      {/* VS Code Interface */}
      <div className="flex-1 flex">
        {/* Activity Bar */}
        <div 
          className="w-12 flex flex-col items-center py-3 space-y-5"
          style={{ backgroundColor: theme.colors.activityBar }}
        >
          <i className="ri-file-list-line text-gray-400 hover:text-white"></i>
          <i className="ri-search-line text-gray-400 hover:text-white"></i>
          <i className="ri-git-branch-line text-gray-400 hover:text-white"></i>
          <i className="ri-bug-line text-gray-400 hover:text-white"></i>
          <i className="ri-extension-line text-gray-400 hover:text-white"></i>
        </div>
        
        {/* Side Bar */}
        <div 
          className="w-64 border-r overflow-y-auto"
          style={{ 
            backgroundColor: theme.colors.sideBar,
            borderColor: theme.colors.primary,
            color: theme.colors.foreground
          }}
        >
          <div className="p-3">
            <div 
              className="text-xs uppercase font-semibold mb-2"
              style={{ color: theme.colors.foreground }}
            >
              Explorer
            </div>
            <div className="ml-2">
              <div className="flex items-center text-sm py-1">
                <i className="ri-folder-line mr-2 text-gray-500"></i>
                <span>src</span>
              </div>
              <div className="ml-4">
                <div className="flex items-center text-sm py-1">
                  <i className="ri-javascript-line mr-2 text-yellow-500"></i>
                  <span style={{ color: theme.colors.primary }}>main.js</span>
                </div>
                <div className="flex items-center text-sm py-1">
                  <i className="ri-html5-line mr-2 text-orange-500"></i>
                  <span>index.html</span>
                </div>
                <div className="flex items-center text-sm py-1">
                  <i className="ri-css3-line mr-2 text-blue-500"></i>
                  <span>style.css</span>
                </div>
              </div>
              <div className="flex items-center text-sm py-1">
                <i className="ri-file-list-line mr-2 text-gray-500"></i>
                <span>package.json</span>
              </div>
              <div className="flex items-center text-sm py-1">
                <i className="ri-markdown-line mr-2 text-gray-500"></i>
                <span>README.md</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Editor */}
        <div 
          className="flex-1 overflow-y-auto code-editor p-4 font-mono text-sm"
          style={{ 
            backgroundColor: theme.colors.background,
            color: theme.colors.foreground
          }}
        >
          <pre dangerouslySetInnerHTML={{ __html: javascriptExample }} />
        </div>
      </div>
      
      {/* Status Bar */}
      <div 
        className="px-3 py-1 text-xs flex justify-between items-center"
        style={{ 
          backgroundColor: theme.colors.primary,
          color: "white"
        }}
      >
        <div className="flex items-center space-x-3">
          <span>main branch</span>
          <span><i className="ri-error-warning-line mr-1"></i> 0 <i className="ri-information-line ml-2 mr-1"></i> 0</span>
        </div>
        <div className="flex items-center space-x-3">
          <span>Ln 42, Col 18</span>
          <span>Spaces: 2</span>
          <span>UTF-8</span>
          <span>JavaScript</span>
        </div>
      </div>
    </div>
  );
};

export default CodeEditor;
