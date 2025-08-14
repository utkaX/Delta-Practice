function printMsg(event){
    event.preventDefault();
    console.log("Name submitted!!!");
}


export default function form(){
    return(
        <form onSubmit={printMsg}>
            <input type="text" placeholder="Enter you name" />
            <button>Submit</button>
        </form>
    )
}