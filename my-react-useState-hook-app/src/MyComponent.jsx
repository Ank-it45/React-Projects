import React,{useState} from 'react';

function MyComponent()
{
    const [name, setName] = useState("Guest");
    const [age, setAge] = useState(0);
    const [isEmployed, setisEmployed] = useState(false);


    const updateName=() => {
        setName("Ankit");
    }

    const incrementAge=() => {
        setAge(age+2);
    }

    const empStatus=() => {
        setisEmployed(!isEmployed);
    }

    return(<div>
        <p>name: {name}</p>
        <button onClick={updateName}>Set Name</button>

        <p>age: {age}</p>
        <button onClick={incrementAge}>Increment Age</button>

        <p>Employment Status: {isEmployed ? "Yes" : "No"}</p>
        <button onClick={empStatus}>Click to know</button>
    </div>);
}

export default MyComponent