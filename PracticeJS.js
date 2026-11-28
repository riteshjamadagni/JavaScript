// 1) create object, key and value

// let student={
//     name: "Ritesh",
//     surname: "jamadagni",
//     num: 8619,
// };
// console.log(student["name"]);
// console.log(student["surname"]); 
// console.log(student);
// console.log(typeof student["name"]);
// console.log(typeof student["num"]);
//----------------------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------------------

//2) Arithmetic operators

// let a=5;
// let b=2;
// console.log("a =", a, " & b =", b);
// console.log("a+b=",a+b);
// console.log("a-b=",a-b);
// console.log("a*b=",a*b);
// console.log("a/b=",a/b);
// console.log("a%b=",a%b);
// console.log("a**b=",a ** b); //a^b
// console.log("a+b=",a+b);
//----------------------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------------------

//3)unary

// let a=5;
// let b=2;
// console.log("a =", a, " & b =", b);
// a++; // for increment use a++ or a = a+1; decrement use a-- or a = a-1; 
// console.log(a);
//----------------------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------------------

// 4) assignment operator

// let a=5;
// let b=2;
// a += 4;// a = a + 4 (+= , -= , *= , /= , %= , **=)
// console.log(a);
//----------------------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------------------

// 5) Comparison operators

// let a=5;
// let b=2;
// let c="5"; //string -> number
// console.log("a == b",a == b); // false (equal to: ==)
// console.log("a != b",a != b); // true (not equal to: !=)
// console.log("a == c",a == c); // true (string converted into number and compare with other number)
// console.log("a === b",a === b); // false (equal to & type: ===)
// console.log("a !== b",a !== b); // true (not equal to & type: !==)
// console.log("a > b",a > b); // true (greater than: >)
// console.log("a < b",a < b); // false (smaller than: >)
// console.log("a >= b",a >= b); // true (greater than or equal to: >=)
// console.log("a <= b",a <= b); // false (smaller than or equal to: <=)
//----------------------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------------------

// 6) Logical Operator

// let a = 6;
// let b = 5;
// let c = 7;
// let cond1= a>b; //true
// let cond2= a>=b; //true
// let cond3= a==b; //false
// console.log(cond1 && cond2); // (true+true= true) if all conditions true then result is true otherwise false
// console.log(cond1 && cond3); //(true+false= false)
// console.log(cond1 || cond3); // (true or false= true) if any one condition true then result is true otherwise false
// console.log("6 < 5 is",!(a<5)); // (true)
//---------------------------------------------------------------------------------------------------------------------------------------------

//**Example of Operator**

// let marks = prompt("Enter The Marks");
// let grade;

// if(marks>=90 && marks<=100)
// {
//     grade = "A";
// }
// else if (marks>=70 && marks<=89)
//     {
//        grade="B";
//     }
// else if (marks>=60 && marks<=69)
//     {
//         grade ="C";
//     }
// else if (marks>=50 && marks<=59)
//     {
//         grade="D";
//     }
// else if (marks>=0 && marks<=49)
//     {
//         grade = "F";
//     }

// console.log("According to Marks, The Grade is:" + grade);

//----------------------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------------------

// 7) Conditional Statements

// let age = prompt("enter your age");
// if(age>=18){
//     console.log("Your are eligible for Vote");
// }
// else{
//     console.log("You are Not eligible for Vote");
// }
//----------------------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------------------

//8) Loops

//i) for-loop

// for(let i=0;i<5;i++){  
//     console.log("Ritesh Jamadagni"); 
// }
//-----------------------------------------------------------------------------------------------------------------------------
//ii) while-loop

// let i = 1;
// while(i<=5){
//     console.log("Ritesh Jamadagni"); 
//     i++;
// }
//-----------------------------------------------------------------------------------------------------------------------------
//iii) do-while-loop

// let i=1;
// do {
//    console.log("i =", i); 
//     i++;
//  }
// while(i<=10);
//-----------------------------------------------------------------------------------------------------------------------------
//iv) for of loop

