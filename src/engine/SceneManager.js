import { GameObject } from './ecs/GameObject';
import { TransformComponent } from './components/TransformComponent';
import { RenderComponent } from './components/RenderComponent';
import { PhysicsComponent } from './components/PhysicsComponent';
import { ShapeComponent } from './components/ShapeComponent';

export class SceneManager {
  loadScene(sceneConfig, entityManager) {
    // Clear existing entities
    entityManager.clear();
    
    // Create entities from scene config
    sceneConfig.entities.forEach(entityConfig => {
      const entity = new GameObject();
      
      // Add transform component
      if (entityConfig.transform) {
        entity.addComponent('Transform', new TransformComponent(
          entityConfig.transform.x || 0,
          entityConfig.transform.y || 0,
          entityConfig.transform.rotation || 0
        ));
      }
      
      // Add render component
      if (entityConfig.render) {
        entity.addComponent('Render', new RenderComponent(
          entityConfig.render.color || '#ffffff',
          entityConfig.render.strokeColor || '#ffffff',
          entityConfig.render.lineWidth || 1
        ));
      }
      
      // Add physics component
      if (entityConfig.physics) {
        entity.addComponent('Physics', new PhysicsComponent(
          entityConfig.physics.velocity?.x || 0,
          entityConfig.physics.velocity?.y || 0,
          entityConfig.physics.mass || 1,
          entityConfig.physics.restitution || 0.8
        ));
      }
      
      // Add shape component
      if (entityConfig.shape) {
        entity.addComponent('Shape', new ShapeComponent(
          entityConfig.shape.type,
          entityConfig.shape.radius,
          entityConfig.shape.width,
          entityConfig.shape.height,
          entityConfig.shape.vertices
        ));
      }
      
      entityManager.addEntity(entity);
    });
  }
}