import React, { useState, useEffect, useCallback } from 'react';
import './App.css';
import Gauge from './components/Gauge';
import ControlSlider from './components/ControlSlider';
import Timer from './components/Timer';
import AlertBanner from './components/AlertBanner';
import ScoreSummary from './components/ScoreSummary';
import { defaultGauges } from './utils/gaugeConfig';

function App() {
  const SIMULATION_DURATION = 180; // 3 minutes in seconds
  const TICK_INTERVAL = 1000; // 1 second
  
  const [gauges, setGauges] = useState(defaultGauges);
  const [timeRemaining, setTimeRemaining] = useState(SIMULATION_DURATION);
  const [isRunning, setIsRunning] = useState(false);
  const [safeTime, setSafeTime] = useState(0);
  const [showSummary, setShowSummary] = useState(false);
  const [totalTime, setTotalTime] = useState(0);
  
  // Check if a gauge is out of safe range
  const isGaugeOutOfRange = useCallback((gauge) => {
    return gauge.value < gauge.safeLow || gauge.value > gauge.safeHigh;
  }, []);
  
  // Get list of gauges that are out of range
  const getOutOfRangeGauges = useCallback(() => {
    return gauges
      .filter(isGaugeOutOfRange)
      .map(g => g.name);
  }, [gauges, isGaugeOutOfRange]);
  
  // Apply drift to gauge values
  const applyDrift = useCallback(() => {
    setGauges(prevGauges => 
      prevGauges.map(gauge => {
        // Random drift with some unpredictability
        const randomFactor = (Math.random() - 0.5) * 2; // -1 to 1
        const drift = gauge.driftRate * randomFactor;
        
        // Calculate new value and clamp to min/max
        let newValue = gauge.value + drift;
        newValue = Math.max(gauge.min, Math.min(gauge.max, newValue));
        
        return {
          ...gauge,
          value: newValue
        };
      })
    );
  }, []);
  
  // Update gauge value from user control
  const updateGaugeValue = (index, newValue) => {
    setGauges(prevGauges => 
      prevGauges.map((gauge, i) => 
        i === index ? { ...gauge, value: newValue } : gauge
      )
    );
  };
  
  // Main simulation tick
  useEffect(() => {
    if (!isRunning || timeRemaining <= 0) return;
    
    const interval = setInterval(() => {
      // Apply drift to gauges
      applyDrift();
      
      // Decrease time
      setTimeRemaining(prev => {
        const newTime = prev - 1;
        if (newTime <= 0) {
          setIsRunning(false);
          setTotalTime(SIMULATION_DURATION);
          setShowSummary(true);
          return 0;
        }
        return newTime;
      });
      
      // Track safe time
      setTotalTime(prev => prev + 1);
      if (getOutOfRangeGauges().length === 0) {
        setSafeTime(prev => prev + 1);
      }
    }, TICK_INTERVAL);
    
    return () => clearInterval(interval);
  }, [isRunning, timeRemaining, applyDrift, getOutOfRangeGauges, SIMULATION_DURATION, TICK_INTERVAL]);
  
  // Start/Reset the simulation
  const handleStartReset = () => {
    if (isRunning) {
      // Reset
      setIsRunning(false);
      setGauges(defaultGauges);
      setTimeRemaining(SIMULATION_DURATION);
      setSafeTime(0);
      setTotalTime(0);
      setShowSummary(false);
    } else {
      // Start
      setGauges(defaultGauges);
      setTimeRemaining(SIMULATION_DURATION);
      setSafeTime(0);
      setTotalTime(0);
      setShowSummary(false);
      setIsRunning(true);
    }
  };
  
  const handleRestart = () => {
    setGauges(defaultGauges);
    setTimeRemaining(SIMULATION_DURATION);
    setSafeTime(0);
    setTotalTime(0);
    setShowSummary(false);
    setIsRunning(true);
  };
  
  const outOfRangeGauges = getOutOfRangeGauges();
  
  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">PROCESS MONITORING SIMULATION</h1>
        <p className="app-subtitle">
          Keep all gauges within safe zones. Use sliders to control values.
        </p>
      </header>
      
      <div className="control-panel">
        <div className="top-controls">
          <Timer timeRemaining={timeRemaining} isRunning={isRunning} />
          <button 
            className={`start-button ${isRunning ? 'running' : ''}`}
            onClick={handleStartReset}
          >
            {isRunning ? 'RESET' : 'START'}
          </button>
        </div>
        
        {outOfRangeGauges.length > 0 && <AlertBanner outOfRangeGauges={outOfRangeGauges} />}
        
        <div className="gauges-container">
          {gauges.map((gauge, index) => (
            <div key={gauge.name} className="gauge-wrapper">
              <Gauge 
                gauge={gauge} 
                isOutOfRange={isGaugeOutOfRange(gauge)}
              />
              <ControlSlider 
                gauge={gauge}
                onValueChange={(value) => updateGaugeValue(index, value)}
                disabled={!isRunning}
              />
            </div>
          ))}
        </div>
      </div>
      
      {showSummary && (
        <ScoreSummary 
          safeTime={safeTime}
          totalTime={totalTime}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}

export default App;
