import { ProductContainer, ProductDescription, ProductPrice, ProductTag } from "./style"

import productImage from '../../../assets/product-image-1.svg'
import productImage2 from '../../../assets/product-image-2.svg'
import { ShoppingCart } from "phosphor-react"
// import { useState } from "react"

export function Product() {
    // const [cartItems, setCartItems] = useState([])

    function handleAddToCart(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
    }

    // function addItemToCart() {
    //     const newItem = {
    //         id: string,
    //         image: string,
    //         title: string,
    //         quantity: number,
    //         price: number
    //     }
    // }

    const productInfo = [
        {
            id: '1',
            productImage: productImage,
            productTag: {
                tradicional: 'tradicional'
            },
            producttitle: 'Expresso Tradicional',
            productDescription: 'O tradicional café feito com água quente e grãos moídos'
        },
        {
            id: '2',
            productImage: productImage2,
            productTag: {
                tradicional: 'tradicional',
            },
            producttitle: 'Expresso Americano',
            productDescription: 'Expresso diluído, menos intenso que o tradicional'
        },
        {
            id: '3',
            productImage: productImage,
            productTag: {
                tradicional: 'tradicional'
            },
            producttitle: 'Expresso Tradicional',
            productDescription: 'O tradicional café feito com água quente e grãos moídos'
        },
        {
            id: '4',
            productImage: productImage2,
            productTag: {
                tradicional: 'tradicional',
                gelado: 'gelado'
            },
            producttitle: 'Expresso Tradicional',
            productDescription: 'O tradicional café feito com água quente e grãos moídos'
        },
        {
            id: '5',
            productImage: productImage,
            productTag: {
                tradicional: 'tradicional',
                leite: 'com leite'
            },
            producttitle: 'Expresso Tradicional',
            productDescription: 'O tradicional café feito com água quente e grãos moídos'
        },
    ]

    return (
        <>
        {productInfo.map((item) => {
            return (
                <ProductContainer>
                    <form onSubmit={handleAddToCart} action="">
                        <img src={item.productImage} alt=""/>
                        <ProductTag>{item.productTag.tradicional}</ProductTag>
                        <h2>{item.producttitle}</h2>
                        <ProductDescription>{item.productDescription}</ProductDescription>
                        <div>
                            <ProductPrice>9,90</ProductPrice>
                            <input type="number" placeholder="1" min={1} max={10} name="quantity" />
                            <button><ShoppingCart size={22} color='white' weight="fill"/></button>
                        </div>
                    </form>
                </ProductContainer>
            )
        })}
        </>
    )
}