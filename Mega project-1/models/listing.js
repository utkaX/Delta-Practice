const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
      },
      description: {
        type: String,
        required: true,
        trim: true
      },
      location: {
        type: String,
        required: true,
        trim: true
      },
      country: {
        type: String,
        required: true,
        trim: true
      },
      price: {
        type: Number,
        required: true,
        min: 0
      },
      image: {
        type: String,
        required: true,
        trim: true,
        default: "https://example.com/images/default.jpg"
      }
})

let listing=new mongoose.model("Listing",listingSchema);

module.exports=listing;