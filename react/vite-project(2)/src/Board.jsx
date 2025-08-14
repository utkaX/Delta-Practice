import { useState } from "react";

export default function Board()
{
    let [moves,setMoves]=useState({red:0,yellow:0,blue:0,green:0})

    let redCount=()=>
    {
        //setMoves({...moves});//it refernces the object not the keys of the object so any changes in the key 
                             //can't change the count variable we have to assign object to another objct 
                             //and then have to send for that we us spread operator
        setMoves(preMoves=>
        {
            return {...preMoves,red:preMoves.red+1};
        }
        )
        console.log(moves.red);
    }

    let yellowCount=()=>
        {
            moves.yellow+=1;
            setMoves({...moves});//it refernces the object not the keys of the object so any changes in the key 
                                //can't change the count variable we have to assign object to another objct 
                               //and then have to send for that we us spread operator
            console.log(moves.yellow);
        }
        let blueCount=()=>
            {
                moves.blue+=1;
                setMoves({...moves});//it refernces the object not the keys of the object so any changes in the key 
                                    //can't change the count variable we have to assign object to another objct 
                                   //and then have to send for that we us spread operator
                console.log(moves.blue);
            }
            let greenCount=()=>
                {
                    moves.green+=1;
                    setMoves({...moves});//it refernces the object not the keys of the object so any changes in the key 
                                        //can't change the count variable we have to assign object to another objct 
                                       //and then have to send for that we us spread operator
                    console.log(moves.green);
                }
    return (
        <>
        <p>Red count = {moves.red}</p>  
        <button style={{backgroundColor:"red"}} onClick={redCount}>+1</button>
        <p>Yellow count = {moves.yellow}</p>
        <button style={{backgroundColor:"Yellow",color:"black"}} onClick={yellowCount}>+1</button>
        <p>Blue count = {moves.blue}</p>
        <button style={{backgroundColor:"blue"}} onClick={blueCount}>+1</button>
        <p>Green count = {moves.green}</p>
        <button style={{backgroundColor:"green"}} onClick={greenCount}>+1</button>
        </>
    );
}