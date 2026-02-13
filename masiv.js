// 1. 
let arr1 = [1, 2];
arr1.push(3);
console.log('Задание 1:', arr1); // [1, 2, 3]

// 2. 
let arr2 = ["a", "b", "c"];
let removedElement = arr2.pop();
console.log('Задание 2 - удаленный элемент:', removedElement); // "c"
console.log('Задание 2 - массив после удаления:', arr2); // ["a", "b"]

// 3. 
let arr3 = [10, 20, 30, 40];
let hasHundred = arr3.includes(100);
console.log('Задание 3:', hasHundred); // false

// 4. 
let arr4 = [5, 10, 15, 20, 25];
let subArray = arr4.slice(1, 4);
console.log('Задание 4:', subArray); // [10, 15, 20]

// 5. 
let arr5 = [1, 2, 3, 4];
arr5.splice(1, 2, "X", "Y");
console.log('Задание 5:', arr5); // [1, "X", "Y", 4]

// 6.
let arr6 = [2, 4, 6];
let multiplied = arr6.map(function(item) {
  return item * 10;
});
console.log('Задание 6:', multiplied); // [20, 40, 60]

// 7. 
let arr7 = [1, 2, 3, 4, 5, 6];
let evenNumbers = arr7.filter(function(item) {
  return item % 2 === 0; // проверка на четность
});
console.log('Задание 7:', evenNumbers); // [2, 4, 6]

// 8. 
let arr8 = [10, 20, 30, 40];
let sum = arr8.reduce(function(acc, item) {
  return acc + item;
}, 0);
console.log('Задание 8:', sum); // 100

// 9. 
let users = [
  {id: 1, name: "Anna"},
  {id: 2, name: "Ivan"},
  {id: 3, name: "Olga"}
];
let ivan = users.find(function(user) {
  return user.name === "Ivan";
});
console.log('Задание 9:', ivan); // {id: 2, name: "Ivan"}

// 10. С
let arr10 = [100, 5, 20, 15];
arr10.sort(function(a, b) {
  return a - b; 
});
console.log('Задание 10:', arr10); // [5, 15, 20, 100]