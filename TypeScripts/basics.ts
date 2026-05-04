let number: number = 5;
let name3: string = "Vivek";

if (number > 0) {
    console.log("Number is Positive");
} else if (number < 0) {
    console.log("Number is Negative");
} else {
    console.log("Number is Zero");
}

console.log("For Loop:");
for (let i: number = 1; i <= 5; i++) {
    console.log("i =", i);
}


console.log("While Loop:");
let count: number = 1;
while (count <= 3) {
    console.log("count =", count);
    count++;
}


console.log("Do While Loop:");
let x: number = 1;
do {
    console.log("x =", x);
    x++;
} while (x <= 2);

// Switch Case
let day: number = 2;

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    default:
        console.log("Invalid Day");
}