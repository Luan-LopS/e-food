import { Btn } from "./styles"

type Props = {
    variant: 'home' | 'default' | 'addCarrinho'
    onClick?: ()=>void
    children?: React.ReactNode,
    type?:'submit'| 'button'
}

const Button  = ({variant= 'default', onClick, children}:Props)=>(
    <Btn type="submit" variant={variant} onClick={onClick}>{children}</Btn>
)

export default Button