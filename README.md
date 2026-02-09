# Process Monitoring Simulation

A real-time, interactive SHL-style process monitoring simulation built with React and Vite. This application simulates an industrial control panel where users must maintain multiple process gauges within safe operating ranges.

![Process Monitoring Simulation](./screenshot.png)

## 🎯 Overview

This simulation challenges users to monitor and control four critical process parameters in real-time:
- **Pressure** (PSI)
- **Temperature** (°C)
- **Speed** (RPM)
- **Flow Rate** (L/min)

Each gauge automatically drifts over time, requiring constant attention and adjustment to keep values within safe operating zones. The simulation runs for 3 minutes, tracking how well you maintain safe operating conditions.

## ✨ Features

- **Real-time Gauge Monitoring**: Four vertical bar gauges with color-coded safe/danger zones
- **Automatic Drift Simulation**: Gauge values change unpredictably every second
- **Interactive Controls**: Vertical sliders with +/- buttons for precise adjustments
- **Visual Alarms**: Flashing red indicators when gauges exceed safe limits
- **Alert Banner**: Real-time warnings showing which gauges are out of range
- **Timer**: Countdown display showing remaining simulation time
- **Performance Tracking**: Tracks "safe time" percentage throughout the session
- **Score Summary**: End-of-session modal with performance rating
- **Industrial Aesthetic**: Dark theme with digital fonts and neon accents

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/DaviesBrown/process-simulator.git
cd process-simulator
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 🎮 How to Play

1. **Start the Simulation**: Click the green "START" button to begin
2. **Monitor Gauges**: Watch all four gauges as they automatically drift
3. **Adjust Values**: Use the vertical sliders or +/- buttons to keep gauges in the green safe zones
4. **Avoid Alarms**: Keep gauges out of the red danger zones to maximize your safe time
5. **Complete Session**: Survive for 3 minutes to see your performance score

### Scoring

- **Excellent**: 80%+ of time in safe zones 🏆
- **Good**: 60-79% of time in safe zones 👍
- **Needs Improvement**: Below 60% safe time ⚠️

## 🎨 Technical Details

### Technology Stack

- **React 19.2.0**: UI framework
- **Vite 7.3.1**: Build tool and dev server
- **CSS3**: Styling with custom animations
- **Google Fonts**: Orbitron and Share Tech Mono for digital aesthetic

### Project Structure

```
process-simulator/
├── src/
│   ├── components/
│   │   ├── Gauge.jsx              # Visual gauge display
│   │   ├── Gauge.css              # Gauge styling
│   │   ├── Timer.jsx              # Countdown timer
│   │   ├── Timer.css              # Timer styling
│   │   ├── AlertBanner.jsx        # Warning banner
│   │   ├── AlertBanner.css        # Alert styling
│   │   ├── ScoreSummary.jsx       # End-of-session modal
│   │   ├── ScoreSummary.css       # Summary styling
│   │   ├── ControlSlider.jsx      # User control interface
│   │   └── ControlSlider.css      # Control styling
│   ├── utils/
│   │   └── gaugeConfig.js         # Gauge configuration data
│   ├── App.jsx                    # Main application component
│   ├── App.css                    # App-level styling
│   ├── main.jsx                   # Application entry point
│   └── index.css                  # Global styles
├── index.html                     # HTML template
├── vite.config.js                 # Vite configuration
├── package.json                   # Dependencies and scripts
└── README.md                      # This file
```

### Key Features Implementation

#### Gauge Drift Mechanism
Each gauge has a `driftRate` that determines how quickly it changes. Every second, a random drift value is applied:
```javascript
const drift = gauge.driftRate * (Math.random() - 0.5) * 2;
```

#### Safe Zone Detection
Gauges have four threshold levels:
- `warningLow` / `warningHigh`: Orange warning zones
- `safeLow` / `safeHigh`: Green safe operating range

#### Visual Alarms
CSS animations provide immediate feedback:
- Flashing red borders on out-of-range gauges
- Pulsing alert banner
- Color-coded gauge fills (green/orange/red)

## 🎯 Customization

### Adjusting Gauge Parameters

Edit `src/utils/gaugeConfig.js` to modify gauge settings:

```javascript
{
  name: 'Pressure',
  unit: 'PSI',
  value: 50,           // Starting value
  min: 0,              // Minimum value
  max: 100,            // Maximum value
  safeLow: 30,         // Lower safe limit
  safeHigh: 70,        // Upper safe limit
  warningLow: 20,      // Lower warning threshold
  warningHigh: 80,     // Upper warning threshold
  driftRate: 3,        // Drift speed
}
```

### Changing Simulation Duration

Edit `SIMULATION_DURATION` in `src/App.jsx`:
```javascript
const SIMULATION_DURATION = 180; // seconds (3 minutes)
```

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👤 Author

DaviesBrown

## 📧 Support

For support, please open an issue in the GitHub repository.
