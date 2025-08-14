const express=require("express");
const app = express();
const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const path=require("path");




const methodOverride=require("method-override");  //for access method override
                                        //because in html form method patch method not work with this we can 
                                        //override method...
app.use(methodOverride("_method"));
app.use(express.urlencoded({extended:true}));

const port=8080;

app.set("view engine","ejs");
app.set("views", path.join(__dirname,"views"));





const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'database',
});


app.listen(port,()=>
{
  console.log("Working with database");
});


app.get("/",(req,res)=>
{
let q="SELECT COUNT(*) FROM student;"

connection.query(q,(err,result)=>
{
  // console.log(result);
  let count=result[0]['COUNT(*)'];
  res.render("home.ejs",{count});
})
});



app.get("/users",(req,res)=>
{
  let q="SELECT * FROM student;"

connection.query(q,(err,result)=>
{
  // console.log(result);
  res.render("user.ejs",{result});
})
})


app.get("/user/:id/edit",(req,res)=>
{
  let {id}=req.params;
  let q=`SELECT * FROM student WHERE id='${id}'`;
  connection.query(q,(err,result)=>
  {
    let user =result[0];
    res.render("edit.ejs",{user});
  })
})

app.patch("/user/:id",(req,res)=>
{
  let {id} = req.params;
  let{username,password}=req.body;
  let q=`SELECT * FROM student WHERE id='${id}'`;
  connection.query(q,(err,result)=>
    {
      let user =result[0];
      // console.log(user);
        if(user.password!=password)
          {
            res.send("Password is wrong!!!");
          }
          else{
            let q2=`UPDATE student SET name='${username}' WHERE id='${id}'`;
            connection.query(q2,(err,result)=>
            {
              res.redirect("/users");
            })
          }
    })
})



//creating rendom users and insert it into the database


// let getUser = () => {
//   return [
//     faker.string.uuid(),
//     faker.internet.userName(),
//     faker.internet.email(),
//     faker.internet.password(),
//   ];
// };

// let data=[];
// for (let i = 1; i <= 100; i++) {
// data.push(getUser());
// }

// let q = "INSERT INTO student (id,name,email,password) VALUES ?";
// let args = [['2b', 'utsav', 'kaneriya@gmail.com', '1234'],
// ['3c', 'druman', 'druman@gmail.com', 'abcd']];

// connection.query(q, [data], (err, result) => {
//   console.log(result);
// });

// // console.log(getUser());

