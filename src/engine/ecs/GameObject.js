export class GameObject {
  constructor() {
    this.id = null;
    this.components = new Map();
    this.isActive = true;
  }

  addComponent(type, component) {
    this.components.set(type, component);
    return this;
  }

  removeComponent(type) {
    this.components.delete(type);
    return this;
  }

  getComponent(type) {
    return this.components.get(type);
  }

  hasComponent(type) {
    return this.components.has(type);
  }

  hasComponents(types) {
    return types.every(type => this.hasComponent(type));
  }

  setActive(active) {
    this.isActive = active;
  }
}