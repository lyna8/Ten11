// const conditional = "20a" * 40;
// if (conditional){
//     console.log("true");
// }else{
//     console.log("false");
// }

// const text = "hello";
// const bigText = text.toUpperCase();
// const includeText = bigText.includes("HELLO");
// const checkText = text.toUpperCase().includes("HELLO");
// if(checkText){
//     console.log("It is true");
// }

// const names = ["lina","Meng","hang"] ;
// const oldName = ["lin","Mong"];
// const newName = names.concat(oldName);
// console.log(newName);

// const names = ["lina","Meng","hang"] ;
// name.slice(1 , 0 , "A");
// console.log(names);

// Array.prototype.myForEach = function(cbf){
//     for (let i = 0; i<this.length; t++){
//         cbf(this[i], i, this);
//     }
// };
// names.myForEach(function(item){
//     console.log(item);
// })

// const salary = [300, 500, 400, 200];
// let total = 0;
// for (let i = 0; i < salary.length; i++){
//     total += salary[i];
// }
// console.log(total);

// const salary = [300, 500, 400, 200];
// const total = salary.reduce(function(ac, cr){
//     return ac + cr;
// });

const array = ["Heng","Menghoy"];
const fullName = array.reduce(funtion(ac, cr){
 return `${ac} ${cr}`
},"");
console.log(fullName);