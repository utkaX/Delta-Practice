const express = require('express');
const app = express();
const mongoose = require('mongoose');

let listing = require("../models/listing.js");
let dbdata=require("./data.js");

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

const insertData = async ()=>
    {
        await listing.deleteMany({});
        await listing.insertMany(dbdata.data);
        console.log("Inserted data successfully....");
    }

insertData();