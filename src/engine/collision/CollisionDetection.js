export class CollisionDetection {
  checkCollision(entityA, entityB) {
    const transformA = entityA.getComponent('Transform');
    const transformB = entityB.getComponent('Transform');
    const shapeA = entityA.getComponent('Shape');
    const shapeB = entityB.getComponent('Shape');
    
    // Determine collision type based on shapes
    if (shapeA.type === 'circle' && shapeB.type === 'circle') {
      return this.circleVsCircle(transformA, shapeA, transformB, shapeB, entityA, entityB);
    } else if (shapeA.type === 'circle' && shapeB.type === 'rectangle') {
      return this.circleVsRectangle(transformA, shapeA, transformB, shapeB, entityA, entityB);
    } else if (shapeA.type === 'rectangle' && shapeB.type === 'circle') {
      const collision = this.circleVsRectangle(transformB, shapeB, transformA, shapeA, entityB, entityA);
      if (collision) {
        // Flip normal and entities
        collision.normal.x = -collision.normal.x;
        collision.normal.y = -collision.normal.y;
        collision.entityA = entityA;
        collision.entityB = entityB;
      }
      return collision;
    } else if (shapeA.type === 'rectangle' && shapeB.type === 'rectangle') {
      return this.rectangleVsRectangle(transformA, shapeA, transformB, shapeB, entityA, entityB);
    } else if (shapeA.type === 'polygon' || shapeB.type === 'polygon') {
      return this.satCollision(transformA, shapeA, transformB, shapeB, entityA, entityB);
    }
    
    return null;
  }

  circleVsCircle(transformA, shapeA, transformB, shapeB, entityA, entityB) {
    const dx = transformB.x - transformA.x;
    const dy = transformB.y - transformA.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const totalRadius = shapeA.radius + shapeB.radius;
    
    if (distance < totalRadius) {
      const penetration = totalRadius - distance;
      const normal = distance > 0 ? 
        { x: dx / distance, y: dy / distance } : 
        { x: 1, y: 0 };
      
      return {
        entityA,
        entityB,
        normal,
        penetration,
        point: {
          x: transformA.x + dx * 0.5,
          y: transformA.y + dy * 0.5
        }
      };
    }
    
    return null;
  }

  circleVsRectangle(transformCircle, shapeCircle, transformRect, shapeRect, entityCircle, entityRect) {
    // Find closest point on rectangle to circle center
    const rectLeft = transformRect.x - shapeRect.width / 2;
    const rectRight = transformRect.x + shapeRect.width / 2;
    const rectTop = transformRect.y - shapeRect.height / 2;
    const rectBottom = transformRect.y + shapeRect.height / 2;
    
    const closestX = Math.max(rectLeft, Math.min(transformCircle.x, rectRight));
    const closestY = Math.max(rectTop, Math.min(transformCircle.y, rectBottom));
    
    const dx = transformCircle.x - closestX;
    const dy = transformCircle.y - closestY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    if (distance < shapeCircle.radius) {
      const penetration = shapeCircle.radius - distance;
      const normal = distance > 0 ? 
        { x: dx / distance, y: dy / distance } : 
        { x: 0, y: -1 };
      
      return {
        entityA: entityCircle,
        entityB: entityRect,
        normal,
        penetration,
        point: { x: closestX, y: closestY }
      };
    }
    
    return null;
  }

  rectangleVsRectangle(transformA, shapeA, transformB, shapeB, entityA, entityB) {
    const aLeft = transformA.x - shapeA.width / 2;
    const aRight = transformA.x + shapeA.width / 2;
    const aTop = transformA.y - shapeA.height / 2;
    const aBottom = transformA.y + shapeA.height / 2;
    
    const bLeft = transformB.x - shapeB.width / 2;
    const bRight = transformB.x + shapeB.width / 2;
    const bTop = transformB.y - shapeB.height / 2;
    const bBottom = transformB.y + shapeB.height / 2;
    
    if (aLeft < bRight && aRight > bLeft && aTop < bBottom && aBottom > bTop) {
      const overlapX = Math.min(aRight - bLeft, bRight - aLeft);
      const overlapY = Math.min(aBottom - bTop, bBottom - aTop);
      
      let normal, penetration;
      
      if (overlapX < overlapY) {
        penetration = overlapX;
        normal = transformA.x < transformB.x ? { x: -1, y: 0 } : { x: 1, y: 0 };
      } else {
        penetration = overlapY;
        normal = transformA.y < transformB.y ? { x: 0, y: -1 } : { x: 0, y: 1 };
      }
      
      return {
        entityA,
        entityB,
        normal,
        penetration,
        point: {
          x: (Math.max(aLeft, bLeft) + Math.min(aRight, bRight)) / 2,
          y: (Math.max(aTop, bTop) + Math.min(aBottom, bBottom)) / 2
        }
      };
    }
    
    return null;
  }

  satCollision(transformA, shapeA, transformB, shapeB, entityA, entityB) {
    // Convert shapes to polygon vertices
    const verticesA = this.getShapeVertices(transformA, shapeA);
    const verticesB = this.getShapeVertices(transformB, shapeB);
    
    if (!verticesA || !verticesB) return null;
    
    // Get normals for both shapes
    const normalsA = this.getPolygonNormals(verticesA);
    const normalsB = this.getPolygonNormals(verticesB);
    const allNormals = [...normalsA, ...normalsB];
    
    let minOverlap = Infinity;
    let collisionNormal = null;
    
    // Test each normal
    for (const normal of allNormals) {
      const projA = this.projectPolygon(verticesA, normal);
      const projB = this.projectPolygon(verticesB, normal);
      
      if (projA.max < projB.min || projB.max < projA.min) {
        return null; // Separating axis found
      }
      
      const overlap = Math.min(projA.max - projB.min, projB.max - projA.min);
      if (overlap < minOverlap) {
        minOverlap = overlap;
        collisionNormal = normal;
      }
    }
    
    // Ensure normal points from A to B
    const direction = {
      x: transformB.x - transformA.x,
      y: transformB.y - transformA.y
    };
    
    if (direction.x * collisionNormal.x + direction.y * collisionNormal.y < 0) {
      collisionNormal.x = -collisionNormal.x;
      collisionNormal.y = -collisionNormal.y;
    }
    
    return {
      entityA,
      entityB,
      normal: collisionNormal,
      penetration: minOverlap,
      point: {
        x: (transformA.x + transformB.x) / 2,
        y: (transformA.y + transformB.y) / 2
      }
    };
  }

  getShapeVertices(transform, shape) {
    switch (shape.type) {
      case 'rectangle':
        const hw = shape.width / 2;
        const hh = shape.height / 2;
        return [
          { x: transform.x - hw, y: transform.y - hh },
          { x: transform.x + hw, y: transform.y - hh },
          { x: transform.x + hw, y: transform.y + hh },
          { x: transform.x - hw, y: transform.y + hh }
        ];
      case 'polygon':
        return shape.vertices.map(vertex => ({
          x: transform.x + vertex.x,
          y: transform.y + vertex.y
        }));
      default:
        return null;
    }
  }

  getPolygonNormals(vertices) {
    const normals = [];
    for (let i = 0; i < vertices.length; i++) {
      const current = vertices[i];
      const next = vertices[(i + 1) % vertices.length];
      
      const edge = { x: next.x - current.x, y: next.y - current.y };
      const normal = { x: -edge.y, y: edge.x };
      const length = Math.sqrt(normal.x * normal.x + normal.y * normal.y);
      
      if (length > 0) {
        normals.push({ x: normal.x / length, y: normal.y / length });
      }
    }
    return normals;
  }

  projectPolygon(vertices, normal) {
    let min = Infinity;
    let max = -Infinity;
    
    for (const vertex of vertices) {
      const dot = vertex.x * normal.x + vertex.y * normal.y;
      min = Math.min(min, dot);
      max = Math.max(max, dot);
    }
    
    return { min, max };
  }
}