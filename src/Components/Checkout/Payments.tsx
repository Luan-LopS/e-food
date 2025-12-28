import { useDispatch, useSelector } from "react-redux"
import { nextStep, saveOrder } from "../../store/reducers/cart"
import Button from "../Button"
import { Form, Cep, ContentButton, CVV } from './styles'
import { useFormik } from "formik"
import * as Yup from 'yup'
import { RootReducer } from "../../store"
import { useSendOrderMutation } from "../../Models/api"

const Payments =()=>{
    const [sendOrder,  { isLoading, isError,isSuccess}] = useSendOrderMutation()
    const deliveryData = useSelector((state:  RootReducer)=> state.cart.checkout.deliveryData)
    const cartItems = useSelector((state: RootReducer)=>state.cart.items)
    const dispatch  = useDispatch()

    const backBottom = ()=>(
        dispatch(nextStep('checkout'))
    )

    const form = useFormik({
        initialValues:{
            nameCard: '',
            numberCard: '',
            cvv: '',
            mounthCard: '',
            yearCard: ''
        },
        validationSchema: Yup.object({
            nameCard: Yup.string().min(5, 'Digite o nome do cartão corretamente')
            .required('Nome é obrigatorio'),
            numberCard: Yup.string().matches(/^\d{16}$/, 'O numero do  cartão deve ter 16 digitos')
            .required('O número do cartão é obrigatorio'),
            cvv: Yup.string().matches(/^\d{3}$/, 'O CVV  são três numeros')
            .required('CVV é obrigatorio'),
            mounthCard: Yup.string().matches(/^(0[1-9]|1[0-2])$/, 'Mês invalido')
            .required('O  mês é obrigatorio'),
            yearCard: Yup.string().matches(/^\d{4}$/, 'Ano invalido')
            .required('O ano é obrigatorio')
        }),
        onSubmit: async (values)=>{

        const orderData = {
            products: cartItems.map(item => ({
                id: item.id,
                price: item.preco
            })),
            delivery: {
                receiver: deliveryData.name,
                address: {
                description: deliveryData.address,
                city: deliveryData.city,
                zipCode: deliveryData.cep,
                number: Number(deliveryData.addressNumber),
                complement: deliveryData.complement || ''
                }
            },
            payment: {
                card: {
                name: values.nameCard,
                number: values.numberCard,
                code: Number(values.cvv),
                expires: {
                    month: Number(values.mounthCard),
                    year: Number(values.yearCard)
                }
                }
            }
            }

            try{
                const response = await sendOrder(orderData).unwrap()
                const json = response.json
                console.log(response, json)
                dispatch(saveOrder(response.orderId))
                dispatch(nextStep("success"))
            }  catch(erro){
                console.log('erro', erro)
            }
        }
    })

    const getError = (text: keyof typeof form.values)=>{
        if(form.touched[text] && form.errors[text]){
            return form.errors[text]
        }
        return null
    }

    return(
            <Form onSubmit={form.handleSubmit}>
                <div>
                    <h3>Pagamento - valor a pagar </h3>
                    <div>
                        <label htmlFor="nameCard">Nome no cartão</label>
                        <input id="nameCard" type="text" onChange={form.handleChange} 
                        onBlur={form.handleBlur} value={form.values.nameCard} />
                        <small>{getError('nameCard')}</small>
                    </div>
                    <CVV>
                        <div>
                            <label htmlFor="numberCard">Numero do cartão</label>
                            <input id="numberCard" type="text" onChange={form.handleChange} 
                            onBlur={form.handleBlur} value={form.values.numberCard} />
                            <small>{getError('numberCard')}</small>
                        </div>
                        <div>
                            <label htmlFor="cvv">CVV</label>
                            <input id="cvv" type="text" onChange={form.handleChange} 
                            onBlur={form.handleBlur} value={form.values.cvv} />
                            <small>{getError('cvv')}</small>
                        </div>
                    </CVV>
                    <Cep>
                        <div>
                            <label htmlFor="mounthCard">Mês de vencimento</label>
                            <input id="mounthCard" type="text" onChange={form.handleChange} 
                            onBlur={form.handleBlur} value={form.values.mounthCard} />
                            <small>{getError('mounthCard')}</small>
                        </div>
                        <div>
                            <label htmlFor="yearCard">Ano de  vencimento</label>
                            <input id="yearCard" type="text" onChange={form.handleChange}
                            onBlur={form.handleBlur} value={form.values.yearCard} />
                            <small>{getError('yearCard')}</small>
                        </div>
                    </Cep>
                </div>
                <ContentButton>
                    <Button variant="addCarrinho" >Finalizar pagamento</Button>
                    <Button type='button' variant="addCarrinho" onClick={backBottom}>Voltar para a edição de entereço</Button>
                </ContentButton>
            </Form>
        )
}

export default Payments