// let str="Ritesh";
// let size=0;
// for(let i of str){
//     console.log("i=",i);
//     size++;
// }
// console.log("Size of String:",size);
//-----------------------------------------------------------------------------------------------------------------------------

//v) for in loop

// let student= {
//     name: "Ritesh jamadagni",
//     age: 21,
//     education: "B. tech",
//     cgpa: 7.8,
//     isPass: true,
// };

//  for(let key in student){
//     console.log("key=", key, "value=", student[key]);
//  }
//----------------------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------------------

// 9)Strings

// let str="Ritesh";
// console.log(str[0]); //R
// console.log(str[1]); //i
// console.log(str[2]); //t
// console.log(str[3]); //e
// console.log(str[4]); //s
// console.log(str[5]); //h
// console.log(str);    //Ritesh
// console.log(str.length); //6  
//-----------------------------------------------------------------------------------------------------------------------------

// i) template literals- it is string creates using backticks (`I am a String`)
//example-1
//  let specialString = `My Name is Ritesh`;
//  console.log(specialString);
//  console.log(typeof specialString); //String

//example-2
// let obj = {
//     item:"Pen",
//     price:10,
// };

// console.log("The price of",obj.item, "is", obj.price, "rupees");//this is broader version-> here (price: 10)consider as number
//                                                     //or use
// let output = `The price of ${obj.item} is ${obj.price} rupees`;// this is compact version-> Syntax --> `String text ${expression} String text`
// console.log(output);

//example-3
// let specialString = `This is template literal ${1+2+3} `;
// console.log(specialString); //This is template literal 6
// console.log(typeof specialString); //string
//-----------------------------------------------------------------------------------------------------------------------------------------------------

// ii) Escape Characters (escape characters consider as single Character or its length a is 1 )
// console.log("Ritesh \n Jamadagni"); // \n for new line
// console.log("Ritesh\tJamadagni"); // \t for create a tab
//------------------------------------------------------------------------------------------------------------------------------------------------------

// iii) String Methods

// let str = "    Ritesh Jamadagni   ";
// let newstr1= str.toUpperCase();
// let newstr2= str.toLowerCase(); 
// console.log(newstr1);           //    RITESH JAMADAGNI 
// console.log(newstr2);           //    ritesh jamadagni
// console.log(str.trim());        //Ritesh Jamadagni (remove unnecessary spaces)

//Slice method--> Syntax: str.slice(start,end)  //return part of string
// let string= "0123456";
// console.log(string.slice(1,6)); //12345 

//Concat method --> Syntax: str1.concat(str2) //joins str2 with str1
// let str1="Ritesh";
// let str2="Jamadagni";
// let res = str1.concat(str2); // or use (str1 + str2)
// console.log(res);

//Replace method --> syntax: str.replace(searchVal, newVal) 
// let str= "hello";
// let newstr1= str.replace("h" ,"y");
// console.log(newstr1); //yello
// let newstr2=str.replace("lo","p"); use replaceAll() when changes all matching values are and replace()--> only one value changed
// console.log(newstr2); // help

//str.charAt[idx] method
// let str = "IloveIndia";
// console.log(str.charAt[3]);  //v
//----------------------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------------------

// 10) Array

