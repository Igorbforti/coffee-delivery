import mainBanner from '../../assets/main-banner.svg'
import { Product } from './Product'
import { BannerSection, ProductSectionWrapper, ProductWrapper, SectionName } from './style'

export function Home() {
    return (
        <ProductSectionWrapper>
            <BannerSection src={mainBanner} alt="" />
            <SectionName>Nossos cafés</SectionName>
            <ProductWrapper>
                <Product />
            </ProductWrapper>
        </ProductSectionWrapper>
    )
}