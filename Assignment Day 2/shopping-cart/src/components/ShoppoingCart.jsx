import React, { useState } from 'react'
import Styles from './css/ShoppingCart.module.css'

const ShoppingCart = () => {

    const products = [
        { id: 1, name: 'Laptop', price: 999 },
        { id: 2, name: 'Phone', price: 599 },
        { id: 3, name: 'Headphones', price: 199 }
    ];

    const [cart, setCart] = useState([]);

    // ADD TO CART
    const addToCart = (product) => {
        setCart([...cart, product]);
    };

    // REMOVE FROM CART
    const removeFromCart = (id) => {
        setCart(cart.filter(item => item.id !== id));
    };

    // CART SUMMARY
    const totalItems = cart.length;
    const totalPrice = cart.reduce((acc, item) => acc + item.price, 0);

    return (
        <div>
            <h1>Shopping Cart</h1>

            {/* PRODUCT LIST */}
            <div className={Styles.cardContainer}>
                {products.map((product) => (
                    <div key={product.id} className={Styles.card}>
                        <h3>{product.name}</h3>
                        <p>Price: {product.price}</p>
                        <button
                            onClick={() => addToCart(product)}
                            className={Styles.addCart}
                        >
                            Add to Cart
                        </button>
                    </div>
                ))}
            </div>

            {/* CART SUMMARY */}
            <div className={Styles.Summary}>

                <h2>Cart Summary</h2>
                <p>Total Items: {totalItems}</p>
                <p>Total Price: {totalPrice}</p>
            </div>

            {/* CART ITEMS */}

            <div className={Styles.cartItems}>           
            <h2>Cart Items</h2>
            <ul>
                {cart.map((item) => (
                    <li key={item.id}>
                        {item.name} - {item.price}
                        <button onClick={() => removeFromCart(item.id)}>Remove</button>
                    </li>
                ))}
            </ul>
            </div>
        </div>
    );
}

export default ShoppingCart;
