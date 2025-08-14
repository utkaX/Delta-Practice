const express = require('express');
const app = express();
const mongoose = require('mongoose');
const path = require("path");
let methodOverride = require('method-override')
let engine = require('ejs-mate');
  

app.engine('ejs', engine);
app.use(methodOverride('_method'))
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,'public')));

const listing = require('./models/listing.js');

main().then(() => {
    console.log("Connected to db.")
})
    .catch(err => {
        console.log(err);
    }
    );

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/wonderlust');
}


app.get("/listings", async (req, res) => {

    const allListings = await listing.find({});
    res.render("listings/index.ejs", { allListings });
})

app.get("/listing/new", (req, res) => {
    res.render("listings/newlist.ejs");    //if we write this route after the "/listing/:id" route then 
                                            ///new will be considered as id that's why we write this route before...
})


app.get("/listing/:id", async (req, res) => {
    const { id } = req.params;
    const list = await listing.findById(id);
    res.render("listings/show.ejs", { list });
})



app.post("/success",  (req, res) => {
    let listing1= req.body.listing;
    new listing(listing1).save();
    res.redirect("/listings");
})


app.get("/listing/:id/edit",async (req,res)=>
{
let {id}=req.params;
let list=await listing.findById(id);
console.log(list);
res.render("listings/updateList.ejs",{list});
})


app.put("/listing/:id",async(req,res)=>
{
    let {id}=req.params;
    await listing.findByIdAndUpdate(id,{...req.body.listing});
    res.redirect(`/listing/${id}`);
})

app.delete("/listing/:id" ,async (req,res)=>
{
    let {id}=req.params;
    await listing.findByIdAndDelete(id);
    console.log("Deleted seccessfully!!!");
    res.redirect("/listings");
})

// app.get("/list", (req, res) => {
//     let list1 = new listing({
//         title: "Take rest",
//         description: "We will make your journey memorable",
//         price: 10000,
//         location: "rajsthan",
//         country: "India"});


//     list1.save();
//     res.send(`${list1.image}`);
// });





app.listen(8080, (req, res) => {
    console.log("App is working on 8080...");
})