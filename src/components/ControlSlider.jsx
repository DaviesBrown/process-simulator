import React from 'react';
import './ControlSlider.css';

const ControlSlider = ({ gauge, onValueChange, disabled }) => {
  const { name, value, min, max } = gauge;
  
  const handleSliderChange = (e) => {
    onValueChange(parseFloat(e.target.value));
  };
  
  const handleIncrement = () => {
    const newValue = Math.min(max, value + 1);
    onValueChange(newValue);
  };
  
  const handleDecrement = () => {
    const newValue = Math.max(min, value - 1);
    onValueChange(newValue);
  };
  
  return (
    <div className="control-slider">
      <button 
        className="control-btn" 
        onClick={handleIncrement}
        disabled={disabled || value >= max}
        aria-label={`Increase ${name}`}
      >
        +
      </button>
      
      <div className="slider-container">
        <input
          type="range"
          min={min}
          max={max}
          step="0.1"
          value={value}
          onChange={handleSliderChange}
          disabled={disabled}
          className="vertical-slider"
          orient="vertical"
          aria-label={`${name} control slider`}
        />
      </div>
      
      <button 
        className="control-btn" 
        onClick={handleDecrement}
        disabled={disabled || value <= min}
        aria-label={`Decrease ${name}`}
      >
        -
      </button>
    </div>
  );
};

export default ControlSlider;
