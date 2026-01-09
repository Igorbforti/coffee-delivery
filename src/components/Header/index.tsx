import { NavLink } from 'react-router-dom'
import coffeeLogo from '../../assets/coffee-logo.svg'
import { HeaderAddressContainer, HeaderContainer, HeaderLinksContainer } from './style'
import { ShoppingCart, MapPin } from 'phosphor-react'

export function Header() {
    return (
        <HeaderContainer>
            <NavLink to='/'>
                <img src={coffeeLogo} alt="" />
            </NavLink>
            <HeaderLinksContainer>
                <HeaderAddressContainer>
                    <MapPin size={22} weight='fill' color='#8047f8'/>
                    Endereco
                </HeaderAddressContainer>
                <NavLink to='/checkout' title='Checkout'>
                    <ShoppingCart size={22} weight='fill' color='#c47f17'/>
                </NavLink>
            </HeaderLinksContainer>
        </HeaderContainer>
    )
}