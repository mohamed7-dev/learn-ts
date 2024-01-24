/*##########
Never type
############*/

/*
# when narrowing, reducing the options of a union to the level where there is nothing left, the type will be never to represent the state that shouldn't exist.
# never type is assiganable to any type but no type is assignable to never (except never itself).
# using with never with narrowing is useful in checking exhaustive checking in switch statments.
*/

//when assigning the shape variable to never, no error will be emerged if all cases are handled.
function getArea3(shape: Shape) {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.sideLength ** 2;
    default:
      const _exhaustiveCheck: never = shape;
      return _exhaustiveCheck;
  }
}

//but this will throw an error
interface Triangle {
  kind: "triangle";
  sideLength: number;
}

type Shape2 = Circle | Square | Triangle;
function getArea4(shape: Shape2) {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.sideLength ** 2;
    default:
      const _exhaustiveCheck: never = shape;
      return _exhaustiveCheck;
  }
}
