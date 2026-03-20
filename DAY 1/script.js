console.log("javascript connected");
let city = "Delhi";
const country = "india";
let name = "Aditi";   
let age = 21;
let isStudent = true;
let value = null;
let x = 10; 
let temp = 23;
if (temp >30){
    console.log("hot");
}else if(temp <30 && temp >15){
    console.log("Warm");
}else {
    console.log("cold");
};
let students = (name, age) => {console.log(`My name is ${name} and I am ${age} years old.`)
};
students("prerana" , 29);
let book = {
    language: "english",
    title: "Premchandra ki kahani",
    author: "Premchandra",
    pages: 500,
    details: function(){
        console.log(`Language: ${this.language}, title : ${this.title}, author: ${this.author}, pages: ${this.pages}`); 
    }
}; 
book.details();
let car = {
    brand: "Tesla",
    start: function() {
        console.log("Car started");
    }
}; 
car.start(); 
function getData() {
    return new Promise(resolve => {
        setTimeout(() => resolve("User Data Receivecd"), 2000);
    });
}
fetch ("https://jsonplaceholder.typicode.com/posts")
.then (response => response.json())
.then(posts => {
    const data = document.getElementById("userList")
    posts.forEach(post => {
        const li = document.createElement("li");
        li.innerHTML = `<strong>${post.title}</strong>`;
        data.appendChild(li)
    });
})
.catch(error => {
    console.log("error fetching users:", error);
});

