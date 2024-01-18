/*#######
Property Modifiers
########*/

/*
# optional props
*/

//optional props has a possible undefined value which needs to be handled
interface PaintOptions {
    shape: string;
    xPos?: number;
    yPos?: number;
}

function paintShape(opts: PaintOptions) {
    // ...
}

paintShape({ shape: "circle" });
paintShape({ shape: "circle", xPos: 100 });
paintShape({ shape: "circle", xPos: 100, yPos: 100 });

//in ts, if null checking is set to true, we need to handle the case of undefined
function paintShape2(opts: PaintOptions) {
    let xPos = opts.xPos === undefined ? 0 : opts.xPos;
    let yPos = opts.yPos === undefined ? 0 : opts.yPos;
    // ...
}
//or provide a default value
function paintShape3({ shape, xPos = 0, yPos = 0 }: PaintOptions) {
    console.log("x coordinate at", xPos);
    console.log("y coordinate at", yPos);
    // ...
}

/*
# readonly Props
*/

/*
# readonly does not have any impact during runtime, but it alarms the developer that this prop is immutable on type checking level.
*/

interface SomeType {
    readonly prop: string;
}

function doSomething(obj: SomeType) {
    // We can read from 'obj.prop'.
    console.log(`prop has the value '${obj.prop}'.`);
    // But we can't re-assign it.
    obj.prop = "hello";
}

//readonly modifier in ts does not imply the meaning of "the internal content is immutable", but it only checks on the surface, It just means the property itself can’t be re-written to.

interface Home {
    readonly resident: { name: string; age: number };
}

function visitForBirthday(home: Home) {
    // We can read and update properties from 'home.resident'.
    console.log(`Happy birthday ${home.resident.name}!`);
    home.resident.age++; //ts does not check the internal content accessibility
}

function evict(home: Home) {
    // But we can't write to the 'resident' property itself on a 'Home'.
    home.resident = {
        name: "Victor the Evictor",
        age: 42,
    };
}

// TypeScript doesn’t factor in whether properties on two types are readonly when checking whether those types are compatible, so readonly properties can also change via aliasing.

interface ReadonlyPerson {
    readonly name: string;
    readonly age: number;
}

let writablePerson: Person = {
    name: "Person McPersonface",
    age: 42,
};

const readonlyPerson: ReadonlyPerson = writablePerson;

console.log(readonlyPerson.age++);
console.log(readonlyPerson.age); //42
writablePerson.age++;
console.log(readonlyPerson.age); //43


/*
# Index Signatures
*/

/*
# index signature is useful when we do not have any idea about the keys of the props, but we know the shape of the values.
# index signatures can be of type string, number, symbol, template string or a union type.
*/
interface StringArray {
    [index: number]: string;
}

const myArray: StringArray = ["ahmed", "ali"];
const secondItem = myArray[1]

//index signatures enforces all props to return the same type defined on the return type of the index.
interface NumberDictionary {
    [index: string]: number;
    length: number;
    name: string;
}

//union type can solve this problem
interface NumberOrStringDictionary {
    [index: string]: number | string;
    length: number;
    name: string;
}

//index signatures can be readonly props
interface ReadonlyStringArray {
    readonly [index: number]: string;
}