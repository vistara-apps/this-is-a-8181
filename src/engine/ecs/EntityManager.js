export class EntityManager {
  constructor() {
    this.entities = new Map();
    this.nextId = 1;
  }

  addEntity(entity) {
    entity.id = this.nextId++;
    this.entities.set(entity.id, entity);
    return entity;
  }

  removeEntity(entityId) {
    this.entities.delete(entityId);
  }

  getEntity(entityId) {
    return this.entities.get(entityId);
  }

  getEntitiesWithComponent(componentType) {
    const result = [];
    for (const entity of this.entities.values()) {
      if (entity.hasComponent(componentType)) {
        result.push(entity);
      }
    }
    return result;
  }

  getEntitiesWithComponents(componentTypes) {
    const result = [];
    for (const entity of this.entities.values()) {
      if (componentTypes.every(type => entity.hasComponent(type))) {
        result.push(entity);
      }
    }
    return result;
  }

  getAllEntities() {
    return Array.from(this.entities.values());
  }

  getEntityCount() {
    return this.entities.size;
  }

  clear() {
    this.entities.clear();
    this.nextId = 1;
  }
}