let numbers = [50,70, 40, 90, 30];
let num50 = numbers.filter(number => number >=50);
console.log(num50);
let num5 = numbers.map(number => number + 5);
console.log(num5);
let num_total = numbers.reduce((acc,n) => acc + n, 0);
console.log(num_total); 
let employees = [
    {name : "ram", salary: 85000},
    {name : "mohan", salary: 80000},
    {name : "sohan", salary: 68000}
];
console.log(employees);
let salary_increase = employees.map(emp => emp.salary = emp.salary + emp.salary*10/100);
//console.log(salary_increase);
employees.forEach(employees => console.log(employees));
console.log(employees);
let fruits = ["Apple", "Banana", "Mango"];  
console.log(fruits);
let colours = ["red", "yellow", "green", "pink", "white"];
colours.push("purple");
colours.shift(); 
colours.forEach(colours => console.log(colours));
console.log(colours);
fruits.push("1. Learn Javascript ");
fruits.push("2. Practice CSS ");
console.log(fruits);
function factorial(n) {
  if (n < 0) return "Factorial not defined for negative numbers";
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  };
  return result;
}; 
console.log(factorial(5));
console.log(factorial(0)); 
function reverseString(str){
    return str.split("").reverse().join("");
};
console.log(reverseString("Prerana"));
//let name1 = prompt("enter the student name:");
//let age1 = prompt("enter the age");
//let marks1 = prompt("enter the marks");
let students_list  = [
    { name: "rohan", age: 26 , marks: 89, 
        addStudent : function(){
            return(`name : ${this.name1}, age: ${this.age1}, marks : ${this.marks1}`)
    }},
]; 
//console.log(students_list.addStudent());
students_list.push({name: "seeta", age : 30, marks : 80});
console.log(students_list);
students_list.forEach(students_list => console.log(students_list));
let newStudents_list = students_list.filter(stu => stu.marks >= 80);
console.log(newStudents_list);
let class_average = students_list.reduce((acc, n) => acc + n.marks , 0);   
console.log(class_average);
const numbs = [5,8,90,45,32, 76, 21, 69]; 
const numb_even = numbs.filter(numb => numb%2 === 0);
console.log(numb_even);
let laptop = [
    {brand: "dell", ram: "16GB", price: 35000,
    info :  function(){
        return (`brand : ${this.brand}, ram : ${this.ram}, price: ${this.price}`);
    }
}
];
//console.log(laptop.info());
let marks = [67, 78, 90, 65, 61, 93];
let max = 0;
let high_marks = Math.max(...marks);
let low_marks = Math.min(...marks);
console.log(high_marks); 
console.log(low_marks);
let sum =0;
for(let i =0; i < marks.length; i++){
    sum += marks[i];
};
let average = sum/marks.length;
console.log(average);
let todoList = [];   
function todoadd(arr){
    todoList.push(arr);
    console.log(`Added:   ${arr}`)   
    showtodo();
};
console.log("Start");
setTimeout(() => console.log("Hello after 2s"), 2000);
console.log("End");
function deletetodo(index){
    if (index >= 0 && index < todoList.length){
        console.log(`Deleted : "${todoList}"`);
        todoList.splice(index,4);
    }
    else {
        console.log("Invalid index number");
    }
    showtodo();
};
function showtodo(){
    console.log("To do List: ");
    if(todoList.length === 0){
        console.log("No tasks ");
    }
    else {
        todoList.forEach((arr, index) => {
            console.log(`${index}: ${arr}`);
            });
    }
};
console.log("one");
setTimeout(() => {
    console.log("Two")
}, 1000);  
setTimeout(() => {
    console.log("Three")
}, 2000);
function doHomework (subject, callback){
    console.log("Homework done for " + subject);
    callback();
}
function finished(){
    console.log("All homework completed")
};
doHomework("math", finished)
function fetchData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => resolve("Download Completed"), 3000)
    });
}     
fetchData().then(msg =>console.log(msg));
todoadd("LearnJavascipt");
function clearTodo(){
}; 
function deleteArray(arr, a, b){   
    arr.splice(a,b);
    return arr;  
}; 
console.log(deleteArray(fruits,0,4))
let month = 5;  
switch (month){
    case 1: console.log("January");break;
    case 2:console.log("ferbeuary");break;
    case 3: console.log("march");break;
    case 4: console.log("april");break;
    case 5: console.log("may");break;
    case 6: console.log("june");break;
    case 7: console.log("july");break;
    case 8: console.log("august");break;
    case 9: console.log("september");break;
    case 10: console.log("octuber");break;
    case 11: console.log("november");break;
    case 12: console.log("december");break;
    default: console.log("Invalid month");
}
for(let i=1; i<=10; i++){
    console.log("Number : "  + i);
}
let i = 1;
while (i<=20){
    if(i%2 === 0){
        console.log("count: "  +i);
    };
    i++;
}
let Students = ["Ram", "Shayam", "Mohan", "Sohan"]
for(students of Students){
    console.log(students);
}
for(let i=1; i<=10; i++){
    if(i === 5) continue;
    console.log(i);
}
function square(n){
    return n*n;
}
console.log(square(5));
if (true){
    let a=5;
    var b =10;
}
//console.log(a);
console.log(b);
function calculate (a,b,operation){
    return operation(a,b)
};
function add(x,y){
    return x+y;
};
function subtract(x,y){
    return x-y;
};
function multiply(x,y){
    return x*y;
};
console.log(calculate(3,2,add));
console.log(calculate(3,2,subtract));
console.log(calculate(3,2, multiply));
function isEven1(n){
    if (n/2 === 0){
        return "even"
    }
    else {
        return "odd"
    }
};
console.log(isEven1(5));
const isEven2 = function(n){
    if (n/2 === 0){
        return "even"
    }
    else {
        return "odd"
    } 
};
console.log(isEven2(6));
const isEven3 = (n) => {
    if (n/2 === 0){
        return "even"
    }
    else {
        return "odd"
    }
};
console.log(isEven3(7));
let secret = Math.floor(Math.random() *10 ) + 1; 
let guess;
const maxguess = 5; 
do {
    guess = prompt("Guess the number between 1 to 10: ")
    if (guess == secret){
        alert("Correct! you win.....");
    }
    else if (guess > secret){
        alert("Two high");
    }
    else {
        alert("Two low");
    }
} while (guess <= maxguess);

