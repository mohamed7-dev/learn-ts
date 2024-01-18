/*
# objects in js are the fundemental way of grouping and passing around data.
# object types can be defined as anonymous, type alias or interface
*/

//anonymous
function greet(person: { name: string; age: number }) {
    return "Hello " + person.name;
}

//type alias
type Person = {
    name: string;
    age: number
}
function greet(person: Person) {
    return "Hello " + person.name;
}

//interface  -> it is preferred in the context of OOP
interface IPerson {
    name: string,
    age: number
}

function greet(person: IPerson) {
    return "Hello " + person.name;
}