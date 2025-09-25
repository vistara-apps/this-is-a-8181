import React from 'react';

const SimulationStatus = ({ isRunning, stats }) => {
  return (
    <div className="flex items-center gap-md">
      <div className="flex items-center gap-2">
        <div className={`w-3 h-3 rounded-full ${
          isRunning ? 'bg-green-500' : 'bg-red-500'
        }`} />
        <span className="text-sm font-medium">
          {isRunning ? 'Running' : 'Paused'}
        </span>
      </div>
      <div className="text-sm text-text-secondary">
        {stats.fps} FPS
      </div>
    </div>
  );
};

export default SimulationStatus;