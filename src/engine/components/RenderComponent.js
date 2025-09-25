export class RenderComponent {
  constructor(fillColor = '#ffffff', strokeColor = '#ffffff', lineWidth = 1) {
    this.fillColor = fillColor;
    this.strokeColor = strokeColor;
    this.lineWidth = lineWidth;
    this.visible = true;
  }

  setColors(fillColor, strokeColor) {
    this.fillColor = fillColor;
    this.strokeColor = strokeColor;
  }
}