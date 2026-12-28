function Button(){

    //const handleClick =(e)=> console.log(e);
    
    const handleClick =(e)=> e.target.textContent="Ouch!";

    return(<button onDoubleClick={(e)=>handleClick(e)}>click me</button>);




    // let count=0;
    // const handleClick = (name) => {
    //     if(count<3)
    //     {
    //         count++;
    //         console.log(`${name} you have clicked me ${count}`);
    //     }
    //     else{
    //         console.log(`${name} stop clicking me`);
    //     }
    // }
        
    
    // return(<button onClick={()=>handleClick("Ankit")}>click me</button>);
}


    //const handleClick2 = (name) => console.log(`${name} stop clicking me!`);

    //return(<button onClick={()=>handleClick2("Ankit")}>click me</button>);


export default Button