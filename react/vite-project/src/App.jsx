import Title from "./title"
import Activity from "./activity"
import Form from "./form"
import Counter from "./counter"
import LikeButton from "./likeButton"
import Set from "./set"

function onClick(){
  console.log("Button is clicked!!");
}

function App() {

  return (
    <>
      {/* <Activity userName="Utsav" textColor="blue" />

      <Title sub="maths" person="Rohit" />
      <Title sub="chemistry" person="Popat" />

      <button onClick={onClick}>Click me</button>  */}
       { /*like javaScript we have so many event handling mathods */}

      {/* <Form/> */}



    {/* <Counter/> */}
    <LikeButton/>
    <Set/>

    </>
  );
}

export default App;


