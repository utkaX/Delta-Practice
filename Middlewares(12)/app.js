const express = require('express');
const app = express();


app.use((req, res, next) => {
    // let {query} = req.query;
    // console.log(query);
    req.time = new Date(Date.now()).toString();
    console.log(req.path, req.hostname, req.query, req.time);
    return next();
})


// app.use((req, res, next) => {
//     // let {query} = req.query;
//     // console.log(query);
//     console.log("Hello i am 2nd middleware...");
//     next();//if we write anything after next() then also it will be execute but it is not good programminh convention.
// })

app.get("/user", (req, res) => {
    res.send("I am root.");
})

app.get("/get", (req, res) => {
    res.send("I am user route.");
})
app.listen(8080, (req, res) => {
    console.log("Working on 8080...");
})

