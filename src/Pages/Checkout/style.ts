import styled from "styled-components";

export const CheckoutMainContainer = styled.div`
    margin-top: 148px;
    margin-bottom: 40px;
    padding: 0 160px;

    display: flex;
    justify-content: center;
    gap: 32px;
`

export const SectionTitle = styled.p`
    font-size: 18px;
    font-weight: bold;
    font-family: 'Baloo 2';
    color: ${props => props.theme['base-subtitle']};
`   