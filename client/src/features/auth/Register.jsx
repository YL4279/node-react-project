import { useState, useEffect } from 'react'
import { useRegisterMutation } from './authApiSlice'
import {  useNavigate } from "react-router-dom"
import { Divider } from 'primereact/divider';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { InputMask } from "primereact/inputmask";
import { useCallback } from 'react';
import '../../cssPages/Register.css'
import { useRef } from 'react';
import { Toast } from 'primereact/toast';


const Register = () => {
    const navigate = useNavigate()
    const toast = useRef(null);

    const [registerFunc, { isError, isSuccess, isLoading, error }] = useRegisterMutation()

    const [formData, setFormData] = useState({
        username: "",
        password: "",
        fullname: "",
        email: "",
        phone: ""
    })

    const handleLogin = useCallback((e) => {
        navigate("/login")

    }, [navigate])


    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({ ...formData, [name]: value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        registerFunc(formData)

    }

    useEffect(() => {
        if (isError) {  
            toast.current.show({
                severity: 'error', summary: 'Error',
                detail: error.data.message, life: 3000
            })}

        if (isSuccess) {
            
            toast.current.show({
                severity: 'success', summary: 'Success',
                detail: 'הרשמתך נקלטה בהצלחה.\n שמחים שהצטרפת אלינו:).', life: 3000
            })
            setTimeout(() => {
                navigate("/login");
            }, 2000);
        }
    }, [isSuccess, handleLogin, navigate,isError,error])

    if (isLoading) return (<h2>טוען....</h2>)


    return (
        <div className="register-page">
            <Toast ref={toast} />
            <h2 className="text-center text-brown mb-3">הרשמה</h2>
            <form className="register-card" onSubmit={(e) => handleSubmit(e)}>
                <div className="flex justify-content-center">
                    <div className="w-full md:w-5 flex flex-column align-items-center justify-content-center gap-3 py-5">
                        <div className="flex flex-column gap-2 w-12rem">
                            <label className="register-label" htmlFor="username">שם משתמש</label>
                            <InputText onChange={(e) => { handleChange(e) }} id="username" type="text" className="w-12rem" name="username" required />
                        </div>


                        <div className="flex flex-column gap-2 w-12rem">

                            <label className="register-label" htmlFor="password">סיסמה</label>
                            <InputText onChange={(e) => { handleChange(e) }} toggleMask type="password" className="w-12rem" name="password" required />
                        </div>

                        <div className="flex flex-column gap-2 w-12rem">
                            <label className="register-label" htmlFor="fullname">שם מלא</label>
                            <InputText onChange={(e) => { handleChange(e) }} id="fullname" type="text" className="w-12rem" name="fullname" required />
                        </div>

                        <div className="flex flex-column gap-2 w-12rem">
                            <label className="register-label" htmlFor="email">אימייל</label>
                            <InputText onChange={(e) => { handleChange(e) }} id="email" type="email" className="w-12rem" name="email" required />
                        </div>
                        <div className="flex flex-column gap-2 w-12rem mb-2">
                            <label className="register-label" htmlFor="phone">טלפון</label>
                            <InputMask
                                value={formData.phone}
                                onChange={handleChange}
                                id="phone"
                                name="phone"
                                mask="999-999-9999"
                                placeholder="999-999-9999"
                                className="w-12rem"
                                required
                            />
                        </div>
                        <Button type='submit' label="הרשמה" icon="pi pi-user-plus" className="w-10rem mx-auto register-button"></Button>
                    </div>
                    <div className="w-full md:w-2">
                        <Divider layout="vertical" className="hidden md:flex">
                            <b>OR</b>
                        </Divider>
                        <Divider layout="horizontal" className="flex md:hidden" align="center">
                            <b>OR</b>
                        </Divider>
                    </div>
                    <div className="w-full md:w-5 flex align-items-center justify-content-center py-5">
                        <Button onClick={handleLogin} label="התחברות" icon="pi pi-user" className="w-10rem register-login-button"></Button>
                    </div>

                </div>
            </form>
        </div>
    )

}

export default Register



