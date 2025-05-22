import React, { useState, useEffect } from 'react';
import '@carbon/styles/css/styles.css';
import './CarbonGradientInput.css';

interface GradientInputProps {
  id: string;
  labelText: string;
  placeholder?: string;
  helperText?: string;
  type?: 'text' | 'number' | 'color';
  value: string | number;
  onChange: (value: string | number) => void;
  aiGenerated?: boolean;
  confidenceLevel?: 'high' | 'medium' | 'low';
  disabled?: boolean;
  invalid?: boolean;
  invalidText?: string;
  min?: number;
  max?: number;
  step?: number;
}

export const CarbonGradientInput: React.FC<GradientInputProps> = ({
  id,
  labelText,
  placeholder,
  helperText,
  type = 'text',
  value,
  onChange,
  aiGenerated = false,
  confidenceLevel = 'high',
  disabled = false,
  invalid = false,
  invalidText,
  min,
  max,
  step,
}) => {
  const [internalValue, setInternalValue] = useState<string | number>(value);
  
  useEffect(() => {
    setInternalValue(value);
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement> | number) => {
    let newValue: string | number;
    
    if (typeof e === 'number') {
      newValue = e;
    } else {
      newValue = e.target.value;
    }
    
    setInternalValue(newValue);
    onChange(newValue);
  };

  // Determine class for AI gradient effect
  const aiGradientClass = aiGenerated 
    ? `carbon-ai-gradient carbon-ai-${confidenceLevel}` 
    : '';

  if (type === 'number') {
    return (
      <div className={`carbon-input-wrapper ${aiGradientClass}`}>
        <NumberInput
          id={id}
          labelText={labelText}
          helperText={helperText}
          value={internalValue as number}
          onChange={(event, { value }) => handleChange(value)}
          disabled={disabled}
          invalid={invalid}
          invalidText={invalidText}
          min={min}
          max={max}
          step={step}
        />
        {aiGenerated && (
          <div className="carbon-ai-indicator">
            <span className={`confidence-badge ${confidenceLevel}`}>
              AI • {confidenceLevel} confidence
            </span>
          </div>
        )}
      </div>
    );
  }

  if (type === 'color') {
    return (
      <div className={`carbon-input-wrapper ${aiGradientClass}`}>
        <div className="carbon-color-input">
          <TextInput
            id={id}
            labelText={labelText}
            placeholder={placeholder}
            helperText={helperText}
            value={internalValue as string}
            onChange={(e) => handleChange(e)}
            disabled={disabled}
            invalid={invalid}
            invalidText={invalidText}
          />
          <input 
            type="color" 
            value={internalValue as string} 
            onChange={(e) => handleChange(e)}
            className="color-picker"
          />
        </div>
        {aiGenerated && (
          <div className="carbon-ai-indicator">
            <span className={`confidence-badge ${confidenceLevel}`}>
              AI • {confidenceLevel} confidence
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`carbon-input-wrapper ${aiGradientClass}`}>
      <TextInput
        id={id}
        labelText={labelText}
        placeholder={placeholder}
        helperText={helperText}
        value={internalValue as string}
        onChange={(e) => handleChange(e)}
        disabled={disabled}
        invalid={invalid}
        invalidText={invalidText}
      />
      {aiGenerated && (
        <div className="carbon-ai-indicator">
          <span className={`confidence-badge ${confidenceLevel}`}>
            AI • {confidenceLevel} confidence
          </span>
        </div>
      )}
    </div>
  );
};