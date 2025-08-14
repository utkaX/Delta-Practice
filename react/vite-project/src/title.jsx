function Title({sub,person}){
    const styles={backgroundColor: sub=="maths"?"yellow":"orange"}
    return(
       <div style={styles}> 
        <h1>{sub}</h1> 
        <h3>{person}</h3>
        </div>
        );
         /* we are returning div that wil create div in index.html 
          if we don't want to create div then we can use fragement which looks like <></> */
          // if we want to add pure javaScript then we can use {}-->inside this braces we can use javaScript
  } 

  export default Title