import React from 'react';
import { Play, Pause, RotateCcw, Eye, EyeOff } from 'lucide-react';
import { prebuiltScenarios } from '../data/scenarios';

const ControlPanel = ({
  selectedScenario,
  onScenarioChange,
  isRunning,
  onToggleSimulation,
  onReset,
  debugMode,
  onToggleDebug,
  stats
}) => {
  return (
    <div className="bg-surface rounded-lg p-md shadow-card">
      <h2 className="text-xl font-semibold mb-md">Controls</h2>
      
      {/* Simulation Controls */}
      <div className="space-y-md mb-lg">
        <button
          onClick={onToggleSimulation}
          className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-md font-medium transition-colors ${
            isRunning 
              ? 'bg-accent hover:bg-accent/80 text-white' 
              : 'bg-primary hover:bg-primary/80 text-white'
          }`}
        >
          {isRunning ? <Pause size={20} /> : <Play size={20} />}
          {isRunning ? 'Pause' : 'Start'}
        </button>
        
        <button
          onClick={onReset}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-md font-medium bg-surface border border-primary/20 hover:border-primary/40 text-text-primary transition-colors"
        >
          <RotateCcw size={20} />
          Reset
        </button>
        
        <button
          onClick={onToggleDebug}
          className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-md font-medium transition-colors ${
            debugMode 
              ? 'bg-primary/20 border border-primary text-primary' 
              : 'bg-surface border border-text-secondary/20 text-text-secondary hover:border-text-secondary/40'
          }`}
        >
          {debugMode ? <Eye size={20} /> : <EyeOff size={20} />}
          Debug Mode
        </button>
      </div>

      {/* Scenario Selection */}
      <div className="mb-lg">
        <h3 className="text-lg font-medium mb-md">Scenarios</h3>
        <select
          value={selectedScenario}
          onChange={(e) => onScenarioChange(e.target.value)}
          className="w-full px-3 py-2 bg-bg border border-surface rounded-md text-text-primary focus:border-primary focus:outline-none"
        >
          {Object.entries(prebuiltScenarios).map(([key, scenario]) => (
            <option key={key} value={key}>
              {scenario.name}
            </option>
          ))}
        </select>
      </div>

      {/* Statistics */}
      <div>
        <h3 className="text-lg font-medium mb-md">Statistics</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-text-secondary">FPS:</span>
            <span className="font-mono">{stats.fps}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Entities:</span>
            <span className="font-mono">{stats.entities}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Collisions:</span>
            <span className="font-mono">{stats.collisions}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Quadtree Nodes:</span>
            <span className="font-mono">{stats.quadtreeNodes}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;