/*
# ts uses the same js template literal syntax.
*/

//when used with literal types, the template literal will produce a new string literal from concatenating the content.
type Hello = "hello";
type HelloWorld = `${Hello} world.`;

//when union types is used in the interploated position, the type is a set of every possible string literal
type EmailLocaleIDs = "welcome_email" | "email_heading";
type FooterLocaleIDs = "footer_title" | "footer_sendoff";

type AllLocaleIDs = `${EmailLocaleIDs | FooterLocaleIDs}_id`;

//For each interpolated position in the template literal, the unions are cross multiplied:
type AllLocaleIDs1 = `${EmailLocaleIDs | FooterLocaleIDs}_id`;
type Lang = "en" | "ja" | "pt";

type LocaleMessageIDs = `${Lang}_${AllLocaleIDs}`;

/*####################
String Unions in Types
######################*/

//the power of the template literal types when using it to define new string based on info inside the type.

//Example 1 -> add a function called on() to each object returned from a function called makeWatchedObject().

//the first param of the on(eventName) function should be [attributeInThePassedObject + "Changed"]
//the second param of the on(eventName,callback) function should be passed the newValue of the type associated with the name and returns void.

//naive type expression would be
type OnFunc = {
  on(eventName: string, callback: (newValue: any) => void): void;
};
//the problem here, ts can check if the eventName has the changed added at the end or not.

//we could make it more robust by extending the power of template literal types

type PropEventSource<T> = {
  on(
    eventName: `${string & keyof T}Changed`,
    callback: (neValue: any) => void
  ): void;
};

declare function makeWatchedObject<Type>(
  obj: Type
): Type & PropEventSource<Type>;

const person = makeWatchedObject({
  firstName: "Saoirse",
  lastName: "Ronan",
  age: 26,
});

person.on("firstNameChanged", () => {});
person.on("firstName", () => {});
person.on("frstNameChanged", () => {});

/*##############################
Inference with Template Literals
###############################*/

//in the prev example the callback has a param of any data type

type PropEventSource1<Type> = {
  on<Key extends string & keyof Type>(
    eventName: `${Key}Changed`,
    callback: (newValue: Type[Key]) => void
  ): void;
};

declare function makeWatchedObject1<Type>(
  obj: Type
): Type & PropEventSource1<Type>;

const person1 = makeWatchedObject1({
  firstName: "Saoirse",
  lastName: "Ronan",
  age: 26,
});

person1.on("firstNameChanged", (newName) => {
  console.log(`new name is ${newName.toUpperCase()}`);
});

person1.on("ageChanged", (newAge) => {
  if (newAge < 0) {
    console.warn("warning! negative age");
  }
});

/*Notes
1- in the prev example, we made on() a generic method.
2- when use calls with string "firstNameChanged", ts will try to infer the right type for the <key>.
3- to do that, ts will match the key against the content before changed and infer the string "firstName".
4- once ts figures that out, on() method can fetch the type of firstName on the original object.
5- then it annotate the type with string.
*/

/*#################################
Intrinsic String Manipulation Types
##################################*/

//Uppercase<StringType>
type Greeting = "Hello, world";
type ShoutyGreeting = Uppercase<Greeting>;

type ASCIICacheKey<Str extends string> = `ID-${Uppercase<Str>}`;
type MainID = ASCIICacheKey<"my_app">;

//Lowercase<StringType>
type Greeting1 = "Hello, world";
type QuietGreeting = Lowercase<Greeting>;

type ASCIICacheKey1<Str extends string> = `id-${Lowercase<Str>}`;
type MainID1 = ASCIICacheKey1<"MY_APP">;

//Capitalize<StringType>
type LowercaseGreeting = "hello, world";
type Greeting2 = Capitalize<LowercaseGreeting>;

//Uncapitalize<StringType>
type UppercaseGreeting = "HELLO WORLD";
type UncomfortableGreeting = Uncapitalize<UppercaseGreeting>;
