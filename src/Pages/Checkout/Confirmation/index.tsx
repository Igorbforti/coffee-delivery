import { CheckoutProductContainer, CheckoutRightWrapper, CheckoutTotalContainer, FinishOrder, Label, Price, ProductActionWrapper, ProductInfoWrapper, Row, Total, Value } from "./style";
import { Trash } from "phosphor-react";
import { useContext } from "react";
import { ProductContext } from "../../../contexts/ProductContext";

export function Confirmation() {
    const {
        cartItems
    } = useContext(ProductContext)

    function totalItemPrice() {
        const total = cartItems.reduce((acc, item) => {
            const price = parseFloat(item.productPrice.replace(',', '.'))
            return acc + price
        }, 0)

        return total.toFixed(2).replace('.', ',')
    }

    function totalPrice() {
        const itemTotal = totalItemPrice()
        const deliveryFee = 3.50
        const total = parseFloat(itemTotal.replace(',', '.')) + deliveryFee
        return total.toFixed(2).replace('.', ',')
    }

    console.log(cartItems)

    return (
        <CheckoutRightWrapper>
            {cartItems.map((item) => {
                return (
                    <CheckoutProductContainer>
                        <img src={item.productImage} alt="" />
                        <div>
                            <ProductInfoWrapper>
                                <span>{item.producttitle}</span>
                                <Price>R${item.productPrice}</Price>
                            </ProductInfoWrapper>
                            <ProductActionWrapper>
                                <input type="number" placeholder="1" min={1} max={10} />
                                <a href="#"><Trash size={16} color="#8047f8" />Remover</a>
                            </ProductActionWrapper>
                        </div>
                    </CheckoutProductContainer>
                )
            })}
            <CheckoutTotalContainer>
                <Row>
                    <Label>Total de itens</Label>
                    <Value>R$ {totalItemPrice()}</Value>
                </Row>
                <Row>
                    <Label>Entrega</Label>
                    <Value>R$ 3,50</Value>
                </Row>
                <Row>
                    <Total>Total</Total>
                    <Total>R$ {totalPrice()}</Total>
                </Row>
            </CheckoutTotalContainer>

            <FinishOrder>Confirmar pedido</FinishOrder>
        </CheckoutRightWrapper>
    )
}