import { addToCart } from "../cart/cart";
import type { Product } from "../interfaces/product.interface";

// --------------------------------------------
// 1. fetch api https://fakestoreapi.com/products
const getProducts = async () => {
    const response = await fetch('https://fakestoreapi.com/products');
    const products = await response.json() as Product[];
    return products;


}
// --------------------------------------------
// 2. render products
export const renderProductList = async () => {
    const products = await getProducts();

    const $productList = document.querySelector('#product-list') as HTMLDivElement;
    const $productTemplate = document.querySelector('#product-template') as HTMLTemplateElement;

    products.forEach((product) => {
        const clone = createProductCard(product, $productTemplate)
        $productList.appendChild(clone);
    })
}

// --------------------------------------------
// 2.1 crear card con template
const createProductCard = (product: Product, $productTemplate: HTMLTemplateElement) => {
    const { title, id, image, price } = product;

    const clone = $productTemplate.content.cloneNode(true) as HTMLDivElement;
    clone.querySelector('img')!.src = image;
    clone.querySelector('h2')!.textContent = title;
    clone.querySelector('span')!.textContent = price.toString();
    clone.querySelector('button')!.addEventListener("click", () => { addToCart({ title, price, id }) });
    return clone;
}