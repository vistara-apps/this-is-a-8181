export class PhysicsSystem {
  update(entityManager, deltaTime) {
    const entities = entityManager.getEntitiesWithComponents(['Transform', 'Physics']);
    
    for (const entity of entities) {
      const transform = entity.getComponent('Transform');
      const physics = entity.getComponent('Physics');
      
      if (physics.isStatic) continue;
      
      // Apply gravity
      physics.applyForce(0, 300 * physics.mass);
      
      // Update velocity
      physics.velocity.x += physics.acceleration.x * deltaTime;
      physics.velocity.y += physics.acceleration.y * deltaTime;
      
      // Apply friction
      physics.velocity.x *= physics.friction;
      physics.velocity.y *= physics.friction;
      
      // Update position
      transform.translate(
        physics.velocity.x * deltaTime,
        physics.velocity.y * deltaTime
      );
      
      // Reset acceleration
      physics.acceleration.x = 0;
      physics.acceleration.y = 0;
    }
  }
}