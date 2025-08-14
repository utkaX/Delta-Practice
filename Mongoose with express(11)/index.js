const express = require("express");
const app = express();

const path = require("path");
const chat = require("./models/chat.js");
const methodOverride = require('method-override');

app.use(methodOverride('_method'))


app.set("view engine", "views");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));  //for parsing the data which is inputted by user in form...

const mongoose = require('mongoose');

main().then(res => {
    console.log("Connection successfully.");
})
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');

    // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}
app.listen(8080, () => {
    console.log("Working on 8080");
})


// let chat1=new chat({
//     from:"Utsav",
//     to:"someone",
//     msg:"How are u??",
//     created_at:new Date()}
// )

// chat1.save();
app.get("/chats", async (req, res) => {
    let chats = await chat.find({});
    res.render("chats.ejs", { chats });
});

app.get("/chat/new", (req, res) => {
    res.render("chatForm.ejs");
});

app.post("/chats", (req, res) => {
    let { from, msg, to } = req.body;
    new chat({
        from: `${from}`,
        to: `${to}`,
        msg: `${msg}`,
        created_at: new Date()
    }
    ).save();
    res.redirect("/chats");
});


app.get("/chat/:id/edit", async (req, res) => {
    let { id } = req.params;
    let chat1 = await chat.findById(id);
    console.log(chat1);
    res.render("editChat.ejs", { chat1 });
})

app.patch("/chat/:id", async (req, res) => {
    let { id } = req.params;
    let chat1 = await chat.findById(id);
    let { msg: message } = req.body;
    await chat.findByIdAndUpdate(id, { msg: `${message}` });
    res.redirect("/chats");
})

app.delete("/chat/:id", (req, res) => {
    let { id } = req.params;
    let chat1=chat.findById(id);
    console.log(chat1);
    chat.findByIdAndDelete(id, { new: true }).then(res => {
        console.log(res);
    }).catch(err => {
        console.log(err);
    });
    res.redirect("/chats");
})