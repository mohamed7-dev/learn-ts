//enums can be mixed with string and numeric members
//it's not recommended to mix enums unless we realy want to take advantage of the JavaScript’s runtime.
enum BooleanLikeHeterogeneousEnum {
  No = 0,
  Yes = "YES",
}
