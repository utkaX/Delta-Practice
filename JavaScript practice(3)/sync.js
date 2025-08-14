async function greet(){
    console.log("Namaste!!!");
    return "India";
}


let ind=greet();


let h1=document.querySelector("h1");

function changeColor(color, delay) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {

            let num=Math.floor(Math.random()*5+1);
            if(num>3)
                reject("Now Color can't change");

            h1.style.color = color;
            resolve("Color changed successfully.");
        }, delay);
    });
}


async function demo(){
    try{
    await changeColor("red",1000);
    await changeColor("green",1000);
    await changeColor("blue",1000);
    await changeColor("yellow",1000);
    await changeColor("orange",1000);
    }
    catch(error)
    {
        console.log("Error occured...")
    }
    let num=5;
    console.log("num=",num);
}

demo();