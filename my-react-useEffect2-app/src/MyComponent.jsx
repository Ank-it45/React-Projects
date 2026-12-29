import { useState, useEffect } from "react";
function MyComponent(){
const [width, setWidth] = useState(window.innerWidth);
const [height, setHeight] = useState(window.innerHeight);



// window.addEventListener("resize",handleResize);
// console.log("Event Listener Added");
// BAD PRACTICE: Adding an event listener directly inside the component body
// registers a new listener on every re-render because a new handleResize
// function is created each time. This can cause multiple listeners to
// accumulate and lead to unnecessary function executions.
// Instead, use useEffect() to register the listener and return a cleanup
// function that removes it using window.removeEventListener().


useEffect(()=>{
    window.addEventListener("resize",handleResize);
    console.log("Event Listener Added");

    return ()=>{  // Cleanup function: Removes the resize event listener when the component
                  // unmounts, preventing unnecessary function executions and memory leaks.
        window.removeEventListener("resize",handleResize);
        console.log("Event Listener Removed");
    }
},[]);

useEffect(()=>
{
    document.title = `${width}*${height}`;
},[width,height]);

function handleResize()
{
    setWidth(window.innerWidth);
    setHeight(window.innerHeight);
}


return(<>
<p>Window Width : {width}px</p>
<p>Window Height : {height}px</p>
</>)
}

export default MyComponent