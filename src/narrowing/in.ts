/*###################
in operator narrowing
###################*/

/*
# in operator is used to check if an object or its prototype chain has a specific property.
# ts uses in operator to narrow down types.
*/

type Fish = { swim: () => void };
type Bird = { fly: () => void };

function move(animal: Fish | Bird) {
  if ("swim" in animal) {
    return animal.swim();
  }

  return animal.fly();
}

/*
# optional props will exist on both sides of narrowing
*/

type Human = { swim?: () => void; fly?: () => void };

function moveHuman(animal: Fish | Bird | Human) {
  if ("swim" in animal) {
    animal;
  } else {
    animal;
  }
}
