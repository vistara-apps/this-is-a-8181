import { EntityManager } from './ecs/EntityManager';
import { RenderSystem } from './systems/RenderSystem';
import { PhysicsSystem } from './systems/PhysicsSystem';
import { CollisionSystem } from './systems/CollisionSystem';

export class GameEngine {
  constructor(canvas, sceneManager) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.sceneManager = sceneManager;
    this.entityManager = new EntityManager();
    
    // Initialize systems
    this.renderSystem = new RenderSystem(this.ctx);
    this.physicsSystem = new PhysicsSystem();
    this.collisionSystem = new CollisionSystem();
    
    this.isRunning = false;
    this.lastTime = 0;
    this.deltaTime = 0;
    this.fps = 0;
    this.frameCount = 0;
    this.lastFpsUpdate = 0;
    this.debugMode = true;
    
    this.stats = {
      fps: 0,
      entities: 0,
      collisions: 0,
      quadtreeNodes: 0
    };
    
    this.boundUpdate = this.update.bind(this);
  }

  loadScene(sceneConfig) {
    this.entityManager.clear();
    this.sceneManager.loadScene(sceneConfig, this.entityManager);
  }

  start() {
    if (!this.isRunning) {
      this.isRunning = true;
      this.lastTime = performance.now();
      requestAnimationFrame(this.boundUpdate);
    }
  }

  pause() {
    this.isRunning = false;
  }

  stop() {
    this.isRunning = false;
  }

  setDebugMode(enabled) {
    this.debugMode = enabled;
    this.renderSystem.setDebugMode(enabled);
  }

  update(currentTime) {
    if (!this.isRunning) return;

    this.deltaTime = (currentTime - this.lastTime) / 1000;
    this.lastTime = currentTime;
    
    // Cap delta time to prevent huge jumps
    this.deltaTime = Math.min(this.deltaTime, 1/30);
    
    // Update FPS
    this.frameCount++;
    if (currentTime - this.lastFpsUpdate >= 1000) {
      this.fps = Math.round((this.frameCount * 1000) / (currentTime - this.lastFpsUpdate));
      this.frameCount = 0;
      this.lastFpsUpdate = currentTime;
    }

    // Update systems
    this.physicsSystem.update(this.entityManager, this.deltaTime);
    const collisionInfo = this.collisionSystem.update(this.entityManager, this.canvas);
    
    // Clear canvas
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Render
    this.renderSystem.render(this.entityManager, this.debugMode, collisionInfo);
    
    // Update stats
    this.stats = {
      fps: this.fps,
      entities: this.entityManager.getEntityCount(),
      collisions: collisionInfo.collisionCount,
      quadtreeNodes: collisionInfo.quadtreeNodes
    };

    requestAnimationFrame(this.boundUpdate);
  }

  getStats() {
    return this.stats;
  }
}