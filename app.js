// chap 10-11 User Input & Conditional Statement | JAVASCRIPT


// 1.
var usercity = prompt("enter your city").toLowerCase();
if(usercity=== "karachi"){
    console.log("“Welcome to city of lights” ")
}

// 2.
var usergender= prompt("enter your gender");
if(usergender >= "male"){
    console.log("“Good Morning Sir.” ")
}
else if(usergender >= "female"){
         console.log("Good Morning Ma’am.");
}


// 3.
 var   signalcolor = prompt("enter your traffic signal color").toLowerCase();

 if(signalcolor == "red"){
     console.log("Must Stop");
 }
 else if(signalcolor == "yellow"){
         console.log("Ready to move");
 }
 else if(signalcolor == "green") {
         console.log("Move now");
 }

//  4.
var fuel = prompt("Enter remaining fuel in car (in litres):");

if (fuel < 0.25) {
  console.log("Please refill the fuel in your car");
} 
else {
  console.log("You have enough fuel");
 }
  

//  5.
// a.
 var a = 4; 

if (++a === 5){ 
alert("given condition for variable a is true"); 
} 

// b.
 var b = 82; 
if (b++ === 83){ 
alert("given condition for variable b is true"); 
} 

// c.
 var c = 12; 
if (c++ === 13){ 
alert("condition 1 is true"); 
} 
if (c === 13){ 
alert("condition 2 is true"); 
} 
if (++c < 14){ 
alert("condition 3 is true"); 
} 
if(c === 14){ 
alert("condition 4 is true"); 
} 

// d.
 var materialCost = 20000; 
var laborCost = 2000; 
var totalCost = materialCost + laborCost; 
if (totalCost === laborCost + materialCost){ 
alert("The cost equals"); 
} 

// e. 
if (true){ 
alert("True"); 
} 
if (false){ 
alert("False"); 
} 


// f.
 if("car" < "cat"){ 
alert("car is smaller than cat");
}


// 6.
var sub1 = +prompt("Enter marks of Subject 1 (out of 100):");
var sub2 = +prompt("Enter marks of Subject 2 (out of 100):");
var sub3 = +prompt("Enter marks of Subject 3 (out of 100):");
var totalMarks = +prompt("Enter total marks (e.g. 300):");

var obtained = sub1 + sub2 + sub3;

var percentage = (obtained / totalMarks) * 100;

var grade;

if (percentage >= 80) {
  grade = "A-one";
  remarks="excellent";
} 
else if (percentage >= 70) {
  grade = "A";
    remarks="good";

} 
else if (percentage >= 60) {
  grade = "B";
    remarks="you need to improve";

} 
else {
      grade = "Fail";
        remarks="sorry";
}


  document.write("<h3>Total Marks: " + totalMarks + "</h3>");
  document.write("<h3>Marks Obtained: " + obtained + "</h3>");
  document.write("<h3>Percentage: " + percentage.toFixed(2) + "%</h3>");
  document.write("<h3>Grade: " + grade + "</h3>");
  document.write("<h3>Remarks: " + remarks + "</h3>");


//   7.
var secretnumber = 6

var guess = +prompt("Guess the secret number(between 1 to 10)");


if (guess === secretnumber){
     document.write("“Bingo! Correct answer”.");
 }
 else if(guess + 1 === secretnumber ){
         document.write("“Close enough to the correct answer”.");
 }


//  8.
var num = +prompt("enter a number");


if (num % 3 === 0){
     document.write("<h3>" + num + " is divisible by 3 </h3>");
 }
 else{
         document.write("<h3>" + num + " is not divisible by 3 </h3>");
 }


//  9.
var num = +prompt("Enter a number:");

if (num % 2 === 0) {
  document.write("<h3>" + num + " is Even</h3>");
} 
else {
  document.write("<h3>" + num + " is Odd</h3>");
}


// 10: 
var T = +prompt("Enter today’s temperature:");

