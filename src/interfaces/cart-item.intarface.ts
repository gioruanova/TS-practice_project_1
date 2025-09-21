export interface CartItem {
    title: string;
    quantity: number;
    price: number;
    id: number
}

export interface ItemAddToCart {
    title: string,
    price: number,
    id: number
}