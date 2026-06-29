const cartItems =[
    {product_name: "Laptop",
        price: 60000,
        quantity: 4
    }, 
    {product_name: "pendrive",
        price: 500,
        quantity: 3
    },
    
     {product_name: "Laptop_Bag",
        price: 800,
        quantity: 4
    },
    {product_name: "Shampoo",
        price: 45,
        quantity: 1
    },

    {product_name: "Maggie",
        price: 15,
        quantity: 10
    },
];

const totalAmount = cartItems. reduce((total, item) =>{
    return total + (item.price * item.quantity);    
},0);

console.log("Total Amount:", totalAmount);

const totalItems = cartItems.reduce((total, item) => {
    return total + item.quantity;
},0);

console.log("total Items:", totalItems);