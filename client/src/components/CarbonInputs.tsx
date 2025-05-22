import React from 'react';
import './CarbonGradientInput.css';

// AI Confidence types for visual indicators
type ConfidenceLevel = 'high' | 'medium' | 'low';

// Props for all gradient input types
interface BaseGradientInputProps {
  id: string;
  label: string;
  aiGenerated?: boolean;
  confidenceLevel?: ConfidenceLevel;
  helperText?: string;
}

// Text input specific props
interface TextGradientInputProps extends BaseGradientInputProps {
  type: 'text';
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

// Color input specific props
interface ColorGradientInputProps extends BaseGradientInputProps {
  type: 'color';
  value: string;
  onChange: (value: string) => void;
}

// Combined props type
type GradientInputProps = TextGradientInputProps | ColorGradientInputProps;

export function CarbonGradientInput(props: GradientInputProps) {
  const { 
    id, 
    label, 
    aiGenerated = false, 
    confidenceLevel = 'high', 
    helperText 
  } = props;
  
  // Determine gradient class based on AI generation and confidence
  const gradientClass = aiGenerated 
    ? `carbon-ai-gradient carbon-ai-${confidenceLevel}` 
    : '';
  
  // Handle changes based on input type
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (props.type === 'text') {
      props.onChange(e.target.value);
    } else if (props.type === 'color') {
      props.onChange(e.target.value);
    }
  };
  
  return (
    <div className={`carbon-input-wrapper ${gradientClass}`}>
      <div className="carbon-input">
        <label htmlFor={id} className="carbon-label">{label}</label>
        
        {props.type === 'text' && (
          <input
            type="text"
            id={id}
            value={props.value}
            onChange={handleChange}
            placeholder={props.placeholder}
            className="carbon-text-input"
          />
        )}
        
        {props.type === 'color' && (
          <div className="carbon-color-input">
            <input
              type="text"
              id={id}
              value={props.value}
              onChange={handleChange}
              className="carbon-text-input"
            />
            <input 
              type="color" 
              id={`${id}-picker`}
              value={props.value} 
              onChange={handleChange}
              className="carbon-color-picker"
            />
          </div>
        )}
        
        {helperText && (
          <div className="carbon-helper-text">{helperText}</div>
        )}
        
        {aiGenerated && (
          <div className="carbon-ai-indicator">
            <span className={`confidence-badge ${confidenceLevel}`}>
              AI • {confidenceLevel} confidence
            </span>
          </div>
        )}
      </div>
    </div>
  );
}