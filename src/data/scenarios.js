export const prebuiltScenarios = {
  'circle-rectangle': {
    name: 'Circle vs Rectangle',
    description: 'Basic collision between a circle and rectangle',
    entities: [
      {
        transform: { x: 100, y: 100 },
        render: { fillColor: '#4f46e5', strokeColor: '#6366f1' },
        physics: { velocity: { x: 150, y: 50 }, mass: 1, restitution: 0.8 },
        shape: { type: 'circle', radius: 25 }
      },
      {
        transform: { x: 400, y: 300 },
        render: { fillColor: '#dc2626', strokeColor: '#ef4444' },
        physics: { velocity: { x: -80, y: 30 }, mass: 2, restitution: 0.7 },
        shape: { type: 'rectangle', width: 80, height: 60 }
      }
    ]
  },
  
  'multiple-circles': {
    name: 'Multiple Circles',
    description: 'Several circles bouncing around',
    entities: [
      {
        transform: { x: 150, y: 100 },
        render: { fillColor: '#4f46e5', strokeColor: '#6366f1' },
        physics: { velocity: { x: 120, y: 80 }, mass: 1, restitution: 0.9 },
        shape: { type: 'circle', radius: 20 }
      },
      {
        transform: { x: 350, y: 150 },
        render: { fillColor: '#dc2626', strokeColor: '#ef4444' },
        physics: { velocity: { x: -100, y: 60 }, mass: 1.5, restitution: 0.8 },
        shape: { type: 'circle', radius: 30 }
      },
      {
        transform: { x: 250, y: 200 },
        render: { fillColor: '#059669', strokeColor: '#10b981' },
        physics: { velocity: { x: 80, y: -90 }, mass: 0.8, restitution: 0.85 },
        shape: { type: 'circle', radius: 25 }
      },
      {
        transform: { x: 500, y: 250 },
        render: { fillColor: '#d97706', strokeColor: '#f59e0b' },
        physics: { velocity: { x: -60, y: 40 }, mass: 1.2, restitution: 0.75 },
        shape: { type: 'circle', radius: 18 }
      }
    ]
  },
  
  'polygon-test': {
    name: 'Polygon Collision',
    description: 'Triangular and rectangular shapes colliding',
    entities: [
      {
        transform: { x: 200, y: 150 },
        render: { fillColor: '#7c3aed', strokeColor: '#8b5cf6' },
        physics: { velocity: { x: 80, y: 100 }, mass: 1, restitution: 0.6 },
        shape: { 
          type: 'polygon', 
          vertices: [
            { x: 0, y: -30 },
            { x: 25, y: 20 },
            { x: -25, y: 20 }
          ]
        }
      },
      {
        transform: { x: 500, y: 300 },
        render: { fillColor: '#dc2626', strokeColor: '#ef4444' },
        physics: { velocity: { x: -120, y: -50 }, mass: 1.5, restitution: 0.7 },
        shape: { type: 'rectangle', width: 60, height: 40 }
      }
    ]
  },
  
  'stress-test': {
    name: 'Stress Test',
    description: 'Many objects for performance testing',
    entities: Array.from({ length: 15 }, (_, i) => ({
      transform: { 
        x: 100 + (i % 5) * 120, 
        y: 100 + Math.floor(i / 5) * 100 
      },
      render: { 
        fillColor: `hsl(${i * 24}, 70%, 50%)`, 
        strokeColor: `hsl(${i * 24}, 80%, 60%)` 
      },
      physics: { 
        velocity: { 
          x: (Math.random() - 0.5) * 200, 
          y: (Math.random() - 0.5) * 200 
        }, 
        mass: 0.5 + Math.random() * 1.5, 
        restitution: 0.6 + Math.random() * 0.3 
      },
      shape: { 
        type: Math.random() > 0.5 ? 'circle' : 'rectangle',
        radius: 15 + Math.random() * 15,
        width: 20 + Math.random() * 40,
        height: 20 + Math.random() * 40
      }
    }))
  },
  
  'static-obstacles': {
    name: 'Static Obstacles',
    description: 'Moving objects colliding with static barriers',
    entities: [
      // Moving objects
      {
        transform: { x: 100, y: 100 },
        render: { fillColor: '#4f46e5', strokeColor: '#6366f1' },
        physics: { velocity: { x: 180, y: 120 }, mass: 1, restitution: 0.8 },
        shape: { type: 'circle', radius: 20 }
      },
      {
        transform: { x: 600, y: 150 },
        render: { fillColor: '#dc2626', strokeColor: '#ef4444' },
        physics: { velocity: { x: -150, y: 80 }, mass: 1.2, restitution: 0.7 },
        shape: { type: 'rectangle', width: 40, height: 30 }
      },
      // Static barriers
      {
        transform: { x: 400, y: 200 },
        render: { fillColor: '#6b7280', strokeColor: '#9ca3af' },
        physics: { velocity: { x: 0, y: 0 }, mass: 100, restitution: 0.9, isStatic: true },
        shape: { type: 'rectangle', width: 20, height: 200 }
      },
      {
        transform: { x: 300, y: 400 },
        render: { fillColor: '#6b7280', strokeColor: '#9ca3af' },
        physics: { velocity: { x: 0, y: 0 }, mass: 100, restitution: 0.9, isStatic: true },
        shape: { type: 'circle', radius: 50 }
      }
    ]
  }
};