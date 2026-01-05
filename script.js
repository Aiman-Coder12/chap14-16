var studentNamesLiteral = [];
var studentNamesObject = new Array();

var fruits = ["Apple", "Banana", "Mango"];
var numbers = [10, 20, 30, 40];
var boolArray = [true, false, true];
var mixedArray = ["Aiman", 20, true, null];

var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];

document.write("<h2>Qualifications:</h2>");
for (var i = 0; i < qualifications.length; i++) {
  document.write((i + 1) + ") " + qualifications[i] + "<br>");
}

var studentNames = ["Michael", "John", "Tony"];
var studentScores = [320, 230, 480];
var totalMarks = 500;

document.write("<h2>Student Scores:</h2>");
for (var i = 0; i < studentNames.length; i++) {
  var percentage = (studentScores[i] / totalMarks) * 100;
  document.write(
    "Score of " +
      studentNames[i] +
      " is " +
      studentScores[i] +
      ". Percentage: " +
      percentage +
      "%<br>"
  );
}

var colors = ["Red", "Green", "Blue"];
document.write("<h2>Colors:</h2>" + colors + "<br>");

colors.unshift(prompt("Enter color to add at beginning:"));
document.write(colors + "<br>");

colors.push(prompt("Enter color to add at end:"));
document.write(colors + "<br>");

colors.unshift("Purple", "Orange");
document.write(colors + "<br>");

colors.shift();
document.write(colors + "<br>");

colors.pop();
document.write(colors + "<br>");

var index = +prompt("Enter index:");
var colorName = prompt("Enter color name:");
colors.splice(index, 0, colorName);
document.write(colors + "<br>");

var delIndex = +prompt("Enter index to delete:");
var delCount = +prompt("How many colors:");
colors.splice(delIndex, delCount);
document.write(colors + "<br>");

var scores = [320, 230, 480, 120];
document.write("<h2>Scores:</h2>" + scores + "<br>");

scores.sort(function (a, b) {
  return a - b;
});
document.write("Sorted Scores: " + scores + "<br>");

var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
var selectedCities = cities.slice(2, 4);

document.write("<h2>Cities:</h2>" + cities + "<br>");
document.write("Selected Cities: " + selectedCities);

var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
console.log("Cities list:", cities);
var selectedCities = cities.slice(2, 5); 
console.log("Selected cities list:", selectedCities);

var wordsArray = ["This", "is", "my", "cat"];
console.log("Array:", wordsArray);

var singleString = wordsArray.join(" ");
console.log("String:", singleString);


// FIFO example using push() and shift()

var fifoArray = [];

fifoArray.push("Keyboard");
fifoArray.push("Mouse");
fifoArray.push("Printer");
fifoArray.push("Monitor");

console.log("FIFO Array:", fifoArray);

// FiFo
var firstOut = fifoArray.shift();
console.log("First Out (Removed):", firstOut);
console.log("Remaining FIFO Array:", fifoArray);
