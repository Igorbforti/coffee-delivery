import styled from "styled-components";

export const CheckoutRightWrapper = styled.div`
    width: 448px;
    border-radius: 6px 44px;
    padding: 16px 40px 40px;

    background-color: ${props => props.theme['base-card']};
`

export const CheckoutProductContainer = styled.div`
    display: flex;
    gap: 20px;

    padding: 24px 0;
    border-bottom: 1px solid ${props => props.theme['base-button']};

    img {
        width: 64px;
    }

    > div {
        width: 100%;
        display: flex;
        flex-direction: column;   
        gap: 8px;
    }

    span {
        font-size: 16px;
        line-height: 130%;
        color: ${props => props.theme['base-subtitle']};
    }

    input {
        text-align: center;

        width: 72px;
        height: 32px;

        border: none;
        border-radius: 6px;
        background-color: ${props => props.theme['base-button']};
    }

    a {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 4px;

        width: 91px;
        height: 32px;
        border-radius: 6px;

        font-size: 12px;
        text-transform: uppercase;
        text-decoration: none;
        text-align: center;
        
        background-color: ${props => props.theme['base-button']};
        color: ${props => props.theme['base-text']};
    }
`

export const ProductInfoWrapper = styled.div`
    display: flex;
    justify-content: space-between;
`

export const ProductActionWrapper = styled.div`
    display: flex;
    gap: 8px;
`

export const Price = styled.span`
    color: ${props => props.theme['base-text']};
    font-weight: bold;
`

export const CheckoutTotalContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;

    margin: 24px 0;
`

export const Row = styled.div`
    display: flex;
    justify-content: space-between;
`

export const Label = styled.span`
    font-size: 14px;
    color: ${props => props.theme['base-text']};
`

export const Value = styled.span`
    font-size: 16px;
    color: ${props => props.theme['base-text']};
`   

export const Total = styled.span`
    font-size: 20px;
    font-weight: bold;
    color: ${props => props.theme['base-subtitle']};
`

export const FinishOrder = styled.button`
    width: 100%;
    height: 46px;
    border: none;
    border-radius: 6px;
    background-color: ${props => props.theme['yellow']};
    color: ${props => props.theme['white']};
    font-size: 14px;
    font-weight: bold;
    text-transform: uppercase;
    cursor: pointer;
`