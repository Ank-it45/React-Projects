import React, {useState} from 'react';

function MyComponent(){
    const [name,setName]= useState("guest");
    const [quant, setQuant] = useState(1);
    const [comment,setComment]=useState("");
    const [pay, setPay]= useState("")
    const [shipping, setShipping] = useState("Delivery");

    function handleNameChange(event){
        setName(event.target.value);
    }

    function quantChange(event){
        setQuant(event.target.value);
    }

    function commentChange(event){
        setComment(event.target.value);
    }

    function payChange(event){
        setPay(event.target.value);
    }

    function shipHandling(event){
        setShipping(event.target.value);
    }

    return(<div>
        <input value={name} onChange={handleNameChange}/>
        <p>Name: {name}</p>

        <input value={quant} onChange={quantChange} type='number'/>
        <p>Quantity: {quant}</p>

        <textarea value={comment} onChange={commentChange} placeholder='Enter delivery instruction'/>
        <p>Comment: {comment}</p>

        <select value={pay} onChange={payChange}>
             <option value="">Select an option</option>
             <option value="Visa">Visa</option>
             <option value="Mastercard">Mastercard</option>
             <option value="Giftcard">Giftcard</option>
        </select>
        <p>Payment: {pay}</p>

        <label>
            <input type="radio" value="Pick Up" checked={shipping ==="Pick Up"} onChange={shipHandling}/>
            Pick Up
        </label>
        <label>
            <input type="radio" value="Delivery" checked={shipping ==="Delivery"} onChange={shipHandling}/>
            Delivery
        </label>
        <p>Shipping: {shipping}</p>
    </div>);
}

export default MyComponent