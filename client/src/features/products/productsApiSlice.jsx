import apiSlice from "../../app/apiSlice";

const productsApiSlice = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        getProducts: build.query({
            query: () => ({
                url: "api/product"
            }),
            providesTags: ["product"]
        }),

        getByIdProd:build.query({//לבדוקקקקקקקקקקקקקקקקקק
            query:(id)=>({
                 url: `api/product/${id}`
            })
        }),

        addProduct: build.mutation({
            query: (product) => ({
                url: "api/product",
                method: "POST",
                body: product
            }),  
            invalidatesTags: ["product"]      
        }),

        upProduct: build.mutation({
            query: (product) => ({
                url: "api/product",
                method: "PUT",
                body: product
            }),
            invalidatesTags: ["product"]     
        }),

        deleteProduct:build.mutation({
            query:(_id)=>({
                url: `api/product/${_id}`,
                method: "DELETE",
                body: _id
            }),
            invalidatesTags: ["product"]     
        })

    })
})


export const { useGetProductsQuery, useAddProductMutation, useUpProductMutation, useDeleteProductMutation, useGetByIdProdQuery } = productsApiSlice