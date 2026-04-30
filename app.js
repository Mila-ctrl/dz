// function getEvenNumbers(numbers) {
//     return numbers.filter(num => num % 2 === 0);
// }
// console.log(getEvenNumbers([1, 2, 3, 4, 5, 6])); 

//2.
// const names = ["ali", "bob", "john"];
// const upperNames = names.map(name => name.toUpperCase());
// console.log(upperNames); 

//3.
// const user = ["Ali", 18];
// function formatUser(userData) {
//     const [name, age] = userData;
//     return `${name} is ${age}`;
// }
// console.log(formatUser(user)); 

//4.
// const points = [
//     [3, 4],
//     [10, 10],
//     [0, 5]
// ];
// function getDistance(point) {
//     const [x, y] = point;
//     return Math.sqrt(x ** 2 + y ** 2);
// }
// const distances = points.map(getDistance)
// console.log(getDistance([3, 4])); 
// console.log(distances); 

//5.
// function printId(id) {
//     if (typeof id === "string") {
//         console.log(id.toUpperCase());
//     } else if (typeof id === "number") {
//         console.log(id * 2);
//     } else {
//         console.log("Unknown type");
//     }
// }
// printId("abc"); 
// printId(50);    