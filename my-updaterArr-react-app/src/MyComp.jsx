import { use, useState } from "react";

//1. ARRAY UPDATER FUNCTION

// function MyComp()
// {
//     const[fruits,setFruits] = useState(["Apple","Banana","Mango"]);
//     const[message, setMessage] = useState("");

//     function addFruit()
//     {
//         const newFruit = document.getElementById("fruitInput").value;
//         document.getElementById("fruitInput").value="";
//         setFruits(f=>[...f,newFruit]);
//     }   

//     function removeFruit()
//     {
//         const remFruit = document.getElementById("fruitRem").value;
//         document.getElementById("fruitRem").value="";
//         if (!fruits.includes(remFruit)) {
//         setMessage(`${remFruit} does not exist in the list.`);
//         return;
//         }

//         setFruits(f=>f.filter(fruit => fruit !== remFruit));
//         setMessage("");
//     } 


//     return(<div>
//         <h2>List of Fruits</h2>
//         <ul>
//             {fruits.map((fruit,index) => <li key={index}>{fruit}</li>)}
//         </ul>
//         <input type="text" id="fruitInput" placeholder="Enter fruit name"/>
//         <button onClick={addFruit} >Add Fruit</button>
//         <input type="text" id="fruitRem" placeholder="Enter fruit name"/>
//         <button onClick={removeFruit} >Remove Fruit</button>
//         <p>{message}</p>
//     </div>);
// }

//2. ARRAY of OBJECT UPDATER FUNCTION

function MyComp(){
    const [cars, setCars] =useState([]);
    const [year, setYear] = useState(new Date().getFullYear());
    const [brand, setBrand] =useState("");
    const [model,setModel] =useState("");

    function handleCars()
    {
        const newCar = {yr: year,
                        brnd: brand,
                        mdl: model
                       }

        setCars(c=> [...c,newCar])
    }
    
    function handleRemovecars(index)
    {
        setCars(c=>c.filter((_,i)=> i !== index));
    }

    function handleYear(e)
    {
        setYear(e.target.value);
    }

    function handleBrand(e)
    {
        setBrand(e.target.value);
    }

    function handleMOdel(e)
    {
        setModel(e.target.value);
    }

    return(
        <div>
            <h1>List of Car Objects</h1>
            <ul>
                {cars.map((car,index)=>
                <li key={index} onClick={()=>handleRemovecars(index)}>
                    {car.yr} {car.brnd} {car.mdl}
                </li>)}
            </ul>


            <input type="number" value={year} onChange={handleYear}/> <br />
            <input type="text" value={brand} onChange={handleBrand} placeholder="Enter brand name"/> <br />
            <input type="text" value={model} onChange={handleMOdel} placeholder="Enter model name"/> <br />
            <button onClick={handleCars}>Add Car</button>
        </div>
    );

}


export default MyComp;