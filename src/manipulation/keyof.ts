/*
# keyof operator can be used to return a union type of literal types representing keys of an object.
*/
type Point = { x: number; y: number };
type Keys = keyof Point; //type: "x" | "y"

//if the object has an index signature, keyof will return the type of this index.
type Arrayish = { [key: number]: unknown };
type A = keyof Arrayish; //type: number

//if the index is of type string, keyof will return string | number, as in js keys are coerced to strings.
type Mappish = { [key: string]: boolean };
type M = keyof Mappish; //type: string | number
