let express = require("express");
let app = express();

console.dir(app);
const port = 8080;

app.listen(port, () => {
    console.log("Let's begin...");
})

// app.use((req,res)=>{
//     console.log("Request received...");
//     let html="<h1>Response With express</h1><p>Hello guys!!!</p>";
//     res.send(html);
// })


// app.get("/", (res, rep) => {
//     rep.send("You are at /");
// })

// app.get("/path", (res, rep) => {
//     rep.send("You are at /path");
// })

// app.get("/exp", (res, rep) => {
//     rep.send("You are at /exp");
// })


// app.get("*", (res, rep) => {
//     rep.send("You are at wrong path");
// })


// app.post("/post", (res, rep) => {
//     rep.send("You are at post");
// })



// app.get("/:username/:id",(req,rep)=>
// {
// let{username,id}=req.params;

// rep.send(`${username} has id ${id}`);
// });


app.get("/:name", (req, res) => {

    let { q } = req.query;
    if (!q) {
        res.send("The value of the query is: null");
    }
    else {
        res.send(`The value of the query is: ${q}`);
    }
})