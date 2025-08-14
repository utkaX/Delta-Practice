const mongoose = require('mongoose');

main()
  .then((res) => {
    console.log("connected successfully");
  })
  .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}


const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number
});


const User = mongoose.model("User", userSchema);

// User.insertMany([
//   {name:"druman",email:"druman@gmail.com",age:20},
//   {name:"vatsal",email:"vatsal@gmail.com",age:19},
//   {name:"sahil",email:"sahil@gmail.com",age:18},
// ]).then(res=>{
//   console.log("Added successfully!!!");
// });


User.findOne({ name: "druman" }).then(res => {   //It will not return promise but we can apply .then and .catch 
  //in this.This will return query.
  console.log(res);
});

User.find({ age: { $gt: 19 } }).then(res => {   //It will not return promise but we can apply .then and .catch 
  //in this.This will return query.
  console.log(res);
});

User.findById("6676b18abccb008de0f6a94e").then(res => {   //It will not return promise but we can apply .then and .catch 
  //in this.This will return query.
  console.log(res);
});


// User.updateMany({age:{$gt:19}},{age:18}).then(res=>
//   {
//     console.log(res);
//   }
// )


User.findByIdAndUpdate("6676b18abccb008de0f6a94e", { name: "sahil undhad" }, { new: true }).then(res =>
  console.log(res)
)                 //if {new:false} then it will first find and then update
  //by default new will be false
  .catch(err => {
    console.log(err)
  });

User.deleteMany({ name: "druman" }).then(res => {
  console.log(res);
}
)
  .catch(err => {
    console.log(err);
  })

// User.findOneAndDelete({ name: "druman" }).then(res => {
//   console.log(res);
// }
// )
//   .catch(err => {
//     console.log(err);
//   })



// const user1=new User({name:"utsav",email:"kaneriyautsav@gmail.com",age:19});
// const user2=new User({name:"vasu",email:"vasu@gmail.com",age:20});

// user1.save();  //It returns promise so we can use .then()  and .catch()
// user2.save();

