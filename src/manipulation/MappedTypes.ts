/*
# mapping can be used to create types based on another types.
# the syntax is similar to index signature syntax.
# mapped type is a generic type which uses a union of properyKeys (created via keyof) to iterate through keys to create types.
*/

//simple syntax
type OptionsFlags<Type> = {
  [Property in keyof Type]: boolean;
};

type Features = {
  darkMode: () => void;
  newUserProfile: () => void;
};

type FeatureOptions = OptionsFlags<Features>;

/*###############
Mapping Modifiers
#################*/

/*
# ts introduces two modifiers, readonly and ? optional.
# if we want to add the modifier prefexing with + and - if we want to remove it.
*/

//Example 1 -> remap immutable into mutable props
type createMutable<T> = {
  -readonly [Prop in keyof T]: T[Prop];
};
type LockedAccount = {
  readonly id: string;
  readonly name: string;
};

type UnlockedAccount = createMutable<LockedAccount>;

//Example 2 -> remap optional into non-optional props
type Concrete<T> = {
  [Prop in keyof T]-?: T[Prop];
};

type MaybeUser = {
  id: string;
  name?: string;
  age?: number;
};

type User = Concrete<MaybeUser>;

/*##################
Key re-mapping via as
####################*/

type MappedTypesWithNewProps<T> = {
  [Prop in keyof T as "NewKey"]: T[Prop];
};

//Example 1 -> create getters from props

type Getters<T> = {
  [Prop in keyof T as `get${Capitalize<string & Prop>}`]: () => T[Prop];
};

interface Person {
  name: string;
  age: number;
  location: string;
}

type LazyPerson = Getters<Person>;

//Example 2 -> filter out keys by producing never via conditional types
type RemoveKindField<T> = {
  [Prop in keyof T as Exclude<Prop, "kind">]: T[Prop];
};
interface Circle {
  kind: "circle";
  radius: number;
}

type KindlessCircle = RemoveKindField<Circle>;

//Example 3 -> map any type not just unions of primitive types
type EventConfig<Events extends { kind: string }> = {
  [E in Events as E["kind"]]: (event: E) => void;
};

type SquareEvent = { kind: "square"; x: number; y: number };
type CircleEvent = { kind: "circle"; radius: number };

type Config = EventConfig<SquareEvent | CircleEvent>;

//Example 4 -> if the object has Pii prop return true otherwise return false
type ExtractPII<T> = {
  [Prop in keyof T]: T[Prop] extends { pii: true } ? true : false;
};

type DBFields = {
  id: { format: "incrementing" };
  name: { type: string; pii: true };
};

type ObjectsNeedingGDPRDeletion = ExtractPII<DBFields>;
