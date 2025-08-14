let arr=[1,2,3,4,5,6];

// forEach method

arr.forEach(function(item){
    console.log(item);
});


// map method
let arr2=arr.map((ele)=>ele*ele);
console.log(arr2);

// filter method
let arr3=arr.filter((ele)=>ele%2==0);
console.log(arr3);

// every method
let arr4=arr.every((ele)=>ele%2==0);
console.log(arr4);

let arr5 = arr.every(ele=>ele>=0)
console.log(arr5);

// some method
let arr6=arr.some(ele=>ele%2==0)
console.log(arr6);


// reduce method
let arr7 = arr.reduce((accu,ele)=>{
    console.log(accu);
    return accu+ele;
}
);
console.log("Total sum of the array is: " , `${arr7}`);


let ans=arr.reduce((max,ele)=>{
    if(max>ele)
        return max;
    else
        return ele;
}
);
console.log("Max is:", `${ans}`);


// default argument

function sum(a,b=2){
    return a+b;
}
console.log(sum(1,2));
console.log(sum(1));


// spread method

let name="Utsav kaneriya";
console.log(...name);

let arr8=[1,23,4,5,6,6];
console.log(...arr8);

let arr9 =["Utsav","Kaneriya"];
console.log(...arr9);

let oldarr=[1,2,3,4];
let newarr=oldarr;

console.log(newarr);
let merge=[...oldarr,...newarr];
console.log(merge);



function agrs()
{
    console.log(arguments);//any operation like push pop etc. will not work with this argument because 
                           //it is collection.
}
agrs(1,2,3,4,5,6,7);


let rank=["1st", "2nd","3rd","4th"];

let [winner,runnerup,...others]=rank;

console.log("Winner: ",`${winner}`);
console.log("Runner up: ",`${runnerup}`);
console.log("Others: ",`${others}`);

let stu={
    nm1:"Utsav",
    age:19,
    city:"kolki",
}

let{nm1,age,city:place="nadiad",number=1234}=stu;

console.log(nm1,age,place,number);
