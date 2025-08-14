let input=document.querySelector("input");
let button=document.querySelector("button");

button.addEventListener("click",function(){
    let li=document.createElement("li");
    li.innerText=input.value;

    let ul=document.querySelector("ul");
    ul.appendChild(li);

    let btn=document.createElement("button");
    btn.innerText="Delete";
    li.appendChild(btn);

  

    input.value="";
});

let ul=document.querySelector("ul");
ul.addEventListener("click",function(event){
   if(event.target.nodeName == "BUTTON")
    {
        let li=event.target.parentElement;
        li.remove();
        console.log("Deleted seccessfully!!");
    }
    else{
        console.log("You can't delete.");
    }
})


// let delbtns=document.querySelectorAll(".delete");

// for (btn of delbtns)
// {
//     btn.addEventListener("click",function(){
//         let click=document.querySelector(".delete");
//         let li=click.parentElement;
//         li.remove();
//     });
// }


