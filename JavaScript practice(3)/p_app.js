let nm="    Utsav";
console.log(nm.trim());  //It will remove the spaces from the both side of the string.
console.log(nm); //string are immutable in javascript

let snm="Utsav"
console.log(snm.toUpperCase());
console.log(snm.toLowerCase());

console.log(snm.indexOf('a'));

let surname="kaneriya";
console.log(surname.slice(2,6));

console.log(surname.slice(-2));
// surname(-2)=surname(surname.length()-2)

console.log(surname.replace("kaneriya", "kaneriya utsav"));

let str="DDU";

console.log(str.repeat(4));


let student=["utsav","druman","vatsal","sahil"];

student[6]="vivek";

console.log(student);

student.push("jay");
student.pop();
student.unshift("vasu");
console.log(student);
student.shift();

console.log(student);



console.log(student.indexOf("trupal"));
console.log(student.includes("nayan"));


let sname=["a","b","c"];

let join= student.concat(sname);
console.log(join);
console.log(student.reverse());


console.log(join.slice(3,7));  //sice doesn't change the original array it sends the copy of the array



// splice -- removes / replaces / add elements in places
//splice(index,deleteCount,items that we want to add)
//splice change the original array

sname.splice(0,2,"e","f","g","h");
console.log(sname);
// console.log(sname.splice(2,0,"dd"));


let num=[4,53,1,5,32];
console.log(num.sort());  //first array will be converted into the string then it will sort that's 
                        // why it will give wrong answer.



let arr=[1,2,3];
let arrcpy=arr;
 
console.log(arrcpy==arr);
console.log(arrcpy===arr);

arr.push(4);
console.log(arrcpy===arr);

console.log(arrcpy);
console.log(arr);


const arr2=[1,2,3];
// we can change the element of this array but we can't change the refernce of the array
// arr2=arr  this not possible