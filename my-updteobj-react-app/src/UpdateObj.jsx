import {useState} from 'react';

function UpdateObj()
{
    const [car, setCar] = useState({Year: 2026,
                                    Make: "Tata",
                                    Model:"Sierra"});

    function makeYearchange(event)
    {
        setCar(c=>({...car, Year: event.target.value}));
    }
    function makeMakechange(event)
    {
        setCar(c=>({...car, Make: event.target.value}));
    }
    function makeModelchange(event)
    {
        setCar(c=>({...car, Model: event.target.value}));
    }

    return(<div>
        <p>Your Car Name is: {car.Year} {car.Make} {car.Model}</p>
        <input type='number' value={car.Year} onChange={makeYearchange}/> <br />
        <input type='text' value={car.Make} onChange={makeMakechange}/> <br />
        <input type='text' value={car.Model} onChange={makeModelchange}/>
    </div>);
}

export default UpdateObj