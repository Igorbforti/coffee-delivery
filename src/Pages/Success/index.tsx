import { IllustrationImage, MainContainer, OrderInfo, Address, Payment, Shipping, SuccessWrapper } from "./style";
import illustration from '../../assets/success-illustration.svg';
import mapPinIcon from '../../assets/map-pin-icon.svg';
import dolarIcon from '../../assets/dolar-icon.svg';
import timerIcon from '../../assets/timer-icon.svg';  

export function Success() {
    return (
        <SuccessWrapper>
            <h1>Uhu! Pedido confirmado</h1>
            <h2>Agora é só aguardar que logo o café chegará até você</h2>

            <MainContainer>
                <OrderInfo>
                    <Address>
                        <div>
                            <img src={mapPinIcon} alt="" />
                        </div>
                        <div>
                            <span>Entrega em</span>
                            <strong>Rua João Daniel Martinelli, 102</strong>
                            <p>Farrapos - Porto Alegre, RS</p>
                        </div>
                    </Address>
                    <Shipping>
                        <div>
                            <img src={timerIcon} alt="" />
                        </div>
                        <div>
                            <span>Previsão de entrega</span>
                            <p>20 min - 30 min</p>
                        </div>
                    </Shipping>
                    <Payment>
                        <div>
                            <img src={dolarIcon} alt="" />
                        </div>
                        <div>
                            <span>Pagamento na entrega</span>
                            <p>Cartão de Crédito</p>
                        </div>
                    </Payment>
                </OrderInfo>
                <div>
                    <IllustrationImage src={illustration} alt="" />
                </div>
            </MainContainer>
        </SuccessWrapper>
    )
}