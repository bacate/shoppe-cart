async function addItem(userCart, item) {
    // adicionando um item no carrinho
    userCart.push(item)
}

async function calculateTotal(userCart) {
    console.log("\nTotal of cart is:")
    // percorro os itens do carrinho para fazer o calculo total
    const result = userCart.reduce((total, item) => total + item.subTotal(), 0)
    console.log(result)
}

async function deleteItem(userCart, name) {
    // buscando um item dentro do carrinho que corresponda ao que foi passado no parametro
    const index = userCart.findIndex((item) => item.name === name)

    // se o index nao for vazio
    if (index !== -1) {
        // a partir do indice encontrado, apago 1 depois dele
        userCart.splice(index, 1)
    }

}

async function removeItem(userCart, item) {
    // procuro pelo item dentro do carrinho pelo nome
    const indexFound = userCart.findIndex((p) => p.name == item.name)

    // verifico se existe o item no carrinho
    if (indexFound == -1) {
        console.log("Item nao encontrado!")
        return
    }

    // verifico se a quantidade do item que esta no carrinho é maior que 1
    if (userCart[indexFound].quantity > 1) {
        // diminuo um item do produto
        userCart[indexFound].quantity -= 1
        return
    }

    // se tiver somente uma unidade do item
    if (userCart[indexFound].quantity == 1) {
        // excluo o item do carrinho
        userCart.splice(indexFound, 1)
        return
    }

}

async function displayCart(userCart) {
    console.log("\nMy cart itens:")
    userCart.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name} | $${item.price} | x${item.quantity} | subtotal:${item.subTotal()}`)
    })

}

export { addItem, deleteItem, removeItem, calculateTotal, displayCart }