"use strict";
/*###################
in operator narrowing
###################*/
function move(animal) {
    if ("swim" in animal) {
        return animal.swim();
    }
    return animal.fly();
}
function moveHuman(animal) {
    if ("swim" in animal) {
        animal;
    }
    else {
        animal;
    }
}
