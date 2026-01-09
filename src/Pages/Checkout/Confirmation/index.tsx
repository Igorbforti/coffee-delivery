import { CheckoutProductContainer, CheckoutRightWrapper, CheckoutTotalContainer, FinishOrder, Label, Price, ProductActionWrapper, ProductInfoWrapper, Row, Total, Value } from "./style";

import productImage from '../../../assets/product-image-1.svg'
import { Trash } from "phosphor-react";

export function Confirmation() {
    return (
        <CheckoutRightWrapper>
            <CheckoutProductContainer>
                <img src={productImage} alt="" />
                <div>
                    <ProductInfoWrapper>
                        <span>Expresso Tradicional</span>
                        <Price>R$9,90</Price>
                    </ProductInfoWrapper>
                    <ProductActionWrapper>
                        <input type="number" placeholder="0" min={1} max={10} />
                        <a href="#"><Trash size={16} color="#8047f8" />Remover</a>
                    </ProductActionWrapper>
                </div>
            </CheckoutProductContainer>

            <CheckoutProductContainer>
                <img src={productImage} alt="" />
                <div>
                    <ProductInfoWrapper>
                        <span>Expresso Tradicional</span>
                        <Price>R$9,90</Price>
                    </ProductInfoWrapper>
                    <ProductActionWrapper>
                        <input type="number" placeholder="0" min={1} max={10} />
                        <a href="#"><Trash size={16} color="#8047f8" />Remover</a>
                    </ProductActionWrapper>
                </div>
            </CheckoutProductContainer>

            <CheckoutTotalContainer>
                <Row>
                    <Label>Total de itens</Label>
                    <Value>R$ 29,70</Value>
                </Row>
                <Row>
                    <Label>Entrega</Label>
                    <Value>R$ 3,50</Value>
                </Row>
                <Row>
                    <Total>Total</Total>
                    <Total>R$ 33,20</Total>
                </Row>
            </CheckoutTotalContainer>

            <FinishOrder>Confirmar pedido</FinishOrder>
        </CheckoutRightWrapper>
    )
}