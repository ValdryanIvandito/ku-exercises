/*
  The difference between the rest and spread operators
  - Both use the same `...` syntax, so the difference is in the context where they are used.
  - Spread EXPANDS an iterable (array, string, etc.) or object into individual elements/properties.
    Example: const merged = [...list1, ...list2];
  - Rest COLLECTS multiple individual arguments or elements into a single array.
    Example: function sum(...nums) { ... } collects all passed arguments into `nums`.
  - Spread is used where a list of values is expected (function calls, array/object literals).
  - Rest must be the last item in a parameter list or destructuring pattern.
*/


// EXAMPLE-1: Using the rest operator to collect all arguments into an array

function sum(...nums) {
  let total = 0;

  // nums is a real array, so we can iterate over it with for...of
  for (const num of nums) {
    total += num;
  }

  return total;
}

console.log(sum(0, 1, 1, 2, 3, 5));

// =======================================================================================================
console.log("\n");
// =======================================================================================================


// EXAMPLE-2: Using a named first parameter followed by the rest operator

function firstValueAndNumbers(value, ...nums) {
  // `value` receives the first argument ("0.618")
  console.log("First Value: ", value);
  // `nums` collects all remaining arguments into an array ([0, 1, 1, 2, 3, 5])
  console.log("List of Numbers: ", nums);
}

firstValueAndNumbers("0.618", 0, 1, 1, 2, 3, 5);
