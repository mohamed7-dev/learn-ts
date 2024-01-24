/*################
Equality narrowing
#################*/

/*
# ts uses equality operaotors to narrow down types.
# the equality narrowing works also for literal types.
*/

function example(x: string | number, y: string | boolean) {
  //if x equal to y in value, they should be equal in type as well, that is why the type inferred as string as it is the common data type in both of them.
  if (x === y) {
    // We can now call any 'string' method on 'x' or 'y'.
    x.toUpperCase(); //type: string

    y.toLowerCase();
  } else {
    console.log(x); //type: string | number

    console.log(y);
  }
}

/*
  # when using loose equality, checking for null values will not only check for nullish values but also for undefined values and this also applies to the == undefined.
  */

interface Container {
  value: number | null | undefined;
}

function multiplyValue(container: Container, factor: number) {
  // Remove both 'null' and 'undefined' from the type.
  if (container.value != null) {
    console.log(container.value);

    // Now we can safely multiply 'container.value'.
    container.value *= factor;
  }
}
