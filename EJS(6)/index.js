const  express= require("express");

let app =express();


let path=require("path");//If we want to run this file with parent directory then we have to add these two lines.
app.set("views",path.join(__dirname,"views"));

app.set("view engine", "ejs");

let port=8080;
app.listen(port,()=>
{});


app.get("/",(req,rep)=>
{
    let rnd=Math.floor(Math.random()*6)+1;
    rep.render("home.ejs",{rnd});
    //rep.render("home.ejs",{random:rnd});
})

app.use(express.static("public"))
app.get("/insta/:name",(req,rep)=>{
    let {name}=req.params;
    let data=require("./data.json");
    let animal=data[name];
    rep.render("insta.ejs",{animal});
});