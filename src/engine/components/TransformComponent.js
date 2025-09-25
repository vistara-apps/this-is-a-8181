export class TransformComponent {
  constructor(x = 0, y = 0, rotation = 0) {
    this.x = x;
    this.y = y;
    this.rotation = rotation;
    this.prevX = x;
    this.prevY = y;
  }

  setPosition(x, y) {
    this.prevX = this.x;
    this.prevY = this.y;
    this.x = x;
    this.y = y;
  }

  translate(dx, dy) {
    this.setPosition(this.x + dx, this.y + dy);
  }

  rotate(angle) {
    this.rotation += angle;
  }
}