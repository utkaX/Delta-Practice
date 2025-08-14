let form=document.querySelector("form");

form.addEventListener("submit",function(event){
    event.preventDefault();
});

let p=document.querySelector("p");
let input=document.querySelector("#user");

input.addEventListener("input",function(){  
    console.log(input.value);
    p.innerText=input.value;
})

// input.addEventListener("change",function(){
//     console.log(input.value);
// });

// form.addEventListener("click",function(event){
//     // event.stopPropagation();
//     console.log("Form was clicked.");
// })

// input.addEventListener("click",function(event){
//     event.stopPropagation();
//     console.log("Input was clicked.");
// })