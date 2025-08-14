let url="https://catfact.ninja/fact";

let btn=document.querySelector("button");
btn.addEventListener("click",async ()=>
{
    let para=document.querySelector("#para");
    para.innerText=await jason();
    console.log(para.innerText);
});

async function jason(){
    let link=await axios.get(url);
    // let data= await link.json();   with axios we don't have to convert data to json format because
                                    // it already gives json data
   return link.data.fact;
}

// console.log(jason());




let url2="https://icanhazdadjoke.com/";


async function jokes(){
    const config={headers:{
        Accept:"application/json"
    }}
    let joke=await axios.get(url2,config);  //It will give us html format. if we want to pass data then 
                                            //we will pass header so we can get data according to that. 
    console.log(joke.data.joke);
}

jokes();