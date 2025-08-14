const express = require("express");
const app=express();

const port=8080;
app.use(express.urlencoded({extended:true}));
app.use(express.json());  //If we post json data then we have write this line

app.listen(port,()=>{
    console.log("Let's begin");
});


app.get("/submit",(req,res)=>{
    let {username,pass}=req.query;
    res.send(`welcome ${username} to get request`);
});

app.post("/submit",(req,res)=>{
    let {username,password}=req.body;
    console.log(username);
    res.send(`welcome ${username} to the post request`);
});


