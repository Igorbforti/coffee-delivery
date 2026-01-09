import { Bank, CreditCard, CurrencyDollar, MapPinLine, Money } from "phosphor-react";
import { AddressField, AddressForm, BaseCheckoutContainer, CheckoutLeftWrapper, Field, PaymentMethodButton } from "./style";

export function Address() {
    return (
        <CheckoutLeftWrapper>
            <BaseCheckoutContainer>
                <div>
                    <MapPinLine size={22} color="#c47f17"/>
                    <div>
                        <h1>Endereço de Entrega</h1>
                        <h2>Informe o endereço onde deseja receber seu pedido</h2>
                    </div>
                </div>

                <AddressForm>
                    <AddressField col={5}>
                        <Field type="text" placeholder="CEP"/>
                    </AddressField>
                    <AddressField col={12}>
                        <Field type="text" placeholder="Rua"/>
                    </AddressField>
                    <AddressField col={5}>
                        <Field type="text" placeholder="Número"/>
                    </AddressField>
                    <AddressField col={7}>
                        <Field type="text" placeholder="Complemento" />
                        <span>Opcional</span>
                    </AddressField>
                    <AddressField col={5}>
                        <Field type="text" placeholder="Bairro"/>
                    </AddressField>
                    <AddressField col={5}>
                        <Field type="text" placeholder="Cidade"/>
                    </AddressField>
                    <AddressField col={2}>
                        <Field type="text" placeholder="UF"/>
                    </AddressField>
                </AddressForm>
            </BaseCheckoutContainer>
            <BaseCheckoutContainer>
                <div>
                    <CurrencyDollar size={22} color="#8047f8" />
                    <div>
                        <h1>Pagamento</h1>
                        <h2>O pagamento é feito na entrega. Escolha a forma que deseja pagar</h2>
                    </div>
                </div>
                <div>
                    <PaymentMethodButton><CreditCard size={16} color="#8047f8" />Cartão de crédito</PaymentMethodButton>
                    <PaymentMethodButton><Bank size={16} color="#8047f8"/>Cartão de débito</PaymentMethodButton>
                    <PaymentMethodButton><Money size={16} color="#8047f8" />Dinheiro</PaymentMethodButton>
                </div>
            </BaseCheckoutContainer>
        </CheckoutLeftWrapper>
    )
}