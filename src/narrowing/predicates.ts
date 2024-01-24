/*#######################
Type predicates narrowing
#######################*/

/*
# type predicates is useful when we need full control over how types change throughout the code.
# syntax -> <parameter> is <type>
*/

//use defined type guard
function isFish(pet: Fish | Bird): pet is Fish {
  return (pet as Fish).swim !== undefined;
}

let pet = getSmallPet();
//everytime isFish is used, ts will narrow down the type of the variable to the predifned type predication.
if (isFish(pet)) {
  pet.swim();
} else {
  pet.fly();
}

//use isFish to filter an array
const zoo: (Fish | Bird)[] = [getSmallPet(), getSmallPet(), getSmallPet()];
const underWater1: Fish[] = zoo.filter(isFish);
// or, equivalently
const underWater2: Fish[] = zoo.filter(isFish) as Fish[];

// The predicate may need repeating for more complex examples
const underWater3: Fish[] = zoo.filter((pet): pet is Fish => {
  if (pet.name === "sharkey") return false;
  return isFish(pet);
});
