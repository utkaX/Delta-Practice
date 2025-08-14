import { useState } from "react";

export default function liked(){
    let [isLiked,isLikedState]=useState(false);//we can also pass the function in argument but pass the refernece
                                                //if we execute it in argument then it will be called everytime in re-rendering
    let [count,countState]=useState(0)

    let toggle=()=>
    {
        isLikedState(!isLiked)
        // countState(count+1)
        // then it will not increment when the current state value is depend on pervious state value then 
        // we have to use callback functions otherwise we can use simple state method
        countState((countState)=>{
            return countState+1
        })
        //if we change state value then and then react will re-render the page otherwise it will not re-render
        countState((countState)=>{
            return countState+1
        })
        console.log(count)
    }

    let btnStyle={color:"red"}
    return (
        <p style={btnStyle} onClick={toggle}>
        {
        isLiked?<i className="fa-solid fa-heart"></i>:<i className="fa-regular fa-heart"></i>
        }
        </p>
    )
}