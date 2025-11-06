/*
Extending Types
*/

//extending types is useful when we have an interface that we want to create a more specfic version of it.
interface BasicAddress {
  name?: string;
  street: string;
  city: string;
  country: string;
  postalCode: string;
}

interface AddressWithUnit extends BasicAddress {
  unit: string;
}

//interfaces can extend more than interface

interface IColorful {
  color: string;
}

interface ICircle {
  radius: number;
}

interface IColorfulCircle extends IColorful, ICircle {}

const cc1: IColorfulCircle = {
  color: "red",
  radius: 42,
};

/*
Intersection Types
*/

//intersection operator & is used to combine existing types.

type ColorFulCircle = IColorful & ICircle;

//the difference between the interface & the intersection:
/*
# interface -> when extending an interface with the same prop, it will throw an error.
# intersection -> when extending a type with the same prop, it will merge them, this could result in unexpected behavior.
*/

// Interface Extension
interface IPerson {
  getPermission: () => string;
}

interface Staff extends IPerson {
  getPermission: () => string[];
}

// Intersection
type Person1 = {
  getPermission: (id: string) => string;
};

type Staff1 = Person1 & {
  getPermission: (id: string[]) => string[];
};
//both getPermission are merged so we need to use typeof operator to narrow down the param type.
const AdminStaff: Staff1 = {
  getPermission: (id: string | string[]) => {
    return (typeof id === "string" ? "admin" : ["admin"]) as string[] & string;
  },
};

//intersection could result in an unexpected types
type Person2 = {
  name: string;
};

type Staff2 = Person2 & {
  name: number;
};
// In the example below, the name property for the extended type Staff becomes never,
// since it can’t be both string and number at the same time:
const Harry: Staff2 = { name: "Harry" };
