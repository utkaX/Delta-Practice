let gamePlayed=[];
let userPlayed=[];

let levelarr=[];

let color=["red","yellow","green","blue"];
let level=0;
let started=false;
let h2=document.querySelector("h2");

document.addEventListener("keypress",function(){
    if(started==false)
    {
        started=true;
        console.log("Game Started.");
        levelUp();
    }
});



function levelUp(){ 
    userPlayed=[];
    level++;
    h2.innerText=`Level ${level}`;  
    
   
    
    let rndind=Math.floor(Math.random()*3);
    let rndclr=color[rndind];
    let btn=document.querySelector(`.${rndclr}`);
    gamePlayed.push(rndclr);
    // console.log(gamePlayed);
    flash(btn);
}


function flash(btn)
{
    btn.classList.add("flash");
    setTimeout(function (){
        btn.classList.remove("flash");
    },150);
}


function userFlash(btn)
{
    btn.classList.add("userflash");
    setTimeout(function (){
        btn.classList.remove("userflash");
    },150);
}


let btns=document.querySelectorAll(".btn");
for(btn of btns)
{
    btn.addEventListener("click",btnpress);
}


function checkAns(ind)
{
    // let h2=document.querySelector("h2");
    if(gamePlayed[ind] == userPlayed[ind])
    {
        if(gamePlayed.length == userPlayed.length)
            levelUp();
    }
    else{
        h2.innerHTML=`Your game score was <b> ${level} <b>. <br>press any key to start again.<br>`
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },250);
        levelarr.push(level);
        reset();
    }
}


function btnpress()
{
    let btn = this;
    let usercolor=btn.getAttribute("id");
    userPlayed.push(usercolor);
    console.log(userPlayed);
    console.log("game play is",gamePlayed);
    userFlash(btn);

    checkAns(userPlayed.length-1);
}

function reset()
{
    findhighest();
    started=false;
    userPlayed=[];
    gamePlayed=[];
    level=0;
}

function findhighest()
{
    let ans=levelarr.reduce((max,ele)=>{
        if(max>ele)
            return max;
        else
            return ele;
    }
    );
    let h3=document.querySelector("h3");
    h2.append(`Your highest score is ${ans}`);
}