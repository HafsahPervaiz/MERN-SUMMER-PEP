const cart = [
    {productId: 101,name: "Laptop",price: 55000,quantity: 1,category: "Electronics"},
    {productId: 102,name: "Mouse",price: 700,quantity: 2,category: "Accessories"},
    {productId: 103,name: "Keyboards",price: 1500,quantity: 1,category: "Accessories"},
    {productId: 104,name: "Monitor",price: 12000,quantity: 0,category: "Electronics"},
    {productId: 105,name: "USB Cable",price: 300,quantity: 3,category: "Accessories"},
    {productId: 106,name: "Office Chair",price: 6500,quantity: 1,category: "Furniture"},
];

const availableProducts = cart.filter((item) => {
    return item.quantity > 0;
});
console.log("Available Products:");
console.log(availableProducts);

const billItems = availableProducts.map((item) => {

    return {
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        itemTotal: item.price * item.quantity
    }

});
console.log("Bill Items:");
console.log(billItems);

const subtotal = billItems.reduce((total, item) => {

    return total + item.itemTotal;

},0);


console.log("Subtotal:", subtotal);


let finalAmount;

if(subtotal > 50000){

    finalAmount = subtotal - (subtotal * 10 / 100);

}
else{

    finalAmount = subtotal;

}


console.log("Final Amount:", finalAmount);
