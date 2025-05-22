import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { type ThemeWithColors } from '@shared/schema';

interface AnimatedThemeTransitionProps {
  theme: ThemeWithColors;
  children: React.ReactNode;
}

export const AnimatedThemeTransition: React.FC<AnimatedThemeTransitionProps> = ({ 
  theme, 
  children 
}) => {
  const [themeKey, setThemeKey] = useState<number>(theme.id);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);

  // Track theme changes to trigger animations
  useEffect(() => {
    if (theme.id !== themeKey) {
      setIsTransitioning(true);
      const timer = setTimeout(() => {
        setThemeKey(theme.id);
        setIsTransitioning(false);
      }, 300); // Duration of exit animation
      
      return () => clearTimeout(timer);
    }
  }, [theme.id, themeKey]);

  return (
    <div className="theme-transition-container relative overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={themeKey}
          initial={{ 
            opacity: 0,
            filter: 'blur(10px)',
            scale: 1.05
          }}
          animate={{ 
            opacity: 1,
            filter: 'blur(0px)',
            scale: 1,
            transition: {
              duration: 0.4,
              ease: [0.22, 1, 0.36, 1]
            }
          }}
          exit={{ 
            opacity: 0,
            filter: 'blur(10px)',
            scale: 0.95,
            transition: {
              duration: 0.3,
              ease: [0.22, 1, 0.36, 1]
            }
          }}
          className="w-full"
        >
          {children}
        </motion.div>
      </AnimatePresence>
      
      {/* Color Transition Overlay */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: 0.15,
              transition: { duration: 0.2 }
            }}
            exit={{ 
              opacity: 0,
              transition: { duration: 0.3 }
            }}
            className="absolute inset-0 z-10 pointer-events-none"
            style={{ 
              background: `radial-gradient(circle at center, ${theme.colors.primary} 0%, ${theme.colors.background} 70%)`,
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

// Component for transitioning between individual color properties
export const AnimatedColorTransition: React.FC<{
  color: string;
  className?: string;
  style?: React.CSSProperties;
}> = ({ color, className = '', style = {} }) => {
  return (
    <motion.div
      initial={false}
      animate={{ 
        backgroundColor: color,
        transition: { duration: 0.5, ease: "easeInOut" }
      }}
      className={className}
      style={{
        ...style,
        backgroundColor: color
      }}
    />
  );
};

// Component for transitioning text colors
export const AnimatedTextColorTransition: React.FC<{
  color: string;
  children: React.ReactNode;
  className?: string;
}> = ({ color, children, className = '' }) => {
  return (
    <motion.span
      initial={false}
      animate={{ 
        color: color,
        transition: { duration: 0.5, ease: "easeInOut" }
      }}
      className={className}
      style={{ color }}
    >
      {children}
    </motion.span>
  );
};