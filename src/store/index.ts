import { configureStore } from "@reduxjs/toolkit";
import cartReducer  from './reducers/cart'
import { checkoutApi } from "../Models/api";

export const store  = configureStore({
    reducer:{
        cart: cartReducer,
        [checkoutApi.reducerPath]: checkoutApi.reducer
    },
    middleware: (getDefaultMiddleware)=>
        getDefaultMiddleware().concat(checkoutApi.middleware)
})

export type RootReducer  =  ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch