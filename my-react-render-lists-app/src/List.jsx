function List(props){
 
    const itemList= props.items;
    const categ=props.category;

    //fruits.sort((a,b)=> a.name.localeCompare(b.name)) //alphabeticals
    //fruits.sort((a,b)=> a.cal-b.cal) //numeric
    
    /*const lowCal= fruits.filter(fruit=>fruit.cal<100);

    const listItems=lowCal.map(lowCalf=><li key={lowCalf.name}/*key used to depict that each child in a list should be unique, 
        since we have unique fruits then we can use the names of the fruits itself to depict uniqueness 
        but if there would have been more than 1 common name then we must assign ids to each fruit
        >{lowCalf.name}: &nbsp;
        <b>{lowCalf.cal}</b></li>);
    return(<ul>{listItems}</ul>); */

    const listItems=itemList.map(item=><li key={item.name}
        >{item.name}: &nbsp;
        <b>{item.cal}</b></li>);
    return(<>
    <h1 className="list-category">{categ}</h1>
    <ol className="list-items">{listItems}</ol>
    </>
    );
}

List.defaultProps={
    category: "category",
    items: []
}

export default List