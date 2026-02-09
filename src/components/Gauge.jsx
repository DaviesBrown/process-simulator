import React from 'react';
import './Gauge.css';

const Gauge = ({ gauge, isOutOfRange }) => {
  const { name, value, min, max, unit, safeLow, safeHigh, warningLow, warningHigh } = gauge;
  
  // Calculate percentage for the gauge fill
  const percentage = ((value - min) / (max - min)) * 100;
  
  // Calculate safe zone boundaries as percentages
  const safeLowPercent = ((safeLow - min) / (max - min)) * 100;
  const safeHighPercent = ((safeHigh - min) / (max - min)) * 100;
  const warningLowPercent = ((warningLow - min) / (max - min)) * 100;
  const warningHighPercent = ((warningHigh - min) / (max - min)) * 100;
  
  // Determine gauge color based on value
  const getGaugeColor = () => {
    if (value < warningLow || value > warningHigh) {
      return '#ff0000'; // Danger - Extra Red
    } else if (value < safeLow || value > safeHigh) {
      return '#ff6600'; // Warning - Orange
    }
    return '#00ff00'; // Safe - Green
  };
  
  return (
    <div className={`gauge-container ${isOutOfRange ? 'alarm' : ''}`}>
      <div className="gauge-header">
        <h3 className="gauge-name">{name}</h3>
        <div className="gauge-value">
          {value.toFixed(1)} <span className="gauge-unit">{unit}</span>
        </div>
      </div>
      
      <div className="gauge-body">
        <div className="gauge-bar-container">
          {/* Scale markers */}
          <div className="gauge-scale">
            <span className="scale-mark">{max}</span>
            <span className="scale-mark">{Math.round((max + min) / 2)}</span>
            <span className="scale-mark">{min}</span>
          </div>
          
          {/* Gauge bar */}
          <div className="gauge-bar">
            {/* Danger zones */}
            <div 
              className="danger-zone danger-zone-high"
              style={{
                bottom: `${warningHighPercent}%`,
                height: `${100 - warningHighPercent}%`
              }}
            />
            <div 
              className="danger-zone danger-zone-low"
              style={{
                bottom: 0,
                height: `${warningLowPercent}%`
              }}
            />
            
            {/* Safe zone indicator */}
            <div 
              className="safe-zone"
              style={{
                bottom: `${safeLowPercent}%`,
                height: `${safeHighPercent - safeLowPercent}%`
              }}
            />
            
            {/* Current value fill */}
            <div 
              className="gauge-fill"
              style={{
                height: `${Math.max(0, Math.min(100, percentage))}%`,
                backgroundColor: getGaugeColor()
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gauge;
