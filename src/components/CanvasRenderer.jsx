import React, { forwardRef, useEffect } from 'react';

const CanvasRenderer = forwardRef(({ debugMode = false, className }, ref) => {
  useEffect(() => {
    if (ref.current) {
      const canvas = ref.current;
      const rect = canvas.parentElement.getBoundingClientRect();
      
      // Set canvas size
      canvas.width = Math.min(800, rect.width - 32);
      canvas.height = 600;
      
      // Set CSS size to match
      canvas.style.width = canvas.width + 'px';
      canvas.style.height = canvas.height + 'px';
    }
  }, []);

  return (
    <div className="flex justify-center">
      <canvas
        ref={ref}
        className={`bg-black rounded-md ${className}`}
        style={{ imageRendering: 'pixelated' }}
      />
    </div>
  );
});

CanvasRenderer.displayName = 'CanvasRenderer';

export default CanvasRenderer;