if (guess!= secret){
    alert("Fail");
}
function largest(a,b,c){
    if(a>b && a>c){
      console.log("a is largest");
    }
    else if (b>a && b>c){
      console.log("b is largest");
    }
    else{
        console.log("c is largest");
    }
}
console.log(largest(2,8,0));
function greet(name){
    for(i = 1; i<=3; i++){
        console.log("hello  " + name);
    }
}
greet("students");
const isEven = (x) => x%2 == 0;
console.log(isEven(70));
function getValues(){
    const Input1 = Number(document.getElementById('num1').value);
    const Input2 = Number(document.getElementById('num2').value);
    return {Input1, Input2};
}
function add(){
    const {Input1, Input2} = getValues();
    Outcomes1 = document.getElementById('result').textContent = "ADD:  " + (Input1 + Input2);
    console.log(Outcomes1);
    if(Outcomes1 %2 === 0){
        console.log("number is even");
    }
    else{
        console.log("number is odd");
    }
}
function subtract(){
    const {Input1, Input2} = getValues();
    Outcomes2 = document.getElementById('result').textContent = "SUBTRACT:  " + (Input1 - Input2);
    console.log(Outcomes2);
    if(Outcomes2%2 === 0){
        console.log("number is even");
    }
    else{
        console.log("number is odd");
    }
}; 
//document.getElementById("para").innerHTML = "hello everyone.";   
function changeBackgroundColor(){
    document.body.style.backgroundColor ="#add8e6";
} 
document.getElementById("myText").addEventListener("input", function() {
    document.getElementById("output").innerText = this.value;
}); 
function addItem(){
    let newItem = document.createElement("li");
    newItem.innerText = "New Task";
    document.getElementById("taskList").appendChild(newItem);  
}
function multiply(){
    const {Input1, Input2} = getValues();
    Outcomes3 = document.getElementById('result').textContent = "MULTIPLY:  " + (Input1 * Input2);
    console.log(Outcomes3);
    if(Outcomes3%2 === 0){
        console.log("number is even");
    }
    else{
        console.log("number is odd");
    }
};
document.getElementById("addBtn").addEventListener("click", function(){
    let input = document.getElementById("taskInput");
    let taskTask = input.value;
    if (taskTask === "") return;
    let li = document.createElement("li");
    li.innerText = taskTask;
    li.addEventListener("click", function(){
        li.style.textDecoration = li.style.textDecoration === "line-through" ? "none" : "line-through";
    });
    let delBtn = document.createElement("button");
    delBtn.innerText = "x";

    delBtn.addEventListener("click", function() {
        li.remove();
    });
    li.appendChild(delBtn);
    document.getElementById("taskList").appendChild(li);
    input.value = "";
});
let count = 0;
function updateDisplay(){
    document.getElementById("counter").innerHTML = count;
};
function increase(){
    count++;
    updateDisplay();
}
function decrease(){
    count--;
    updateDisplay();
}
function divide(){
    const {Input1, Input2} = getValues();
    if (Input2 == 0){
        Outcomes4 = document.getElementById('result').textContent = "Cannot divide by zero"
        console.log(Outcomes4);
    }
    else {
        Outcomes5 = document.getElementById('result').textContent = "DIVIDE:  " + (Input1/Input2);
        console.log(Outcomes5);
      if(Outcomes5%2 === 0){
        console.log("number is even");
    }
    else{
        console.log("number is odd");
    }
    }
}
document.getElementById('addBtn').addEventListener('click', add);
document.getElementById('subBtn').addEventListener('click', subtract);
document.getElementById('mulBtn').addEventListener('click', multiply);
document.getElementById('divBtn').addEventListener('click', divide);
console.log(city);
console.log(country);
console.log(name)
console.log(age);
console.log(isStudent);
console.log(x);
