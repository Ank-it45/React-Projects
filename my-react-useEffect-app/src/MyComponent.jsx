import React, {useState, useEffect} from 'react';

function MyComponent()
{
    const[count,setCount]= useState(0);
    const[color,setColor]= useState("green");

    // useEffect(()=>{
    //     document.title= `count: ${count}`;
    // }) // useEffect when we want to run useEffect every time when count changes

    // useEffect(()=>{
    //     document.title= `my counter program`;
    // },[]); // useEffect when we want to run only one time

    // useEffect(()=>{
    //     document.title= `count: ${count}`;
    // },[count]);

    useEffect(()=>{
        document.title= `count: ${count} ${color}`;
    },[count]); //when we want to run useEffect every time when during mount+when value(count) changes
    //here we have "count" in dependency array hence the title will change on mounting and with every dependecy value(count) change
    //useEffect will not take place when color changes cause "color" is not in dependency array
    function addCount()
    {
        setCount(c=>c+1);
    }

    function subCount()
    {
        setCount(c=>c-1);
    }

    function changeColor()
    {
        setColor(c=>c==="green"?"red":"green");
    }

    return(<>
    <p style={{color:color}}>Count: {count}</p>
    <button onClick={addCount}>Add</button>
    <button onClick={subCount}>Subtract</button>
    <button onClick={changeColor}>Change Color</button>
    </>)
}



export default MyComponent