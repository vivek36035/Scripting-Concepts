var number = 5;
var name3 = "Vivek";
if (number > 0) {
    console.log("Number is Positive");
}
else if (number < 0) {
    console.log("Number is Negative");
}
else {
    console.log("Number is Zero");
}
console.log("For Loop:");
for (var i = 1; i <= 5; i++) {
    console.log("i =", i);
}
console.log("While Loop:");
var count = 1;
while (count <= 3) {
    console.log("count =", count);
    count++;
}
console.log("Do While Loop:");
var x = 1;
do {
    console.log("x =", x);
    x++;
} while (x <= 2);
// Switch Case
var day = 2;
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
