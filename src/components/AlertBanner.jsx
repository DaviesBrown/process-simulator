import React from 'react';
import './AlertBanner.css';

const AlertBanner = ({ outOfRangeGauges }) => {
  if (outOfRangeGauges.length === 0) {
    return null;
  }
  
  return (
    <div className="alert-banner">
      <div className="alert-icon">⚠️</div>
      <div className="alert-message">
        <strong>WARNING:</strong> {outOfRangeGauges.join(', ')} out of safe range!
      </div>
      <div className="alert-icon">⚠️</div>
    </div>
  );
};

export default AlertBanner;
