//  Rule for declear vairable name
 var useName = 10;
//  String
 const txt = "Hello";
//  ការតភ្ជាប់String
const name ="Lina Mon";
const job ="Student";
console.log(name + job);
// = += -= *= /= ++ --
// operators
let x =10;
x += 50;
console.log(x);
let txtjj = "Hello";
let txthh = "Lina";
console.log(txthh + txtjj);
//  1/Go on 55:09                                          1
// Funtion
function myfuntion() {
   let name ="Lina Mon ";
   console.log("Here");
   return `Hello ${name} How are you?`;
}
const result = "greeting()";
console.log(result);
//  function1
function sum(x,y){
    return x + y;
}
const result = sum(100,200);
console.log("result");
// functionExpression1
const myfuntion = (x,y) => x * y;
myfuntion();
// functionExpression2
const myfuntion = function () {
    return;
}
// Array
const oldCar = "ford";
const cars = ["BM","Toyota","Mercedes", oldCar];
cars[1] ="Tesla"; //update
console.log(cars);
// 1:23:10                                                2
// back about object do not understandable ?
// conditional statement
/* <> <= >= == === != !== ! */
int = x;
int =y;
if (x==y){
    console.log("this is the same");
}
else if(x>y)
{
    console.log("this is true");
}
else{
    console.log("this is false");
}
// && ||-------------
const isFreetime = true;
const hasMoney = true;
if (isFreetime && hasMoney) {
    console.log("Travelling")
}
else{
    console.log("Stay home")
}
// Truthy and Falsy----------
// "" 0 undefined NaN (falsy)
const conditional = "20a" * 40;
if (conditional){
    console.log("true");
}else{
    console.log("false");
}
// switch
// case break default
const entrollment = 0;
switch (entrollment == 1){
    case 1:
        console.log("ONE Entroll");
        break;
    case 2 :
        console.log("Two Entroll");
        break;
}
//2/ Go on 1:43:57                                        3
// while loop
let n = 0;
while(n > 10 ){
    console.log("lina");
    n++;
}       
// Do while loop
let n = 0;
do{
    console.log("lina");
    n++;
}   while (n < 10); 
// for loop
for (let i = 0; i < 10; i++) {
    console.log(i);
}   
// Exercise loop1
const names = ["lina", "Meng"];
for(let i = 0; i <name.length; i++){
    console.log(names[i]);
}
//Exercise loop2
const Student =[
    {name : "lina", score :10}
    {name : "meng", score :20}
    {name : "hour", score :30}

];
let = 0;
while (i< Student.length){
    console.log(`Student: ${Student[i].name} has ${Student.score} score `);
    i++;
}
// 3/ Go on 2:10:10                                        4
// String porp & method
const text = "hello";
const bigText = text.toUpperCase();
const includeText = bigText.includes("HELLO");
const checkText = text.toUpperCase().includes("HELLO");
if(checkText){
    console.log("It is true");
}
// Array praps Methods
const names = ["lina","Meng","hang"] ;
const oldName = ["lin","Mong"];
const newName = names.concat(oldName);
console.log(newName);
// concat សម្រាប់បន្ត
// reverse​​​ សម្រាប់ត្រឡប់
// unshift​បញ្ចូលitem ខាងមុខ​ #shift
// push បញ្ចូលitem ខាងក្រោយគេ #pop
// slice​​ សម្រាប់ដកindex របស់item ណាមូយ
const names = ["lina","Meng","hang"] ;
name.splice(1 , 0 , "A");
console.log(names);
// Array Methods
const names = ["sok","Tola","Meng"];
Array.prototype.myForEach = function(cbf){
    for (let i = 0; i<this.length; t++){
        cbf(this[i], i, this);
    }
};
names.myForEach(function(item){
    console.log(item);
})
// 4/  Go on 2:48:34                                     5
// Array Methods
const salary = [300, 500, 400, 200];
let total = 0;
for (let i = 0; i < salary.length; i++){
    total += salary[i];
}
console.log(total);

const salary = [300, 500, 400, 200];
const total = salary.reduce(function(ac, cr){
    return ac + cr;
}, 0);