if (T > 40) {
  document.write("<h3>It is too hot outside.</h3>");
} 
else if (T > 30) {
  document.write("<h3>The Weather today is Normal.</h3>");
} 
else if (T > 20) {
  document.write("<h3>Today’s Weather is cool.</h3>");
} 
else if (T > 10) {
  document.write("<h3>OMG! Today’s weather is so Cool.</h3>");
}


// 11.
var firstNum = +prompt("Enter first number:");
var secondNum = +prompt("Enter second number:");
var operation = prompt("Enter operation (+, -, *, /, %):");

var result;

if (operation === "+") {
  result = firstNum + secondNum;
} 
else if (operation === "-") {
  result = firstNum - secondNum;
} 
else if (operation === "*") {
  result = firstNum * secondNum;
} 
else if (operation === "/") {
  result = firstNum / secondNum;
} 
else if (operation === "%") {
  result = firstNum % secondNum;
} 
else {
  result = "Invalid Operation!";
}

document.write("<h3>Result: " + result + "</h3>");


// chap 12-13 IF…ELSE & ELSE IF STATEMENT, TESTING SET OF CONDITION | JAVASCRIPT 

// 1.
var input = prompt("Enter a character, number, or string:");

var charCode = input.charCodeAt(0);

if (!isNaN(input)) {
  document.write("<h3>" + input + " is a Number</h3>");
}
else if (charCode >= 65 && charCode <= 90) {
  document.write("<h3>" + input + " is an Uppercase Letter</h3>");
}
else if (charCode >= 97 && charCode <= 122) {
  document.write("<h3>" + input + " is a Lowercase Letter</h3>");
}
else {
  document.write("<h3>" + input + " is something else</h3>");
}

// 2.
var num1 = parseInt(prompt("Enter first integer:"));
var num2 = parseInt(prompt("Enter second integer:"));

if (num1 > num2) {
  document.write("<h3>" + num1 + " is larger than " + num2 + "</h3>");
}
else if (num2 > num1) {
  document.write("<h3>" + num2 + " is larger than " + num1 + "</h3>");
}
else {
  document.write("<h3>Both numbers are equal: " + num1 + " = " + num2 + "</h3>");
}


// 3.
var num = parseFloat(prompt("Enter a number:"));

if (num > 0) {
  document.write("<h3>" + num + " is Positive</h3>");
}
else if (num < 0) {
  document.write("<h3>" + num + " is Negative</h3>");
}
else {
  document.write("<h3>The number is Zero</h3>");
}


// 4.
var char = prompt("Enter a single character:");

char = char.toLowerCase();

if (char.length === 1) {
  var isVowel = (char === "a" || char === "e" || char === "i" || char === "o" || char === "u");
  document.write("<h3>Is vowel? " + isVowel + "</h3>");
} 
else {
  document.write("<h3>Please enter only one character!</h3>");
}

// 5.
var correctPassword = "12345"; 

var userPassword = prompt("Enter your password:");

if (!userPassword) {
  document.write("<h3>Please enter your password</h3>");
}
else if (userPassword === correctPassword) {
  document.write("<h3>Correct! The password you entered matches the original password </h3>");
}
else {
  document.write("<h3>Incorrect password </h3>");
}

// 6.
var greeting;
var hour = 13;

if (hour < 18) {
  greeting = "Good day";
} else {
  greeting = "Good evening";
}

console.log(greeting); 



// 7.
 var time = +prompt("Enter time in 24-hour clock format (e.g., 1900):");

if (time >= 0 && time < 1200) {
      document.write("Good Morning! (" + time + " hrs)");
} 

else if (time >= 1200 && time < 1700) {
      document.write("Good Afternoon! (" + time + " hrs)");
} 

 else if (time >= 1700 && time < 2100) {
      document.write("Good Evening! (" + time + " hrs)");
} 

else if (time >= 2100 && time <= 2359) {
      document.write("Good Night! (" + time + " hrs)");
} 

else {
      document.write("Invalid time entered!");
}
