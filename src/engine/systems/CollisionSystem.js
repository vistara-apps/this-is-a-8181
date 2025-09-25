import { Quadtree } from '../collision/Quadtree';
import { CollisionDetection } from '../collision/CollisionDetection';

export class CollisionSystem {
  constructor() {
    this.quadtree = null;
    this.collisionDetection = new CollisionDetection();
    this.collisions = [];
  }

  update(entityManager, canvas) {
    // Reset collision data
    this.collisions = [];
    
    // Create quadtree for broad phase
    this.quadtree = new Quadtree({
      x: 0,
      y: 0,
      width: canvas.width,
      height: canvas.height
    }, 10, 5);
    
    // Get all entities with collision components
    const entities = entityManager.getEntitiesWithComponents(['Transform', 'Shape', 'Physics']);
    
    // Insert entities into quadtree
    for (const entity of entities) {
      const transform = entity.getComponent('Transform');
      const shape = entity.getComponent('Shape');
      
      const bounds = {
        x: transform.x + shape.bounds.minX,
        y: transform.y + shape.bounds.minY,
        width: shape.bounds.maxX - shape.bounds.minX,
        height: shape.bounds.maxY - shape.bounds.minY,
        entity: entity
      };
      
      this.quadtree.insert(bounds);
    }
    
    // Broad phase: get potential collision pairs
    const potentialCollisions = [];
    for (const entity of entities) {
      const transform = entity.getComponent('Transform');
      const shape = entity.getComponent('Shape');
      
      const bounds = {
        x: transform.x + shape.bounds.minX,
        y: transform.y + shape.bounds.minY,
        width: shape.bounds.maxX - shape.bounds.minX,
        height: shape.bounds.maxY - shape.bounds.minY
      };
      
      const nearby = this.quadtree.retrieve(bounds);
      for (const other of nearby) {
        if (other.entity.id !== entity.id && other.entity.id > entity.id) {
          potentialCollisions.push([entity, other.entity]);
        }
      }
    }
    
    // Narrow phase: precise collision detection
    for (const [entityA, entityB] of potentialCollisions) {
      const collision = this.collisionDetection.checkCollision(entityA, entityB);
      if (collision) {
        this.collisions.push(collision);
        this.resolveCollision(collision);
      }
    }
    
    // Handle boundary collisions
    for (const entity of entities) {
      this.handleBoundaryCollision(entity, canvas);
    }
    
    return {
      collisionCount: this.collisions.length,
      quadtreeNodes: this.quadtree.getNodeCount(),
      quadtree: this.quadtree,
      collisions: this.collisions
    };
  }

  resolveCollision(collision) {
    const { entityA, entityB, normal, penetration } = collision;
    const physicsA = entityA.getComponent('Physics');
    const physicsB = entityB.getComponent('Physics');
    const transformA = entityA.getComponent('Transform');
    const transformB = entityB.getComponent('Transform');
    
    // Separate objects
    const totalMass = physicsA.mass + physicsB.mass;
    const separationA = penetration * (physicsB.mass / totalMass);
    const separationB = penetration * (physicsA.mass / totalMass);
    
    if (!physicsA.isStatic) {
      transformA.x -= normal.x * separationA;
      transformA.y -= normal.y * separationA;
    }
    
    if (!physicsB.isStatic) {
      transformB.x += normal.x * separationB;
      transformB.y += normal.y * separationB;
    }
    
    // Resolve velocities
    const relativeVelocity = {
      x: physicsB.velocity.x - physicsA.velocity.x,
      y: physicsB.velocity.y - physicsA.velocity.y
    };
    
    const velAlongNormal = relativeVelocity.x * normal.x + relativeVelocity.y * normal.y;
    
    if (velAlongNormal > 0) return; // Objects separating
    
    const restitution = Math.min(physicsA.restitution, physicsB.restitution);
    const impulse = -(1 + restitution) * velAlongNormal / (1/physicsA.mass + 1/physicsB.mass);
    
    if (!physicsA.isStatic) {
      physicsA.velocity.x -= impulse * normal.x / physicsA.mass;
      physicsA.velocity.y -= impulse * normal.y / physicsA.mass;
    }
    
    if (!physicsB.isStatic) {
      physicsB.velocity.x += impulse * normal.x / physicsB.mass;
      physicsB.velocity.y += impulse * normal.y / physicsB.mass;
    }
  }

  handleBoundaryCollision(entity, canvas) {
    const transform = entity.getComponent('Transform');
    const physics = entity.getComponent('Physics');
    const shape = entity.getComponent('Shape');
    
    if (physics.isStatic) return;
    
    let collision = false;
    
    // Left boundary
    if (transform.x + shape.bounds.minX < 0) {
      transform.x = -shape.bounds.minX;
      physics.velocity.x = Math.abs(physics.velocity.x) * physics.restitution;
      collision = true;
    }
    
    // Right boundary
    if (transform.x + shape.bounds.maxX > canvas.width) {
      transform.x = canvas.width - shape.bounds.maxX;
      physics.velocity.x = -Math.abs(physics.velocity.x) * physics.restitution;
      collision = true;
    }
    
    // Top boundary
    if (transform.y + shape.bounds.minY < 0) {
      transform.y = -shape.bounds.minY;
      physics.velocity.y = Math.abs(physics.velocity.y) * physics.restitution;
      collision = true;
    }
    
    // Bottom boundary
    if (transform.y + shape.bounds.maxY > canvas.height) {
      transform.y = canvas.height - shape.bounds.maxY;
      physics.velocity.y = -Math.abs(physics.velocity.y) * physics.restitution;
      collision = true;
    }
    
    return collision;
  }
}