import {createSlice} from "@reduxjs/toolkit"

const authSlice = createSlice({
    name:"auth",
    initialState:{
        token:localStorage.getItem("token") || "",
        isUserLoggedIn:localStorage.getItem("token")?true: false,
        isAdmin:localStorage.getItem("isAdmin")?true : false,
        fullname:localStorage.getItem("fullname") || ""
    },
    reducers:{
        setToken:(state, action)=>{
            const token = action.payload.token
            const fullname = action.payload.fullname
            state.isAdmin= action.payload.isAdmin
            state.token = token
            state.isUserLoggedIn = true
            state.fullname = fullname
            if(state.isAdmin)
            localStorage.setItem("isAdmin",state.isAdmin)
            localStorage.setItem("token",token)
            localStorage.setItem("fullname",fullname)
        },
        removeToken:(state)=>{
            state.token =""
            state.isUserLoggedIn = false
            state.isAdmin = false
            localStorage.clear()
        },
    }
})

export const {setToken, removeToken} = authSlice.actions
export default authSlice.reducer