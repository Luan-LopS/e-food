import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { FoodItems } from "../../Models/Dados";
import { FastField } from "formik";

export  type Step =  'cart' | 'checkout' | 'payment' |  'success'


interface CheckoutState{
    deliveryData:{
        name: string
        address: string
        city: string
        cep: string
        addressNumber: string
        complement?: string
    }
    order: string
    step : Step
}

type  CartState  =  {
    items: FoodItems[]
    isOpen:  boolean
    checkout: CheckoutState
}

const initialState: CartState = {
    items: [],
    isOpen: false,
    checkout: {
        deliveryData:{   
            name: '',
            address:'',
            city:'',
            cep:'',
            addressNumber:'',
            complement:''
        },
        order: '',
        step: 'cart'
    }
}

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers:  {
        add: (state,  action: PayloadAction<FoodItems>)=>{
            state.items.push(action.payload)
        },
        remove:(state, action: PayloadAction<number>)=>{
            state.items = state.items.filter(item => item.id !== action.payload)
        },
        open:(state) =>{
            state.isOpen = true
        },
        close:(state)=>{
            state.isOpen = false
        },
        nextStep:(state, action: PayloadAction<Step>)=>{
            state.checkout.step = action.payload
        },
        saveDeliveryData: (state, action: PayloadAction<CheckoutState['deliveryData']>)=>{
            state.checkout.deliveryData = action.payload
        },
        saveOrder: (state, action: PayloadAction<string>)=>{
            state.checkout.order = action.payload
        },
        resetCart: (state)=>{
            state.items=[]
            state.checkout.step= 'cart'
            state.checkout.order= ''
            state.isOpen = false
            state.isOpen = false
            state.checkout.deliveryData={
                name:'',
                address: '',
                addressNumber: '',
                cep: '',
                city: '',
                complement: '',
            }
        }

    }
})

export const { add, open, close, remove, nextStep, saveDeliveryData, saveOrder, resetCart}  = cartSlice.actions
export default cartSlice.reducer