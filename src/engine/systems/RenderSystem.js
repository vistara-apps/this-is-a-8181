export class RenderSystem {
  constructor(ctx) {
    this.ctx = ctx;
    this.debugMode = false;
  }

  setDebugMode(enabled) {
    this.debugMode = enabled;
  }

  render(entityManager, debugMode, collisionInfo) {
    const entities = entityManager.getEntitiesWithComponents(['Transform', 'Render', 'Shape']);
    
    // Draw quadtree if in debug mode
    if (debugMode && collisionInfo.quadtree) {
      this.drawQuadtree(collisionInfo.quadtree);
    }
    
    // Draw entities
    for (const entity of entities) {
      const transform = entity.getComponent('Transform');
      const render = entity.getComponent('Render');
      const shape = entity.getComponent('Shape');
      
      if (!render.visible) continue;
      
      this.ctx.save();
      this.ctx.translate(transform.x, transform.y);
      this.ctx.rotate(transform.rotation);
      
      // Check if entity is in collision
      const inCollision = collisionInfo.collisions.some(collision => 
        collision.entityA.id === entity.id || collision.entityB.id === entity.id
      );
      
      // Draw shape
      this.drawShape(shape, render, inCollision);
      
      // Draw debug info
      if (debugMode) {
        this.drawDebugInfo(entity, shape);
      }
      
      this.ctx.restore();
    }
    
    // Draw collision points
    if (debugMode) {
      this.drawCollisionPoints(collisionInfo.collisions);
    }
  }

  drawShape(shape, render, inCollision) {
    const fillColor = inCollision ? 'hsl(60 80% 60%)' : render.fillColor;
    const strokeColor = inCollision ? 'hsl(60 80% 80%)' : render.strokeColor;
    
    this.ctx.fillStyle = fillColor;
    this.ctx.strokeStyle = strokeColor;
    this.ctx.lineWidth = render.lineWidth;
    
    switch (shape.type) {
      case 'circle':
        this.ctx.beginPath();
        this.ctx.arc(0, 0, shape.radius, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.stroke();
        break;
        
      case 'rectangle':
        this.ctx.fillRect(-shape.width / 2, -shape.height / 2, shape.width, shape.height);
        this.ctx.strokeRect(-shape.width / 2, -shape.height / 2, shape.width, shape.height);
        break;
        
      case 'polygon':
        if (shape.vertices.length > 0) {
          this.ctx.beginPath();
          this.ctx.moveTo(shape.vertices[0].x, shape.vertices[0].y);
          for (let i = 1; i < shape.vertices.length; i++) {
            this.ctx.lineTo(shape.vertices[i].x, shape.vertices[i].y);
          }
          this.ctx.closePath();
          this.ctx.fill();
          this.ctx.stroke();
        }
        break;
    }
  }

  drawDebugInfo(entity, shape) {
    // Draw bounding box
    this.ctx.strokeStyle = 'hsla(120, 80%, 50%, 0.4)';
    this.ctx.lineWidth = 1;
    this.ctx.strokeRect(
      shape.bounds.minX, 
      shape.bounds.minY, 
      shape.bounds.maxX - shape.bounds.minX, 
      shape.bounds.maxY - shape.bounds.minY
    );
    
    // Draw center point
    this.ctx.fillStyle = 'red';
    this.ctx.beginPath();
    this.ctx.arc(0, 0, 2, 0, Math.PI * 2);
    this.ctx.fill();
    
    // Draw velocity vector
    const physics = entity.getComponent('Physics');
    if (physics && !physics.isStatic) {
      this.ctx.strokeStyle = 'yellow';
      this.ctx.lineWidth = 2;
      this.ctx.beginPath();
      this.ctx.moveTo(0, 0);
      this.ctx.lineTo(physics.velocity.x * 0.1, physics.velocity.y * 0.1);
      this.ctx.stroke();
    }
  }

  drawQuadtree(quadtree) {
    this.ctx.strokeStyle = 'hsla(20, 80%, 50%, 0.3)';
    this.ctx.lineWidth = 1;
    
    const drawNode = (node) => {
      this.ctx.strokeRect(node.bounds.x, node.bounds.y, node.bounds.width, node.bounds.height);
      
      if (node.nodes) {
        for (const childNode of node.nodes) {
          if (childNode) {
            drawNode(childNode);
          }
        }
      }
    };
    
    drawNode(quadtree);
  }

  drawCollisionPoints(collisions) {
    this.ctx.fillStyle = 'hsl(60 80% 60%)';
    
    for (const collision of collisions) {
      if (collision.point) {
        this.ctx.beginPath();
        this.ctx.arc(collision.point.x, collision.point.y, 4, 0, Math.PI * 2);
        this.ctx.fill();
      }
    }
  }
}