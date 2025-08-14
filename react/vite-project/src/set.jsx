import { useState,useEffect } from "react"


function App(){
    const [Name,setName]=useState("John")
   useEffect(()=>
{
    setName("Doe")
},[Name])
    return <>
    {Name}</>
}

export default App