import React from 'react';
import './Timer.css';

const Timer = ({ timeRemaining, isRunning }) => {
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;
  
  const formatTime = (value) => {
    return value.toString().padStart(2, '0');
  };
  
  return (
    <div className={`timer ${isRunning ? 'running' : 'stopped'}`}>
      <div className="timer-label">TIME REMAINING</div>
      <div className="timer-display">
        <span className="timer-digit">{formatTime(minutes)}</span>
        <span className="timer-separator">:</span>
        <span className="timer-digit">{formatTime(seconds)}</span>
      </div>
    </div>
  );
};

export default Timer;
