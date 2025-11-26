async function addItem(userCart, item) {
    userCart.push(item)
}

async function calculateTotal(userCart) {
    const result = userCart.reduce((total, item) => total + item.subTotal(), 0)
    console.log(result)
}

async function deleteItem(userCart, name) {

}

async function removeItem(userCart, index) {

}



export { addItem, deleteItem, removeItem, calculateTotal }