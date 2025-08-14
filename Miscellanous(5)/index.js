function info (name,age){
    obj={
        name:name,
        age:age,
        temp(){
            console.log(`Hello ${this.name}`);
        }
    }
return obj;
};


let p1=info("utsav",19);
let p2=info("vasu",20);


console.log(p1.temp===p2.temp);  //They make their own copy if we want 1000 function then 1000 copy will be make...
// console.log(p)




function fun(name,age)
{
    this.name=name;
    this.age=age;
console.log(this);
};


fun.prototype.talk=function(){
    console.log(`Hiii ${name}`);
}


let stu1=new fun("utsav",19);
let stu2=new fun("vasu",20);

console.log(stu1.talk===stu2.talk);//They are not make their own copy if we want 1000 function then only one copy will be make...



let arr = [1,2,3,4,5];
console.log(arr.__proto__);
arr.__proto__.push=(n)=>{console.log(`number is ${n}`);};

arr.push(3);
console.log(arr);




class Person{
    constructor(name,age)
    {
        this.name=name;
        this.age=age;
    }

    fun1()
    {
        console.log(name);
        console.log(age);
    }
}

let per1 = new Person("utsav",19);
let per2 = new Person("vasu",20);

console.log(per1.fun1===per2.fun1);



class teacher extends Person {
    constructor(name,age,subject)
    {
        super(name,age);
        this.subject=subject;
    }

    show(){
        console.log(`Teacher with name ${this.name} has age ${this.age} and subject is ${this.subject}`);
    }
}

let teach1 = new teacher("utsav",19,"java technology");
teach1.show();