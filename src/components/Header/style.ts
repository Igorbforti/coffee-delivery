import styled from "styled-components";
import { NavLink } from 'react-router-dom'

export const HeaderContainer = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: fixed;
    width: 100%;
    background-color: white;
    z-index: 1;

    padding: 2rem 10rem;
`

export const HeaderLinksContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 12px;

    a {
        display: flex;
        justify-content: center;
        align-items: center;

        width: 2.5rem;
        height: 2.5rem;
        border-radius: 6px;
        background-color: ${props => props.theme['yellow-light']};
    }
`

export const HeaderAddressContainer = styled.span`
    width: 9rem;
    height: 2.5rem;
    padding: 8px;

    display: flex;
    justify-content: flex-start;
    align-items: center;
    gap: 4px;

    background-color: ${props => props.theme['purple-light']};
    border-radius: 6px;
    color: ${props => props.theme['purple-dark']};

`

export const StyledNavLink = styled(NavLink)`
    position: relative;

    span {
        position: absolute;
        top: -8px;
        right: -8px;
        display: flex;
        justify-content: center;
        align-items: center;
        width: 1.25rem;
        height: 1.25rem;

        border-radius: 50%;
        background-color: ${props => props.theme['yellow-dark']};
        color: ${props => props.theme['white']};
        font-size: 0.75rem;
        font-weight: bold;
    }
`