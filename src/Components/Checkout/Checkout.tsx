import { useDispatch } from "react-redux"
import { nextStep,saveDeliveryData } from "../../store/reducers/cart"
import Button from "../Button"
import { Form, Cep, ContentButton } from './styles'
import { useFormik } from "formik"
import  *  as Yup  from  'yup'


const Checkout =()=>{
    const dispatch  = useDispatch()

    const backBottom = ()=>(
        dispatch(nextStep('cart'))
    )

    const form = useFormik({
        initialValues:{
            name: '',
            address:'',
            city:'',
            cep:'',
            addressNumber:'',
            complement:''
        },
        validationSchema: Yup.object({
            name: Yup.string().min(5, 'O nome precisa  ter no minimo 5 caracteres')
            .required('O campo é obrigatorio'),
            address:  Yup.string().min(8, 'Digite um endereço valido')
            .required('Informe o  endereço'),
            city: Yup.string().min(3,  'A  cidade deve ter no minimo 3 caracteres')
            .required('A cidade é  obrigatoria'),
            cep: Yup.string().matches(/^\d{5}-?\d{3}$/, 'CEP inválido')
            .required('O cep é obrigatorio'),
            addressNumber: Yup.string().matches(/^\d+$/, 'O número deve conter apenas dígitos')
            .required('O número obrigatorio'),
            complement: Yup.string().nullable().max(30, 'O complemento deve ter no maximo 30 caracteres')
        }),
        onSubmit: (values) =>{
            dispatch(saveDeliveryData(values))
            dispatch(nextStep('payment')); 
        }
    })

    const getError  = (text: keyof typeof form.values)=>{
        if (form.touched[text] && form.errors[text]) {
            return form.errors[text]
        }
        return null 
    }

    return(
            <Form onSubmit={form.handleSubmit}>
                <div>
                    <h3>Entrega</h3>
                    <div>
                        <label htmlFor="name">Quem irá receber</label>
                        <input onChange={form.handleChange} onBlur={form.handleBlur} id="name" type="text" name="name" value={form.values.name}/>
                        <small>{getError('name')}</small>
                    </div>
                    <div>
                        <label htmlFor="address">Endereço</label>
                        <input onChange={form.handleChange} onBlur={form.handleBlur} id="address" type="text" name="address" value={form.values.address} />
                        <small>{getError('address')}</small>
                    </div>

                    <div>
                        <label htmlFor="city">Cidade</label>
                        <input onChange={form.handleChange} onBlur={form.handleBlur} id="city" type="text" name="city" value={form.values.city}/>
                        <small>{getError('city')}</small>
                    </div>
                    <Cep>
                        <div>
                            <label htmlFor="cep">CEP</label>
                            <input onChange={form.handleChange} onBlur={form.handleBlur} id="cep" type="text" name="cep" value={form.values.cep}/>
                            <small>{getError('cep')}</small>
                        </div>
                        <div>
                            <label htmlFor="addressNumber">Número</label>
                            <input onChange={form.handleChange} onBlur={form.handleBlur} id="addressNumber" type="text" name="addressNumber" value={form.values.addressNumber}/>
                            <small>{getError('addressNumber')}</small>
                        </div>
                    </Cep>

                    <div>
                        <label htmlFor="complement">Complemento (opcional)</label>
                        <input onChange={form.handleChange} onBlur={form.handleBlur} id="complement" type="text" name="complement" value={form.values.complement}/>
                        <small>{getError('complement')}</small>
                    </div>
                </div>
                <ContentButton>
                    <Button variant="addCarrinho" >Continuar com o pagamemento</Button>
                    <Button type="button" variant="addCarrinho" onClick={backBottom}>Voltar voltar para o carrinho</Button> 
                </ContentButton>
                
            </Form>
        )
}

export default Checkout