"use strict";
//ts offers a utility called InstanceType<> to get the type of the class itself
class Point5 {
    constructor(x, y) {
        this.createdAt = Date.now();
        this.x = x;
        this.y = y;
    }
}
function moveRight(point) {
    point.x += 5;
}
const point5 = new Point5(3, 4);
moveRight(point5);
point5.x; // => 8
