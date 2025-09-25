export class PhysicsComponent {
  constructor(velocityX = 0, velocityY = 0, mass = 1, restitution = 0.8) {
    this.velocity = { x: velocityX, y: velocityY };
    this.acceleration = { x: 0, y: 0 };
    this.mass = mass;
    this.restitution = restitution;
    this.friction = 0.99;
    this.isStatic = false;
  }

  applyForce(fx, fy) {
    this.acceleration.x += fx / this.mass;
    this.acceleration.y += fy / this.mass;
  }

  setStatic(isStatic) {
    this.isStatic = isStatic;
    if (isStatic) {
      this.velocity.x = 0;
      this.velocity.y = 0;
      this.acceleration.x = 0;
      this.acceleration.y = 0;
    }
  }
}