//This file is only for add data to the database before starting...

const Chat=require("./models/chat.js");
const mongoose = require('mongoose');

main().then(res => {
    console.log("Connection successfully.");
})
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');

    // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

let chatlist = [{
    from: "vasu",
    to: "druman",
    msg: "Hiiii??",
    created_at: new Date()
},
{
    from: "sahil",
    to: "vatsal",
    msg: "What are u doing??",
    created_at: new Date()
},
{
    from: "jay",
    to: "trupal",
    msg: "Whe will you come??",
    created_at: new Date()
},
{
    from: "nayan",
    to: "vivek",
    msg: "Hii jethva",
    created_at: new Date()
}]


Chat.insertMany(chatlist);