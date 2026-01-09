import styled from "styled-components";

export const CheckoutLeftWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
`

export const BaseCheckoutContainer = styled.div`
    width: 640px;
    height: fit-content;
    border-radius: 6px;
    padding: 40px;

    background-color: ${props => props.theme['base-card']};

    > div {
        display: flex;
        gap: 8px;
        margin-bottom: 32px;

        h1 {
            font-size: 16px;
            font-weight: 400;
            color: ${props => props.theme['base-subtitle']};
        }

        h2 {
            font-size: 14px;
            font-weight: 400;
            color: ${props => props.theme['base-text']};
        }
    }
`

export const AddressForm = styled.form`
    width: 100%;
    background: ${props => props.theme['base-card']};

    display: grid;
    grid-template-columns: repeat(12, 1fr);
    gap: 16px;
`

export const AddressField = styled.div<{ col : number }>`
    grid-column: span ${({ col }) => col};

    position: relative;

    span {
        font-size: 12px;
        font-style: italic;
        color: ${props => props.theme['base-label']};

        position: absolute;
        right: 12px;
        top: 50%;
        transform: translateY(-50%);
    }
`

export const Field = styled.input`
    width: 100%;
    height: 42px;
    padding: 0 12px;

    border-radius: 4px;
    border: 1px solid ${props => props.theme['base-button']};
    background: ${props => props.theme['base-input']};

    font-size: 14px;
    color: #333;

    &::placeholder {
        color: ${props => props.theme['base-label']};
    }
`

export const PaymentMethodButton = styled.button`
    display: flex;
    align-items: center;
    flex: 1;
    gap: 12px;

    width: 178px;
    height: 51px;
    padding: 16px;
    border: 0;
    border-radius: 6px;

    font-size: 12px;
    text-transform: uppercase;
    cursor: pointer;

    background-color: ${props => props.theme['base-button']};
    color: ${props => props.theme['base-text']};
`