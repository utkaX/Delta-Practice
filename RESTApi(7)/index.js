const express = require("express");
const app =express();
const port=8080;

const {v4:uuidv4}=require("uuid");

const path = require("path");



const methodOverride=require("method-override");  //for access method override
                                        //because in html form method patch method not work with this we can 
                                        //override method...
app.use(methodOverride("_method"));


app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));

app.use(express.urlencoded({extended:true}));

app.listen(port,()=>console.log("Staring with restapi"));


let posts=[
    {
        id:uuidv4(),
        name:"Utsav",
        content:"We have to work hard to get success"
    },
    {
        id:uuidv4(),
        name:"vasu",
        content:"We should enjoy our life"
    },
    {
        id:uuidv4(),
        name:"virat",
        content:"We should keep doing work and also should enjoy the life"
    }
];


app.get("/posts",(req,res)=>{
    res.render("index.ejs",{posts});
})

app.get("/post/new",(req,res)=>
{
    res.render("form.ejs");
})

app.post("/posts",(req,res)=>
{
    let {name,content} =req.body;
    let id=uuidv4();
    posts.push({id,name,content});
    res.redirect("/posts");
})

app.get("/post/:id",(req,res)=>
{
    let {id}=req.params;
    let post=posts.find((p)=>id===p.id);
    res.render("show.ejs",{post});
})


// app.patch("/edit/:id",(req,res)=>
// {
//     let {id}=req.params;
//     let post=posts.find((p)=>id===p.id);
//     let newcont=req.body.content;
//     post.content=newcont;
//     res.send("Content updated succesfully");
// })

app.get("/post/:id/edit",(req,res)=>
    {
        let {id}=req.params;
        let post=posts.find((p)=>id===p.id);
        res.render("edit.ejs",{post});
    })

app.patch("/posts/:id",(req,res)=>
{
    let {id}=req.params;
    let newCont=req.body.content;
    let post=posts.find((p)=>id===p.id);
    post.content=newCont;
    res.redirect("/posts");
})


 app.delete("/posts/:id",(req,res)=>
{
    let {id}=req.params;
    posts=posts.filter((p)=>id!==p.id);
    res.redirect("/posts");
})