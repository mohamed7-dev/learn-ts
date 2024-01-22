//ts offers a utility called InstanceType<> to get the type of the class itself

class Point5 {
  createdAt: number;
  x: number;
  y: number;
  constructor(x: number, y: number) {
    this.createdAt = Date.now();
    this.x = x;
    this.y = y;
  }
}
type PointInstance = InstanceType<typeof Point5>;

function moveRight(point: PointInstance) {
  point.x += 5;
}

const point5 = new Point5(3, 4);
moveRight(point5);
point5.x; // => 8
