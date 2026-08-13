import List from "./List"
function App() {
  const fruits=[{id:1,name:"apple", cal:95},
                {id:2,name:"mango", cal:45},
                {id:3,name:"banana",cal:105},
                {id:4,name:"minions",cal:37}];

  const veg=[{id:5,name:"corn", cal:110},
             {id:6,name:"potato", cal:48},
             {id:7,name:"barly",cal:95},
             {id:8,name:"tamatar",cal:30}];

  return(<>
         {fruits.length>0 ? <List items={fruits} category="Fruits"/> : null}
         {veg.length>0 ? <List items={veg} category="Vegetables"/> : null}
         </>
  );
}

export default App
  