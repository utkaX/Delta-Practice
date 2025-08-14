let btns = document.querySelectorAll("button");

console.dir(btns);

for (btn of btns) {
    // btn.onclick=response;
    // btn.onclick=response2;
    btn.onmouseenter = () => {
        console.log("Mouse is on the button");
    }
    // btn.addEventListener("event",function(){});
    btn.addEventListener("click", response);
    btn.addEventListener("click", response2);



}

function response() {
    console.log("Button is clicked.");
}
function response2() {
    console.log("Button is clicked 2nd time");
}

//on the click of the button only one function can call multiple function can't call
//that's how eventlistener comes into the picture.


let p = document.querySelector("p");
p.addEventListener("click", function () {
    console.log("paragraph is clicked.");
    console.log(this);
    console.dir(this);
    console.log(this.innerHTML);


});

let d = document.querySelector("div");
d.addEventListener("mouseenter", function () {
    console.log("div is hovered");
});


let key = document.querySelector("input");

key.addEventListener("keydown", function (event) {
    console.log(event);
    console.log(event.key);
    console.log(event.code);
})


let form = document.querySelector("form");
form.addEventListener("submit", function (event) {
    event.preventDefault();  //because of this it will not go to the action url which will give us 
                            // 404 not found error

    let input = document.querySelector("input");
    console.dir(input); 

    // let user=document.querySelector("#user");
    // let pass=document.querySelector("#pass");

    // console.log(`Hello ${user.value}, your password is ${pass.value}`);

    console.dir(form);

    let user = form.elements[0].value;
    let pass = form.elements[1].value;

    console.log(`Hello ${user}, your password is ${pass}`);



});