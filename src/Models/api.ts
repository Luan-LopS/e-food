import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { RestaurentModel } from './Dados'

export const checkoutApi = createApi({
    reducerPath: 'checkoutApi',
    baseQuery: fetchBaseQuery({
    baseUrl: 'https://fake-api-havokk.vercel.app/api/efood/'
    }),
    endpoints: (builder) => ({
        getRestaurant: builder.query<RestaurentModel[], void>({
            query: () => 'restaurantes'
        }),
        sendOrder: builder.mutation({
            query: (orderData: any) => ({
            url: 'checkout', 
            method: 'POST',
            body: orderData,
            }),
        }),
    }),
})

export const { useSendOrderMutation, useGetRestaurantQuery } = checkoutApi


  //useEffect(()=>{
  //  fetch('https://api-ebac.vercel.app/api/efood/restaurantes')
  //  .then((res)=>res.json())
  //  .then((res)=> setRestaurant(res))
  //},[])