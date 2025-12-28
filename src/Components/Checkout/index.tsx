import { RootReducer } from "../../store"
import { useSelector } from "react-redux"
import Cart from "../Cart"
import Checkout from "./Checkout"
import Payments from "./Payments"
import Success from "./Success"

const Switch = () =>{

    const { checkout } = useSelector((state: RootReducer)=>state.cart)


    const renderStep = ()  => {
        switch (checkout.step) {
            case 'cart':
                return < Cart />
            case 'checkout':
                return < Checkout />
            case 'payment': 
                return < Payments />
            case 'success':
                return <Success />
            default:
                return null
        }
    }

    return(
        <>
            {renderStep()}
        </>
    )
}

export default Switch