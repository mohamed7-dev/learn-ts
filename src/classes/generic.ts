//classes are the same as interfaces, they can have type parameters which are inferred when the class instantiated.
class Box3<Type> {
  contents: Type;
  constructor(value: Type) {
    this.contents = value;
  }
}

const b3 = new Box3("hello!");

//static members can not refer to the type params.
class Box4<Type> {
  static defaultValue: Type;
}

//why?

/*#####################
Class Types in Generics
#####################*/

//when creating factory function in ts using generics we have to type annotate the class with its constructor function type.
function create<Type>(c: { new (): Type }): Type {
  return new c();
}

//this is useful if we need to constraint the constructor function and the instance side of the class type
class BeeKeeper {
  hasMask: boolean = true;
}

class ZooKeeper {
  nametag: string = "Mikle";
}

class Animal1 {
  numLegs: number = 4;
}

class Bee extends Animal1 {
  numLegs = 6;
  keeper: BeeKeeper = new BeeKeeper();
}

class Lion extends Animal1 {
  keeper: ZooKeeper = new ZooKeeper();
}
//param c must be of type Animal1 or one of its subclasses whoose prototype chain has the Animal1 property
function createInstance<A extends Animal1>(c: new () => A): A {
  return new c();
}

createInstance(Lion).keeper.nametag;
createInstance(Bee).keeper.hasMask;
createInstance(Animal1);
