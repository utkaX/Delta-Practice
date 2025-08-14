const mongoose = require('mongoose');

main()
    .then((res) => {
        console.log("connected successfully");
    })
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/amazon');

    // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}


const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    author:
        { type: String },
    price: {
        type: Number,
        min: [0, "Negative values isn't allowed."]
    },
    category: {
        type: String,
        enum: ["fiction", "non-fiction"]  //If the category will be other then enum then it will not be allowed.
    },
    topics: {
        type: [String]
    }
});


const Book = mongoose.model("Book", bookSchema);

// let book1=new Book({title:"Physics",author:"Alakh pandey",price:1000,category:"fiction",topics:["speed","newton's law","Dynamic speed"]});
// book1.save();
Book.findOneAndUpdate({ title: "physics" }, { price: -50 }, { runValidators: true }).then(res => {
    console.log(res);
})
    .catch(err => {
        console.log(err.errors.price.properties.message);
    });
