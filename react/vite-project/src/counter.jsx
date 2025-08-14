import { useState } from "react"


export default function Counter(){
    let [count,countState]=useState(0)

let incCount=()=>
{
    countState(count+1)
    console.log(count)
}
    // function incCount(){
    //     count++;
    //     console.log(count)
    // }

    return(
        <><p>Count={count}
        </p>
        <button onClick={incCount}>Increment count</button></>
    )
}