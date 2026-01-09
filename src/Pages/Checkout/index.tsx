import { Address } from "./Address";
import { Confirmation } from "./Confirmation";
import { CheckoutMainContainer, SectionTitle } from "./style";

export function Checkout() {
    return (
        <CheckoutMainContainer>
            <div>
                <SectionTitle>Complete seu pedido</SectionTitle>
                <Address/>
            </div>
            <div>
                <SectionTitle>Cafés selecionados</SectionTitle>
                <Confirmation/>
            </div>
        </CheckoutMainContainer>
    )
}