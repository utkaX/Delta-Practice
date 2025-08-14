let info={
    name:"Utsav kaneriya",
    age:19,
    college:"DDU"
}

console.log(info);
console.log(info.age);
console.log(info["name"]);

info.gender="male";

console.log(info);
delete info.college;
console.log(info);


//block scope doesn't apply for var keyword
//it is only applicable for let and const keyword



let fun=function()
{
    return "Utsav";
}

console.log(fun());

//func() means we are calling(executing) the function 
// if we pass as  func  then we are passing the defination of the function



let calc={
    add(a,b)
    {
      return a+b;
    },
    mul(a,b)
    {
        return a*b;
    }
}

console.log(calc.add(1,3));


let text = (a,b) =>{
    console.log(`The value of a is ${a} and the value of b is ${b}`);

};

    text(2,3);

const arrow = (a,b) => (a+b);
console.log(arrow(2,4));

console.log(this);




//setTimeout

console.log("My name is:");
setTimeout(() => {
    console.log("Utsav kaneriya")
}, 3000);



console.log("Hiii! guys");
console.log("Hiii! guys");


// let id=setInterval(() => {
//     console.log("It is setInterval");
// }, 2000);

// clearInterval(id);   for stop the interval 




let stu={
    name:"Utsav",
    age:19,
    city:"kolki",
    key:this,     // for arrow function => scope of the arrow function is the scope of it's parent element
                  // for normal function =>  scope of this function is by scope whom it is called.

    getfun:function(){
        console.log(this);
    },

    getarr:()=>{
        console.log(this);
    },
    funscope:function(){
        setTimeout(() => {
            console.log(this);
        }, 2000);
    },
    arrscope:()=>{
        setTimeout(() => {
            console.log(this);
        }, 2000);
    }
}

console.log(stu.getfun());
// console.log(stu);

console.log(stu.getarr());




console.log(stu.funscope());
console.log(stu.arrscope());