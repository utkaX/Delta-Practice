let cat = {
    "fact": "Cats have the largest eyes of any mammal.",
    "length": 41
};

console.log(JSON.stringify(cat));  //to convert from object to jason format

// let student={
//     name:"Utsav",
//     age:19
// };

// console.log(JSON.parse(student));   //to convert any json data to object



let url = "https://catfact.ninja/fact";

//fetching the data from api.

// fetch(url)
//     .then((res) => {
//         // console.log(res);
//         return res.json();
//     })
//     .then((data) => {
//         console.log(data.fact);
//         return fetch(url);
//     })
//     .then((res) => {
//         return res.json();
//     })
//     .then((data) => {
//         console.log(data.fact);
//     })
//     .catch((err) => console.log(err));


//     console.log("This is asynchronous method.");


//     //fetching data from api with asynchronous function

    async function jason(){
        let link=await fetch(url); //javascript is asynchronous means when we fetching the fetch(url)
                                    //at that time data is executed at this data link is fetching so 
                                    //data will be undefined ans we can get error. that's why we add
                                    //await means first link will be executed and then further execution
                                    //will be done...
        let data= await link.json();
        console.log(data.fact);
    }

    jason();