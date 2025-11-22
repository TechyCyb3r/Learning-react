import React, { useState } from 'react'

const Fruits = () => {
    const FruitsList = ["Apple", "Banana", "Mango", "Avocado", "Orange"];
    const [filteredFruits, setFilteredFruits] = useState(FruitsList);

    const showOnlyA = () => {
        const result = FruitsList.filter(fruit => fruit.startsWith("A"));
        setFilteredFruits(result);
    };

    const showAllFruits = () => {
        setFilteredFruits(FruitsList);
    };

    return (
        <div>
            <h1>Fruits List</h1>

            {/* Buttons */}
            <button onClick={showAllFruits}>Show All</button>
            <button onClick={showOnlyA}>Show Only A</button>

            <ul>
                {filteredFruits.map((fruit, index) => (
                    <li key={index}>{fruit}</li>
                ))}
            </ul>

            {/* Empty State */}
            {filteredFruits.length === 0 && <p>No fruits found</p>}
        </div>
    )
}

export default Fruits;