// let marks = [97,86,56,98,87,93];
// console.log(marks);
// let brother = ["Rushikesh","Ritesh","Vivek","Pratik","Prajwal","Pankaj"];
// console.log(brother);     // ['Rushikesh', 'Ritesh', 'Vivek', 'Pratik', 'Prajwal', 'Pankaj']
// console.log(brother[3]);  //Pratik
// brother[0]="Rushi";       //here index 0 th value changed by Rushi
// console.log(brother);     // ['Rushi', 'Ritesh', 'Vivek', 'Pratik', 'Prajwal', 'Pankaj']
//----------------------------------------------------------------------------------------------
//i)Looping In an Array
// let brothers = ["Rushikesh","Ritesh","Vivek","Pratik","Prajwal","Pankaj"];
// for loop
// for(let i=0; i < brothers.length; i++){
//      console.log(brothers[i]);
//  }
//--------------------------------------------------------
// for of
// for(let bro of brothers){
//     console.log(bro);  //here use toUpperCase(), toLowerCase() like wise methods
// }
//--------------------------------------------------------------------------------------------
//Example-1
// let marks=[85,97,44,37,76,60];
// let sum=0;
// for(let val of marks){
//     sum += val;           //sum=sum+val
// }
// let avg= sum/marks.length;
// console.log(`The Average Marks is = ${avg}`);

//Example-2
//10% offer on price
// let items=[250,645,300,900,50];
// for(let i=0;i<items.length;i++){
//     let offer=items[i]/10;
//     items[i] -= offer;
// }
//  console.log(items);  //[225, 580.5, 270, 810, 45]
//--------------------------------------------------------------------

//Methods Of Array [ push() , pop() , toString() ]

//push()   -> Add to end 
// let brothers = ["Rushikesh", "Ritesh","Vivek","Pratik"];
// console.log(brothers); //['Rushikesh', 'Ritesh', 'Vivek', 'Pratik']
// brothers.push("Prajwal","Pankaj");
// console.log(brothers); //['Rushikesh', 'Ritesh', 'Vivek', 'Pratik', 'Prajwal', 'Pankaj']

//pop() -> delete from end & return
// let brothers = ["Rushikesh", "Ritesh","Vivek","Pratik","Prajwal","Pankaj"];
// console.log(brothers);
// brothers.pop();
// console.log(brothers); 

//toString Method -> converts array to string
// let brothers = ["Rushikesh", "Ritesh","Vivek","Pratik","Prajwal","Pankaj"];
// console.log(brothers.toString()); // Rushikesh,Ritesh,Vivek,Pratik,Prajwal,Pankaj
//-----------------------------------------------------------------------------

//concat method
// let str1 =[1,2,3,4];
// let str2 =[5,6,7,8];
// console.log(str1.concat(str2));
//----------------------------------------------------------

//slice Method
// let student=[0,1,2,3,4,5,6];
// console.log(student.slice(1,3));// [1, 2]
//---------------------------------------------------------------

//splice Method

// let roll=[0,1,2,3,4,5,6];
// roll.splice(2,2,101,102);
// console.log(roll); // [0, 1, 101, 102, 4, 5, 6]
//----------------------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------------------

// 11) Functions

// i) Create Function
// function ritesh(){
//     console.log("Hello my name is Ritesh");
// }
// ritesh();  //function call
//---------------------------------------------------------
//ii)create function using parameters
// function sum(a,b){         //(a,b) -> parameters
//     console.log(a+b);
// }
// sum(23,21);               // argument/input ->(23,21)

//----------------------------------------------------------------------------------------------------------------------------
// iii) Arrow Functions
//create arrowSum function using arrow function
// const arrowSum =(a,b) => {
//     console.log(a+b);
// }
// arrowSum(23,12);   //function call
//------------------------------------------------------------------------------------
//Multiplication
// const arrowMul = (x,y) => {
//      console.log(x*y);
// }
//arrowMul(22,42);
//-------------------------------------------------------------------------------------
// without Passing Parameter
// const printHello = ()=>{
//     console.log("Hello");
// }
//------------------------------------------------------------------------------------
//Subtraction using return 
// const arrowSub = (x,y) => {
//      return x-y ;                // whenever u called function only that time function will be returned value
// }
// arrowSub(23,12);
//------------------------------------------------------------------------------------
// function hello(msg){  // msg is Parameter
//   console.log(msg);
// }
// hello("hello i am Ritesh"); // hello i am Ritesh is Argument
//------------------------------------------------------------------------------------



//----------------------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------------------
