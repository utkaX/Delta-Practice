import { useEffect, useState } from "react";

export default function getJokes(){

    const url ="https://official-joke-api.appspot.com/random_joke";
    let [joke,setJoke]=useState({})

    let getJoke= async()=>
    {
        let response = await fetch(url);
        let jsonData= await response.json();
        setJoke({
            setup:jsonData.setup,
            punchline:jsonData.punchline
        }
        )
    }

    useEffect(()=>{
        async function firstTimeJoke()
        {
            let response = await fetch(url);
            let jsonData= await response.json();
            setJoke({
                setup:jsonData.setup,
                punchline:jsonData.punchline
                    } )

        }
        firstTimeJoke();
    },[])
    

    return (<>
    <h1>Joke</h1>
    <h3>{joke.setup}</h3>
    <h3>{joke.punchline}</h3>

    <button onClick={getJoke}>Get Joke</button>
    </>)
}