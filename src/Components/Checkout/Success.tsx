import { useDispatch, useSelector } from "react-redux"
import Button from "../Button"
import { Success as Container } from './styles'
import { RootReducer } from "../../store"
import { resetCart } from "../../store/reducers/cart"
import React from "react"



const Success =()=>{
    const dispatch = useDispatch()
    const next = ()=>{
        dispatch(resetCart())
    }
    const orderState = useSelector((state: RootReducer)=>state.cart.checkout.order)
    const [order] = React.useState(orderState)

    return(
            <>
                <Container>
                    <h3>Pedido realizado - {order}</h3>
                    <div>
                        <p>Estamos felizes em informar que seu pedido já está em processo de preparação e, em breve,
                        será entregue no endereço fornecido.</p><br />
                        <p>Gostaríamos de ressaltar que nossos entregadores não estão autorizados a realizar cobranças extras. </p><br />
                        <p>Lembre-se da importância de higienizar as mãos após o recebimento do pedido, garantindo assim sua 
                            segurança e bem-estar durante a refeição.</p><br />
                        <p>Esperamos que desfrute de uma deliciosa e agradável experiência gastronômica. Bom apetite!</p>
                        <br />
                    </div>
                </Container>
                    <Button variant="addCarrinho" onClick={next}>Concluido</Button>
            </>
        )
}

export default Success
