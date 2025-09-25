export class Quadtree {
  constructor(bounds, maxObjects = 10, maxLevels = 5, level = 0) {
    this.bounds = bounds;
    this.maxObjects = maxObjects;
    this.maxLevels = maxLevels;
    this.level = level;
    this.objects = [];
    this.nodes = null;
  }

  clear() {
    this.objects = [];
    if (this.nodes) {
      for (let i = 0; i < this.nodes.length; i++) {
        if (this.nodes[i]) {
          this.nodes[i].clear();
          this.nodes[i] = null;
        }
      }
      this.nodes = null;
    }
  }

  split() {
    const subWidth = this.bounds.width / 2;
    const subHeight = this.bounds.height / 2;
    const x = this.bounds.x;
    const y = this.bounds.y;

    this.nodes = [
      new Quadtree({
        x: x + subWidth,
        y: y,
        width: subWidth,
        height: subHeight
      }, this.maxObjects, this.maxLevels, this.level + 1),
      
      new Quadtree({
        x: x,
        y: y,
        width: subWidth,
        height: subHeight
      }, this.maxObjects, this.maxLevels, this.level + 1),
      
      new Quadtree({
        x: x,
        y: y + subHeight,
        width: subWidth,
        height: subHeight
      }, this.maxObjects, this.maxLevels, this.level + 1),
      
      new Quadtree({
        x: x + subWidth,
        y: y + subHeight,
        width: subWidth,
        height: subHeight
      }, this.maxObjects, this.maxLevels, this.level + 1)
    ];
  }

  getIndex(bounds) {
    let index = -1;
    const verticalMidpoint = this.bounds.x + (this.bounds.width / 2);
    const horizontalMidpoint = this.bounds.y + (this.bounds.height / 2);

    const topQuadrant = bounds.y < horizontalMidpoint && bounds.y + bounds.height < horizontalMidpoint;
    const bottomQuadrant = bounds.y > horizontalMidpoint;

    if (bounds.x < verticalMidpoint && bounds.x + bounds.width < verticalMidpoint) {
      if (topQuadrant) {
        index = 1;
      } else if (bottomQuadrant) {
        index = 2;
      }
    } else if (bounds.x > verticalMidpoint) {
      if (topQuadrant) {
        index = 0;
      } else if (bottomQuadrant) {
        index = 3;
      }
    }

    return index;
  }

  insert(bounds) {
    if (this.nodes) {
      const index = this.getIndex(bounds);
      if (index !== -1) {
        this.nodes[index].insert(bounds);
        return;
      }
    }

    this.objects.push(bounds);

    if (this.objects.length > this.maxObjects && this.level < this.maxLevels) {
      if (!this.nodes) {
        this.split();
      }

      let i = 0;
      while (i < this.objects.length) {
        const index = this.getIndex(this.objects[i]);
        if (index !== -1) {
          this.nodes[index].insert(this.objects.splice(i, 1)[0]);
        } else {
          i++;
        }
      }
    }
  }

  retrieve(bounds) {
    const returnObjects = [...this.objects];

    if (this.nodes) {
      const index = this.getIndex(bounds);
      if (index !== -1) {
        returnObjects.push(...this.nodes[index].retrieve(bounds));
      } else {
        for (const node of this.nodes) {
          returnObjects.push(...node.retrieve(bounds));
        }
      }
    }

    return returnObjects;
  }

  getNodeCount() {
    let count = 1;
    if (this.nodes) {
      for (const node of this.nodes) {
        count += node.getNodeCount();
      }
    }
    return count;
  }
}