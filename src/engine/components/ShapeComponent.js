export class ShapeComponent {
  constructor(type, radius, width, height, vertices) {
    this.type = type; // 'circle', 'rectangle', 'polygon'
    this.radius = radius || 0;
    this.width = width || 0;
    this.height = height || 0;
    this.vertices = vertices || [];
    this.bounds = { minX: 0, minY: 0, maxX: 0, maxY: 0 };
    this.updateBounds();
  }

  updateBounds() {
    switch (this.type) {
      case 'circle':
        this.bounds = {
          minX: -this.radius,
          minY: -this.radius,
          maxX: this.radius,
          maxY: this.radius
        };
        break;
      case 'rectangle':
        this.bounds = {
          minX: -this.width / 2,
          minY: -this.height / 2,
          maxX: this.width / 2,
          maxY: this.height / 2
        };
        break;
      case 'polygon':
        if (this.vertices.length > 0) {
          let minX = this.vertices[0].x;
          let minY = this.vertices[0].y;
          let maxX = this.vertices[0].x;
          let maxY = this.vertices[0].y;
          
          for (const vertex of this.vertices) {
            minX = Math.min(minX, vertex.x);
            minY = Math.min(minY, vertex.y);
            maxX = Math.max(maxX, vertex.x);
            maxY = Math.max(maxY, vertex.y);
          }
          
          this.bounds = { minX, minY, maxX, maxY };
        }
        break;
    }
  }
}