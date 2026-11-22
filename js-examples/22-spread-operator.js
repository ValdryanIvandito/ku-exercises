// EXAMPLE-1: Merge two arrays using the spread operator

const list1 = [1, 2, 3];
const list2 = [4, 5, 6];

// Using Array.prototype.concat()
const mergeList1 = list1.concat(list2);
console.log(mergeList1);

// Using the spread operator: expands each array into individual elements
const mergeList2 = [...list1, ...list2];
console.log(mergeList2);

// Note: concat() is slightly better performance, but the spread operator is more readable and easier to use.

// =======================================================================================================
console.log("\n");
// =======================================================================================================

// EXAMPLE-2: Copy an array using the spread operator

const list = [3, 5, 7];
console.log("Original List: ", list);

// Using Array.prototype.slice() to create a shallow copy
const copyOfList1 = list.slice();

copyOfList1.push(77);
console.log("Copy of List1: ", copyOfList1);

// Using the spread operator: creates a new array with the same elements
const copyOfList2 = [...list];

copyOfList2.push(88);
console.log("Copy of List2: ", copyOfList2);

// Note: slice() is slightly better performance, but the spread operator is more readable and easier to use.

// =======================================================================================================
console.log("\n");
// =======================================================================================================

// EXAMPLE-3: Copy and extend an object using the spread operator

const person = {
  firstName: "John",
  lastName: "Doe",
};

/*
  The spread copies all enumerable properties of person into the new object.
  Properties placed after the spread override any earlier ones with the same key.
*/

const bankAccount = {
  id: crypto.randomUUID(),
  ...person,
  balance: 10000,
};

console.log(bankAccount);
