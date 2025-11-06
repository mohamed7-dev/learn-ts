/*####################
Narrowing & type guard
####################*/

/*
# ts overlays type analysis on js runtime control flow like if/else - ternaies - loops - truthiness check.
# for instance, within if/else we use typeof operator, ts understands that this is a type guard.
# the process of refining types to more specific ones is called narrowing.
*/

// this is called control flow analysis
function padLeft(padding: number | string, input: string) {
  if (typeof padding === "number") {
    return " ".repeat(padding) + input; //type: number
  }
  return padding + input; //type: string
}
