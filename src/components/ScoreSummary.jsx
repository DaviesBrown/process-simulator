import React from 'react';
import './ScoreSummary.css';

const ScoreSummary = ({ safeTime, totalTime, onRestart }) => {
  const safePercentage = totalTime > 0 ? ((safeTime / totalTime) * 100).toFixed(1) : 0;
  
  const getPerformanceRating = () => {
    if (safePercentage >= 80) {
      return { rating: 'EXCELLENT', class: 'excellent', emoji: '🏆' };
    } else if (safePercentage >= 60) {
      return { rating: 'GOOD', class: 'good', emoji: '👍' };
    } else {
      return { rating: 'NEEDS IMPROVEMENT', class: 'poor', emoji: '⚠️' };
    }
  };
  
  const performance = getPerformanceRating();
  
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };
  
  return (
    <div className="score-summary-overlay">
      <div className="score-summary-modal">
        <div className="summary-header">
          <h2>SESSION COMPLETE</h2>
          <div className="summary-divider"></div>
        </div>
        
        <div className="summary-content">
          <div className="summary-stat">
            <div className="stat-label">Total Time</div>
            <div className="stat-value">{formatTime(totalTime)}</div>
          </div>
          
          <div className="summary-stat">
            <div className="stat-label">Safe Time</div>
            <div className="stat-value safe-time">{formatTime(safeTime)}</div>
          </div>
          
          <div className="summary-stat">
            <div className="stat-label">Safe Percentage</div>
            <div className="stat-value percentage">{safePercentage}%</div>
          </div>
          
          <div className={`performance-rating ${performance.class}`}>
            <div className="rating-emoji">{performance.emoji}</div>
            <div className="rating-text">{performance.rating}</div>
          </div>
        </div>
        
        <button className="restart-button" onClick={onRestart}>
          START NEW SESSION
        </button>
      </div>
    </div>
  );
};

export default ScoreSummary;
