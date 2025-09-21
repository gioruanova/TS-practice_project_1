import type { CartItem, ItemAddToCart } from "../interfaces/cart-item.intarface";
import { renderCartList } from "./cart-list";

// 1. defino el cart (arr de cartitem)
export const cartArray: CartItem[] = JSON.parse(localStorage.getItem('cart') || '[]');




// 2. metodo para agregar item al carrito

export const addToCart = ({ title, price, id }: ItemAddToCart) => {

    const itemInCart = cartArray.find((cartItem) => cartItem.id === id);
    if (itemInCart) {
        itemInCart.quantity++;
    } else {
        cartArray.push({ title, id, price, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cartArray));
    renderCartList();
    console.log(cartArray);



}


// 3. metodo para quitar item al carrito
export const removeFromCart = (id: number) => {
    const itemIndex = cartArray.findIndex((cartItem) => cartItem.id === id);
    if (cartArray[itemIndex].quantity > 1) {
        cartArray[itemIndex].quantity--;
    } else {
        cartArray.splice(itemIndex, 1);
    }
    localStorage.setItem('cart', JSON.stringify(cartArray));
    renderCartList();


}

// 4. metodo para total del cart
export const getTotal = () =>
    cartArray.reduce((acc, item) => acc + item.price * item.quantity, 0);


