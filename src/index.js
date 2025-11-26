import createItem from "./services/itens.js"
import * as cartService from "./services/cart.js"

const myCart = []
const myWishlist = []

console.log("Bem vindo ao carrinho da shoppe!")

const item1 = await createItem("ferrari", 10.90, 1)
const item2 = await createItem("lamborginni", 31.90, 3)

await cartService.addItem(myCart, item1)
await cartService.addItem(myCart, item2)

console.log("O total do carrinho foi:")

await cartService.calculateTotal(myCart);
