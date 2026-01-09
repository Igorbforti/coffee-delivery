import styled from "styled-components";

export const ProductSectionWrapper = styled.div`
    margin-top: 108px;
`

export const BannerSection = styled.img`
    width: 100%;
`

export const SectionName = styled.p`
    padding: 0 160px;
    margin-bottom: 54px;

    font-size: 32px;
    font-weight: 900;
    font-family: 'Baloo 2';
    color: ${props => props.theme['base-subtitle']};
`

export const ProductWrapper = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, [col-start] 256px [col-end]);
    /* grid-template-rows: repeat(2, 1fr); */
    grid-column-gap: 32px;
    grid-row-gap: 40px;
        
    justify-items: center;
    margin-bottom: 60px;
    padding: 0 10rem;
`