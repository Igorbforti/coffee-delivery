import { ProductContainer, ProductDescription, ProductPrice, ProductTag } from "./style"

import productImage from '../../../assets/product-image-1.svg'
import productImage2 from '../../../assets/product-image-2.svg'
import { ShoppingCart } from "phosphor-react"

export function Product() {

    const productInfo = [
        {
            productImage: productImage,
            productTag: {
                tradicional: 'tradicional'
            },
            producttitle: 'Expresso Tradicional',
            productDescription: 'O tradicional café feito com água quente e grãos moídos'
        },
        {
            productImage: productImage2,
            productTag: {
                tradicional: 'tradicional',
            },
            producttitle: 'Expresso Americano',
            productDescription: 'Expresso diluído, menos intenso que o tradicional'
        },
        {
            productImage: productImage,
            productTag: {
                tradicional: 'tradicional'
            },
            producttitle: 'Expresso Tradicional',
            productDescription: 'O tradicional café feito com água quente e grãos moídos'
        },
        {
            productImage: productImage2,
            productTag: {
                tradicional: 'tradicional'
            },
            producttitle: 'Expresso Tradicional',
            productDescription: 'O tradicional café feito com água quente e grãos moídos'
        },
        {
            productImage: productImage,
            productTag: {
                tradicional: 'tradicional'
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
                    <img src={item.productImage} alt="" />
                    <ProductTag>{item.productTag.tradicional}</ProductTag>
                    <h2>{item.producttitle}</h2>
                    <ProductDescription>{item.productDescription}</ProductDescription>
                    <form>
                        <ProductPrice>9,90</ProductPrice>
                        <input type="number" placeholder="0" min={1} max={10} />
                        <button><ShoppingCart size={22} color='white' weight="fill"/></button>
                    </form>
                </ProductContainer>
            )
        })}
        </>
    )
}