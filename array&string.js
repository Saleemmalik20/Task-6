// LEVEL 1 – Array Methods Tasks

// Task 1 – forEach()

// Using array: ["Arun", "Bala", "Charan", "David"]

// Print:
// 1 - Arun
// 2 - Bala
// 3 - Charan
// 4 - David


let names = ["Arun", "Bala", "Charan", "David"];
names.forEach((currentElement,index,totalArray)=>{

    // printing names
    console.log(currentElement);  
       
})


// Task 2 – map()

// Numbers: [2, 4, 6, 8]

// Create new array with square values.
// Expected Output: [4, 16, 36, 64]


let numbers = [2, 4, 6, 8];

let squareNum = numbers.map((c,i,t)=>{

    return c*c;                         // Givening condition for square 
})

console.log("Square of the Array:", squareNum);             // Printing the Square value of array


// Task 3 – filter()

// Products:
// Mobile - 15000
// Laptop - 60000
// Keyboard - 1000
// Monitor - 12000
// Get products whose price > 10000.


let products = [
         {name1 :"Mobile" , price :15000},
         {name1 :"Laptop",  price :60000},
         {name1 :"Keyboard",price :1000},
         {name1 :"Monitor", price :12000}

]

let price = products.filter((c,i,t)=>{

    return c.price>10000;                   // providing filter price > 10000;
})

console.log(price);             // Print the value greater than 10000;


// Task 4 – find()

// Products:
// Mobile - 15000
// Laptop - 60000
// Keyboard - 1000
// Monitor - 12000

// Using same products array,
// Find first product whose price > 10000.


let products = [
         {name1 :"Mobile" , price :15000},
         {name1 :"Laptop",  price :60000},
         {name1 :"Keyboard",price :1000},
         {name1 :"Monitor", price :12000}

]

let firstProduct = products.find((c,i,t)=>{

    return c.price>10000;
})

console.log("First Product price greater than 10000 is :", firstProduct);

// Task 5 – reduce()


// Marks: [80, 75, 90, 60]

// Calculate total marks.
// Calculate average marks.


let marks = [80,75,90,60];
console.log(marks);


let totalMark = marks.reduce((accumulator,c,i,t)=>{

    return(accumulator + c);                    // accumulator  value initialization value is 0
},0)

console.log(totalMark);                         // print the total value in the array.

let averageMark = (totalMark / marks.length);
console.log(averageMark);                       // Print the averageMark in the array.




// Task 6 – some()

// Ages: [12, 15, 17, 22]
// Check if any person is above 18.


let age =[12, 15, 17, 22];

let major = age.some((c,i,t)=>{

    return c>18;                        // Checking if any person is above 18

})
 console.log(major);                    // Printing True because age is greater than 18.
 


 // Task 7 – every()

// Scores: [60, 70, 80, 90]
// Check if all students passed (pass mark = 35).


let score = [60,70,80,90];

let passMark = score.every((c,i,t)=>{

    return c>=35;                                  // Checking marks >=35
})

console.log(passMark);                  // Printing passMark is "True".


// Task 8 – sort()

// Prices: [200, 40, 1000, 5, 75]
// Sort ascending.
// Sort descending.


let price = [200,40,1000,5,75];

let ascSort = price.sort((a,b)=>{

    return a-b;
})

console.log(ascSort);                      // Printing the ascending order of array.


let desSort = price.sort((a,b)=>{
    
    return b-a;
})

console.log(desSort);                       // printing the Descending order of array.



// LEVEL 2 – String Method Tasks


// Task 9 – Capitalize First Letter

// Name: "naveen"
// Convert to: Naveen
// (Use only slice + toUpperCase)


let name1 = "naveen";

let slice = name1.slice(0,1);                       // using slice to cut "n" from string
console.log(slice);

let slice1 = name1.slice(1,11);                    // Cutting the reamining "aveen" from string.
console.log(slice1);


let upperCase = slice.toUpperCase();                // Converting "n" to uppper case
console.log(upperCase);                             // Printing N

console.log("Using concatenation Method:",upperCase + slice1);      // Printing "Naveen"


// Task 10 – Count Letter

// Text: "javascript"

// Count how many times letter "a" appears.
// (Use split)


let text = "javascript";

let split = text.split("");                     // converting string into array.
console.log(split);

let count = text.split("a").length - 1;
console.log("A Appears :",count, "times");


// Task 11 – Clean Input

// User Input: " Hello World "
// Remove extra spaces.
// Convert to uppercase.


let input = " Hello World ";

let trim = input.trim();                        // Trimming the space in string
console.log(trim);                  


let upperCase = trim.toUpperCase();             // Converting to uppercase
console.log(upperCase);

// Task 12 – Replace & Check


// Sentence: "I love python"

// Replace python with javascript.
// Check if sentence starts with "I".
// Check if sentence ends with "javascript".


let sentence = "I love python";

let replace = sentence.replace("python","Developer");               // Changing to "Developer"
console.log(replace);

let startWith = sentence.startsWith("I");                       // Checking if starts with "I"
console.log(startWith);


let endWith = sentence.endsWith("javascript");              // Checking if ends with "javascript".
console.log(endWith);


// BONUS – Real World Challenge (Employee Salary System)


// Employees:
// A - 25000
// B - 40000
// C - 15000
// D - 60000


// 1. Get employees salary > 30000.
// 2. Find first employee salary > 30000.
// 3. Calculate total salary.
// 4. Check if any employee salary < 20000.
// 5. Check if all employees salary > 10000.


let employees = [
    { name1: "A", salary :25000},
    { name1: "B", salary :40000},
    { name1: "C", salary :15000},
    { name1: "D", salary :60000}
];

console.log(employees);


// 1. Get employees salary > 30000.

let filterSal = employees.filter((c,i,t)=>{

    return c.salary > 30000;
})

console.log(filterSal);             // Print all the salary > 30000.


// 2. Find first employee salary > 30000.

let findSal = employees.find((c,i,t)=>{

    return c.salary >30000;
})

console.log(findSal);                   // Print the first value for getting salary >30000.


// 3. Calculate total salary.

let totalSal = employees.reduce((accumulator,c,i,t)=>{

     return (accumulator + c.salary);

},0)


console.log(totalSal);                          // Print the total value of salary field.


// 4. Check if any employee salary < 20000.

let empSal = employees.some((c,i,t)=>{

    return c.salary < 20000;
})

console.log(empSal);                            // Print the salary value true.



// 5. Check if all employees salary > 10000.

let salGreater = employees.every((c,i,t)=>{

     return c.salary > 10000;

})


console.log(salGreater);                        // Print "true" value.
