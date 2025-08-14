let para = document.createElement("p");
para.innerHTML = "Hey I'm red!";

document.querySelector("body").append(para);
para.classList.add("red");


let h3=document.createElement("h3");
h3.innerHTML="I'm a blue h3";
document.querySelector("body").append(h3);
h3.classList.add("h3");



let div= document.createElement("div");

let h1=document.createElement("h1");
h1.innerHTML="I'm in div";

let p1=document.createElement("p");
p1.innerHTML="ME TOO";

div.append(h1);
div.append(p1);
div.classList.add("div1"); 

document.querySelector("body").append(div);
// document.querySelector("body").prepend(div);


// attribute manipulation

// Object.getAttribute(attr);
// Object.setAttribute(attr,val);




// manipulate style 

// Object.style.property
// div.style.color=value




// classList property

// classList.add
// classList.remove
// classList.contains
// classList.toggle




// navigation on page

// div.checkVisibility
// div.nextElementSibling
// div.nextSibling  
// div.children
// div.parentElement




// adding element in page

// append(element)
// appendChild(element)
// prepand(element)
// insertAdjacent(where,element)   where:- beforebegin,afterend,beforeend   etc...




// remove element from page

// div.remove("div1");
// div.removeChild(element)