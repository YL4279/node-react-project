import { useState, useEffect } from 'react'
import { useLoginMutation } from './authApiSlice'
import { setToken } from './authSlice'
import { useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"
import { jwtDecode } from "jwt-decode"
import { Divider } from 'primereact/divider';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import '../../cssPages/login.css'
import { useCallback } from 'react';



const Login = () => {

    const dispatch = useDispatch()
    const navigeate = useNavigate()

    const [loginFunc, { isError, error, isSuccess, isLoading, data }] = useLoginMutation()

    const [formData, setFormData] = useState({
        username: "",
        password: ""
    })

    const handleSignUp = useCallback(() => {
        navigeate("/register")
    },[navigeate])

    useEffect(() => {
        if (isSuccess) {   
            const userObj = jwtDecode(data.token)
           
             dispatch(setToken({token: data.token, isAdmin: userObj.role === "Admin",fullname:userObj.fullname}))

            navigeate("/")
        }
    }, [handleSignUp,data, dispatch, navigeate,isSuccess])

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({ ...formData, [name]: value })
    }

    const handleSubmit = (e) => {

        e.preventDefault()
        loginFunc(formData)
    }


    if(isLoading) return(<h1>טוען...</h1>)

    return (
        <div className="login-page">
            <h2 className="text-center text-brown mb-3">התחברות</h2>
            {isError && (
                    <div style={{ color: 'darkred', textAlign: 'center' }}>
                        {JSON.stringify(error)}
                    </div>
                )}
            <form className="login-card" onSubmit={(e) => handleSubmit(e)} >
                <div className="flex justify-content-center">
                    <div className="w-full md:w-5 flex flex-column align-items-center justify-content-center gap-3 py-5">
                        <div className="flex flex-column gap-2 w-12rem">
                            <label className="login-label" htmlFor="username">שם משתמש</label>
                            <InputText onChange={(e) => { handleChange(e) }} id="username" type="text" className="w-12rem" name="username" required />
                        </div>
                        <div className="flex flex-column gap-2 w-12rem">
                            <label className="login-label" htmlFor="password">סיסמה</label>
                            <InputText onChange={(e) => { handleChange(e) }} className="w-12rem" type="password" name="password" required />
                        </div>
                        <Button type='submit' label="התחבר" icon="pi pi-user" className="w-10rem mx-auto login-button"></Button>
                    </div>

                    <div className="w-full md:w-2">
                        <Divider layout="vertical" className="hidden md:flex">
                            <b>או</b>
                        </Divider>
                        <Divider layout="horizontal" className="flex md:hidden" align="center">
                            <b>OR</b>
                        </Divider>
                    </div>
                    <div className="w-full md:w-5 flex align-items-center justify-content-center py-5">
                        <Button onClick={handleSignUp} label="הרשמה" icon="pi pi-user-plus" className="w-10rem login-register-button"></Button>
                    </div>

                </div>
            </form>
        </div>
    )
}

export default Login




 


        

        