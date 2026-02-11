import styled from "styled-components";

export const ProductContainer = styled.div`
    width: 16rem;
    background-color: ${props => props.theme['base-card']};
    border-radius: 6px 36px 6px 36px;
    padding: 0 24px 20px;

    display: flex;
    flex-direction: column;
    align-items: center;

    img {
        max-width: 120px;
        max-height: 120px;
        margin-top: -20px;
        margin-bottom: 12px;
    }

    h2 {
        font-size: 20px;
        font-weight: bold;
        font-family: 'Baloo 2';
        color: ${props => props.theme['base-subtitle']};
        margin-bottom: 8px;
    }

    article {
        display: flex;
        flex-direction: column;
        align-items: center;

        input {
            display: flex;
            justify-content: center;
            align-items: center;
            text-align: center;

            width: 72px;
            height: 38px;
            margin-right: 8px;

            border: none;
            border-radius: 6px;
            background-color: ${props => props.theme['base-button']};
        }

        button {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 38px;
            height: 38px;

            border: none;
            border-radius: 6px;
            background-color: ${props => props.theme['purple-dark']};
            cursor: pointer;
        }
    }
`

export const BottomProductSection = styled.div`
    display: flex;
    align-items: center;
    margin-top: 33px;
`

export const TagWrapper = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 4px;
    margin-bottom: 16px;
`

export const ProductTag = styled.span`
    display: flex;
    justify-content: center;
    align-items: center;
    width: fit-content;
    height: 21px;
    padding: 0 8px;
    font-size: 10px;

    background-color: ${props => props.theme['yellow-light']};
    color: ${props => props.theme['yellow-dark']};
    font-weight: bold;
    border-radius: 999px;
    text-transform: uppercase;
`

export const ProductDescription = styled.p`
    font-size: 14px;
    color: ${props => props.theme['base-label']};
    text-align: center;
`

export const ProductPrice = styled.p`
    font-size: 22px;
    font-weight: bold;
    font-family: 'Baloo 2';
    color: ${props => props.theme['base-text']};

    margin-right: 23px;

    &::before {
        content: 'R$ ';
        font-size: 14px;
        font-weight: normal;
        font-family: 'Roboto';
    }
`