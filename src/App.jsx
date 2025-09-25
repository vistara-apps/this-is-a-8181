import React, { useState, useEffect, useRef } from 'react';
import CanvasRenderer from './components/CanvasRenderer';
import ControlPanel from './components/ControlPanel';
import SimulationStatus from './components/SimulationStatus';
import { GameEngine } from './engine/GameEngine';
import { SceneManager } from './engine/SceneManager';
import { prebuiltScenarios } from './data/scenarios';

function App() {
  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const [isRunning, setIsRunning] = useState(false);
  const [debugMode, setDebugMode] = useState(true);
  const [selectedScenario, setSelectedScenario] = useState('circle-rectangle');
  const [stats, setStats] = useState({
    fps: 0,
    entities: 0,
    collisions: 0,
    quadtreeNodes: 0
  });

  useEffect(() => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const sceneManager = new SceneManager();
      engineRef.current = new GameEngine(canvas, sceneManager);
      
      // Load initial scenario
      loadScenario(selectedScenario);
      
      // Setup stats update
      const updateStats = () => {
        if (engineRef.current) {
          setStats(engineRef.current.getStats());
        }
      };
      
      const statsInterval = setInterval(updateStats, 100);
      
      return () => {
        clearInterval(statsInterval);
        if (engineRef.current) {
          engineRef.current.stop();
        }
      };
    }
  }, []);

  const loadScenario = (scenarioId) => {
    if (engineRef.current) {
      engineRef.current.stop();
      const scenario = prebuiltScenarios[scenarioId];
      if (scenario) {
        engineRef.current.loadScene(scenario);
        setSelectedScenario(scenarioId);
      }
      setIsRunning(false);
    }
  };

  const toggleSimulation = () => {
    if (engineRef.current) {
      if (isRunning) {
        engineRef.current.pause();
      } else {
        engineRef.current.start();
      }
      setIsRunning(!isRunning);
    }
  };

  const resetSimulation = () => {
    loadScenario(selectedScenario);
  };

  const toggleDebugMode = () => {
    setDebugMode(!debugMode);
    if (engineRef.current) {
      engineRef.current.setDebugMode(!debugMode);
    }
  };

  return (
    <div className="min-h-screen bg-bg text-text-primary">
      <div className="max-w-screen-xl mx-auto px-6 py-lg">
        {/* Header */}
        <header className="mb-lg">
          <h1 className="text-5xl font-bold mb-2">Canvas Collision Arena</h1>
          <p className="text-text-secondary text-lg">
            Build and Visualize Complex Game Collisions Instantly
          </p>
        </header>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-lg">
          {/* Canvas Area */}
          <div className="lg:col-span-3">
            <div className="bg-surface rounded-lg p-md shadow-card">
              <div className="flex justify-between items-center mb-md">
                <h2 className="text-2xl font-semibold">Simulation Canvas</h2>
                <SimulationStatus 
                  isRunning={isRunning}
                  stats={stats}
                />
              </div>
              <CanvasRenderer 
                ref={canvasRef}
                debugMode={debugMode}
                className="w-full"
              />
            </div>
          </div>

          {/* Control Panel */}
          <div className="lg:col-span-1">
            <ControlPanel
              selectedScenario={selectedScenario}
              onScenarioChange={loadScenario}
              isRunning={isRunning}
              onToggleSimulation={toggleSimulation}
              onReset={resetSimulation}
              debugMode={debugMode}
              onToggleDebug={toggleDebugMode}
              stats={stats}
            />
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-lg bg-surface rounded-lg p-md shadow-card">
          <h3 className="text-xl font-semibold mb-md">Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary rounded-lg mx-auto mb-2 flex items-center justify-center">
                <span className="text-white text-xl">🎯</span>
              </div>
              <h4 className="font-medium">Advanced Collision Detection</h4>
              <p className="text-text-secondary text-sm">SAT, Circle-Rect, Swept AABB</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-accent rounded-lg mx-auto mb-2 flex items-center justify-center">
                <span className="text-white text-xl">⚡</span>
              </div>
              <h4 className="font-medium">ECS Framework</h4>
              <p className="text-text-secondary text-sm">Entity Component System</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary rounded-lg mx-auto mb-2 flex items-center justify-center">
                <span className="text-white text-xl">🚀</span>
              </div>
              <h4 className="font-medium">Optimized Game Loop</h4>
              <p className="text-text-secondary text-sm">requestAnimationFrame</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-accent rounded-lg mx-auto mb-2 flex items-center justify-center">
                <span className="text-white text-xl">🎨</span>
              </div>
              <h4 className="font-medium">Canvas Utilities</h4>
              <p className="text-text-secondary text-sm">Drawing & Animation</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;