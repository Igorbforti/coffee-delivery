import { BottomProductSection, ProductContainer, ProductDescription, ProductPrice, ProductTag, TagWrapper } from "./style"

import productImage from '../../../assets/product-image-1.svg'
import productImage2 from '../../../assets/product-image-2.svg'
import { ShoppingCart } from "phosphor-react"
import { useContext } from "react"
import { ProductContext } from "../../../contexts/ProductContext"

export function Product() {
    const {
        handleAddToCart
    } = useContext(ProductContext)

    const productInfo = [
        {
            id: '1',
            productImage: productImage,
            productTag: [ 'tradicional' ],
            producttitle: 'Expresso Tradicional',
            productDescription: 'O tradicional café feito com água quente e grãos moídos',
            productPrice: '9,90',
        },
        {
            id: '2',
            productImage: productImage2,
            productTag: [ 'tradicional' ],
            producttitle: 'Expresso Americano',
            productDescription: 'Expresso diluído, menos intenso que o tradicional',
            productPrice: '9,90',
        },
        {
            id: '3',
            productImage: productImage,
            productTag: [ 'tradicional' ],
            producttitle: 'Expresso Tradicional',
            productDescription: 'O tradicional café feito com água quente e grãos moídos',
            productPrice: '9,90',
        },
        {
            id: '4',
            productImage: productImage2,
            productTag: [ 'tradicional', 'gelado' ],
            producttitle: 'Expresso Gelado',
            productDescription: 'Café expresso servido com gelo e leite',
            productPrice: '9,90',
        },
        {
            id: '5',
            productImage: productImage,
            productTag: ['tradicional', 'com leite'],
            producttitle: 'Expresso Tradicional com Leite',
            productDescription: 'O tradicional café feito com água quente e grãos moídos, com leite adicionado',
            productPrice: '9,90',
        },
    ]

    return (
        <>
        {productInfo.map((item) => {
            return (
                <ProductContainer>
                    <article key={item.id}>
                        <img src={item.productImage} alt=""/>
                        <TagWrapper>
                            {item.productTag.map((tag: string) => (
                                <ProductTag key={tag}>{tag}</ProductTag>
                            ))}
                        </TagWrapper>
                        <h2>{item.producttitle}</h2>
                        <ProductDescription>{item.productDescription}</ProductDescription>
                        <BottomProductSection>
                            <ProductPrice>{item.productPrice}</ProductPrice>
                            <input type="number" placeholder="1" min={1} max={10} name="quantity" />
                            <button onClick={(event) => handleAddToCart(item, event)}><ShoppingCart size={22} color='white' weight="fill"/></button>
                        </BottomProductSection>
                    </article>
                </ProductContainer>
            )
        })}
        </>
    )
}