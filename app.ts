// let userName:string = 'Alan';
//auto and manualy
// userName = 'John';
// const age = 15;

//1.
// function getEvenNumbers(numbers: number[]): number[] {
//     return numbers.filter(num => num % 2 === 0);
// }
// console.log(getEvenNumbers([1, 2, 3, 4, 5, 6])); 

//2.
// const names: string[] = ["ali", "bob", "john"];
// const upperNames: string[] = names.map((name: string): string => name.toUpperCase());
// console.log(upperNames); 

//3.
// const user: [string, number] = ["Ali", 18];
// function formatUser(userData: [string, number]): string {
//     const [name, age] = userData;
//     return `${name} is ${age}`;
// }
// console.log(formatUser(user)); 

//4.
// const points: [number, number][] = [
//     [3, 4],
//     [10, 10],
//     [0, 5]
// ];
// function getDistances(allPoints: [number, number][]): number[] {
//     return allPoints.map(([x, y]) => {
//         return Math.sqrt(x ** 2 + y ** 2);
//     });
// }
// function getDistance(point: [number, number]): number {
//     return Math.sqrt(point[0] ** 2 + point[1] ** 2);
// }
// console.log(getDistance([3, 4]));
