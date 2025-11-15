import apiSlice from "../../app/apiSlice";

const basketApiSlice= apiSlice.injectEndpoints({
    endpoints:(build)=>({
        getBasket:build.query({
            query:()=>({
                url:"api/basket"
            }),providesTags:["basket"]
        }),
        addToBasket:build.mutation({
            query:(product)=>({
                url:"api/basket",
                method:"POST",
                body:product
            }),invalidatesTags:["basket"]
        }),
        deleteBaket:build.mutation({
            query:(productId)=>({
                url:"api/basket",
                method:"DELETE",
                body:productId
            }),invalidatesTags:["basket"]
        })     
    })
})

export const {useAddToBasketMutation,useDeleteBaketMutation,useGetBasketQuery} = basketApiSlice