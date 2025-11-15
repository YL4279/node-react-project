import apiSlice from "../../app/apiSlice";

const authApiSlice=apiSlice.injectEndpoints({
    endpoints:(build)=>({
        register:build.mutation({
            query:(regsiterUser)=>({
                url:"api/user/register",
                method:"POST",
                body:regsiterUser
            })
        }),
        
        login:build.mutation({
            query:(loginUser)=>({
                url:'api/user/login',
                method:"POST",
                body:loginUser
            }),
            
        })
    })

})

export const {useLoginMutation,useRegisterMutation } = authApiSlice