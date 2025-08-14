import { useState,useEffect } from 'react'
import './App.css'

export default function formTrial(){

  let [formVal,setFormState]=useState({
    name:"",
    age:"",
    password:""
})


let formChange=(event)=>
{
  setFormState((currData)=>
  {
   return {
    ...currData,[event.target.name]:event.target.value
   }
  }
)
}

let formClear=(event)=>
{
  event.preventDefault()
  setFormState({
    name:"",
    age:"",
    password:""
  })
}

useEffect(function effect(){
  console.log("useEffect call");
},[])//If we want to add dependency then we can add like this
//if we pass empty array then only first time useEffect we be call
//if we want to call for any particular variable then we can pass its value in []  ex..  [formVal]


  return(
    <>
    <form onSubmit={formClear}>
    <label htmlFor="name">Enter Name:</label>
      <input type="text" value={formVal.name} onChange={formChange} id="name" name='name'/>
      <br></br><br></br>

      <label htmlFor="age" >Enter Age:</label>
      <input type="number" value={formVal.age} onChange={formChange} id="age" name='age'/>
      <br></br><br></br>

      <label htmlFor="password">Enter password:</label>
      <input type="password" value={formVal.password} onChange={formChange} id="password" name='password'/>
      <br></br><br></br>

      <button>Submit</button>
      </form>
    </>
  );
}