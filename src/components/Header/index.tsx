import { NavLink } from 'react-router-dom'
import coffeeLogo from '../../assets/coffee-logo.svg'
import { HeaderAddressContainer, HeaderContainer, HeaderLinksContainer, StyledNavLink } from './style'
import { ShoppingCart, MapPin } from 'phosphor-react'
import { useContext } from 'react'
import { ProductContext } from '../../contexts/ProductContext'

export function Header() {
    const {
        cartItems
    } = useContext(ProductContext)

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
                <StyledNavLink to='/checkout' title='Checkout'>
                    <ShoppingCart size={22} weight='fill' color='#c47f17'/>
                    {cartItems.length > 0 && <span>{cartItems.length}</span>}
                </StyledNavLink>
            </HeaderLinksContainer>
        </HeaderContainer>
    )
}