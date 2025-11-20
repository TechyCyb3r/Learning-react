function List(props) {
    // const fruits = [
    //                 {id: 1, name:'Apple', calories:52},
    //                 {id: 2, name:'Cherry', calories:50},
    //                 {id: 3, name:'Banana', calories:89},
    //                 {id: 4, name:'Date', calories:282},
    //                 {id: 5, name:'Elderberry', calories:73}
    //             ];
    const category = props.category;
    const itemList = props.items;
    // fruits.sort((a,b) => a.name.localeCompare(b.name)); // Sort fruits by name in ascending order
    // props.sort((a,b) => b.name.localeCompare(a.name)); // Sort fruits by name in descending order
    // fruits.sort((a,b) => a.calories - b.calories); // Sort fruits by calories in ascending order
    // fruits.sort((a,b) => b.calories - a.calories); // Sort fruits by calories in descending order

    // const lowCalorieFruits = fruits.filter(fruit => fruit.calories < 100); // Filter fruits with less than 100 calories
    // const highCalorieFruits = fruits.filter(fruit => fruit.calories >= 100); // Filter fruits with less than 100 calories

    const listItems = itemList.map(item =>  <li key={item.id}>
                                            {item.name}: &nbsp;
                                            <b>{item.calories}</b></li>)
    return (
        <>
            <h2>{category}</h2>
            <ol>{listItems}</ol>
        </>
    );
}

List.defaultProps = {
    category: "Category",
    item: [],
}

export default List