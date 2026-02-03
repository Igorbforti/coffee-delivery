import styled from "styled-components";

export const SuccessWrapper = styled.div`
    display: flex; 
    flex-direction: column;
    justify-content: center;
    margin-top: 148px;
    padding: 0 160px;

    h1 {
        font-family: 'Baloo 2', cursive;
        font-weight: 800;
        font-size: 32px;
        line-height: 130%;
        color: ${props => props.theme['yellow-dark']};
    }

    h2 {
        font-size: 20px;
        font-weight: 400;
        line-height: 130%;
        color: ${props => props.theme['base-subtitle']};
        margin-top: 4px;
    }
`;

export const MainContainer = styled.main`
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    margin-top: 2rem;
`;

export const OrderInfo = styled.div`
    display: flex;
    flex-direction: column;
    gap: 2rem;
    padding: 40px;
    border: 1px solid transparent;
    border-radius: 6px 36px;
    background: linear-gradient(${props => props.theme.background}, ${props => props.theme.background}) padding-box,
                linear-gradient(102.89deg, #DBAC2C 2.61%, #8047F8 98.76%) border-box;

    p {
        font-size: 16px;
        line-height: 130%;
        color: ${props => props.theme['base-text']};
    }
`

export const Address = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
`

export const Shipping = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;

p {
    font-weight: bold;
}
`

export const Payment = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;

p {
    font-weight: bold;
}
`

export const IllustrationImage = styled.img`
    width: 100%;
    height: 270px; 
`;