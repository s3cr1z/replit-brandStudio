import { useEffect, useRef } from "react";
import { type ThemeWithColors } from "@shared/schema";
import { javascriptExample } from "@/lib/code-examples";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { AnimatedColorTransition, AnimatedTextColorTransition } from "./AnimatedThemeTransition";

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
    <motion.div 
      ref={editorRef}
      className="h-full rounded-xl shadow-lg overflow-hidden flex flex-col border border-border"
      initial={false}
      animate={{
        backgroundColor: theme.colors.background,
        transition: { duration: 0.6, ease: "easeInOut" }
      }}
      style={{ backgroundColor: theme.colors.background }}
    >
      {/* VS Code Title Bar */}
      <motion.div 
        className="px-3 py-2 flex items-center justify-between border-b"
        initial={false}
        animate={{
          backgroundColor: theme.colors.background,
          borderColor: 'rgba(255, 255, 255, 0.1)',
          transition: { duration: 0.6 }
        }}
        style={{ 
          backgroundColor: theme.colors.background,
          borderColor: 'rgba(255, 255, 255, 0.1)'
        }}
      >
        <div className="flex items-center">
          <motion.div 
            className="flex space-x-2 mr-4"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <motion.div 
              className="w-3 h-3 rounded-full bg-red-500"
              whileHover={{ scale: 1.2 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            />
            <motion.div 
              className="w-3 h-3 rounded-full bg-yellow-500"
              whileHover={{ scale: 1.2 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            />
            <motion.div 
              className="w-3 h-3 rounded-full bg-green-500"
              whileHover={{ scale: 1.2 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            />
          </motion.div>
          <AnimatedTextColorTransition color={theme.colors.foreground} className="text-xs">
            main.js - Theme Studio Preview
          </AnimatedTextColorTransition>
        </div>
        
        <div className="flex items-center space-x-1">
          <motion.span 
            className="text-xs px-1.5 py-0.5 rounded" 
            initial={false}
            animate={{
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              color: theme.colors.foreground,
              transition: { duration: 0.4 }
            }}
            style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', color: theme.colors.foreground }}
          >
            JavaScript
          </motion.span>
        </div>
      </motion.div>
      
      {/* VS Code Interface */}
      <div className="flex-1 flex">
        {/* Activity Bar */}
        <AnimatedColorTransition
          color={theme.colors.activityBar}
          className="w-10 flex flex-col items-center py-3 space-y-5"
        >
          <motion.div 
            className="h-5 w-1 rounded-r" 
            initial={false}
            animate={{
              backgroundColor: theme.colors.primary,
              transition: { duration: 0.5 }
            }}
            style={{ backgroundColor: theme.colors.primary }}
          />
          <AnimatedTextColorTransition color={theme.colors.foreground}>
            <i className="ri-file-list-line" />
          </AnimatedTextColorTransition>
          <AnimatedTextColorTransition color={theme.colors.foreground} className="opacity-60">
            <i className="ri-search-line" />
          </AnimatedTextColorTransition>
          <AnimatedTextColorTransition color={theme.colors.foreground} className="opacity-60">
            <i className="ri-git-branch-line" />
          </AnimatedTextColorTransition>
          <AnimatedTextColorTransition color={theme.colors.foreground} className="opacity-60">
            <i className="ri-bug-line" />
          </AnimatedTextColorTransition>
          <AnimatedTextColorTransition color={theme.colors.foreground} className="opacity-60">
            <i className="ri-extension-line" />
          </AnimatedTextColorTransition>
        </AnimatedColorTransition>
        
        {/* Side Bar */}
        <motion.div 
          className="w-52 border-r overflow-y-auto"
          initial={false}
          animate={{
            backgroundColor: theme.colors.sideBar,
            borderColor: 'rgba(255, 255, 255, 0.1)',
            color: theme.colors.foreground,
            transition: { duration: 0.5 }
          }}
          style={{ 
            backgroundColor: theme.colors.sideBar,
            borderColor: 'rgba(255, 255, 255, 0.1)',
            color: theme.colors.foreground
          }}
        >
          <div className="p-3">
            <div 
              className="text-xs uppercase font-medium mb-3 flex items-center justify-between"
            >
              <AnimatedTextColorTransition color={theme.colors.foreground} className="opacity-70">
                EXPLORER
              </AnimatedTextColorTransition>
              <AnimatedTextColorTransition color={theme.colors.foreground} className="opacity-60">
                <i className="ri-more-fill" />
              </AnimatedTextColorTransition>
            </div>
            <div className="space-y-1">
              <motion.div 
                className="flex items-center rounded-md px-2 py-1"
                initial={false}
                animate={{
                  backgroundColor: 'rgba(255, 255, 255, 0.06)',
                  transition: { duration: 0.4 }
                }}
                style={{ backgroundColor: 'rgba(255, 255, 255, 0.06)' }}
                whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
              >
                <AnimatedTextColorTransition color={theme.colors.foreground} className="opacity-70">
                  <i className="ri-folder-line mr-2" />
                </AnimatedTextColorTransition>
                <span className="text-xs font-medium">Project</span>
              </motion.div>
              
              <motion.div 
                className="ml-3 mt-1 space-y-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.2, staggerChildren: 0.05 }}
              >
                <div className="flex items-center text-xs py-1">
                  <AnimatedTextColorTransition color={theme.colors.foreground} className="opacity-70">
                    <i className="ri-folder-line mr-2" />
                  </AnimatedTextColorTransition>
                  <span className="opacity-90">src</span>
                </div>
                <div className="ml-4 space-y-0.5">
                  <div className="flex items-center text-xs py-0.5">
                    <i className="ri-javascript-line mr-2 text-yellow-500"></i>
                    <AnimatedTextColorTransition color={theme.colors.primary}>
                      main.js
                    </AnimatedTextColorTransition>
                  </div>
                  <div className="flex items-center text-xs py-0.5">
                    <i className="ri-html5-line mr-2 text-orange-500"></i>
                    <span className="opacity-90">index.html</span>
                  </div>
                  <div className="flex items-center text-xs py-0.5">
                    <i className="ri-css3-line mr-2 text-blue-500"></i>
                    <span className="opacity-90">style.css</span>
                  </div>
                </div>
                <div className="flex items-center text-xs py-0.5">
                  <AnimatedTextColorTransition color={theme.colors.foreground} className="opacity-70">
                    <i className="ri-file-list-line mr-2" />
                  </AnimatedTextColorTransition>
                  <span className="opacity-90">package.json</span>
                </div>
                <div className="flex items-center text-xs py-0.5">
                  <AnimatedTextColorTransition color={theme.colors.foreground} className="opacity-70">
                    <i className="ri-markdown-line mr-2" />
                  </AnimatedTextColorTransition>
                  <span className="opacity-90">README.md</span>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
        
        {/* Editor */}
        <motion.div 
          className="flex-1 overflow-y-auto code-editor p-4 font-mono text-sm"
          initial={false}
          animate={{
            backgroundColor: theme.colors.background,
            color: theme.colors.foreground,
            transition: { duration: 0.5 }
          }}
          style={{ 
            backgroundColor: theme.colors.background,
            color: theme.colors.foreground
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex space-x-2">
              <motion.div 
                className="px-2 py-0.5 text-xs rounded-md opacity-70" 
                initial={false}
                animate={{
                  backgroundColor: 'rgba(255, 255, 255, 0.06)',
                  transition: { duration: 0.4 }
                }}
                style={{ backgroundColor: 'rgba(255, 255, 255, 0.06)' }}
              >
                main.js
              </motion.div>
            </div>
          </div>
          <motion.pre 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            dangerouslySetInnerHTML={{ __html: javascriptExample }} 
          />
        </motion.div>
      </div>
      
      {/* Status Bar */}
      <motion.div 
        className="px-3 py-1.5 text-xs flex justify-between items-center"
        initial={false}
        animate={{
          backgroundColor: theme.colors.primary,
          transition: { duration: 0.4 }
        }}
        style={{ 
          backgroundColor: theme.colors.primary,
          color: "white"
        }}
      >
        <div className="flex items-center space-x-3">
          <span className="flex items-center"><i className="ri-git-branch-line mr-1"></i> main</span>
          <span className="flex items-center"><i className="ri-error-warning-line mr-1"></i> 0 <i className="ri-information-line ml-2 mr-1"></i> 0</span>
        </div>
        <div className="flex items-center space-x-3">
          <span>Ln 42, Col 18</span>
          <span>Spaces: 2</span>
          <span>UTF-8</span>
          <span className="flex items-center"><i className="ri-javascript-line mr-1"></i> JavaScript</span>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CodeEditor;
