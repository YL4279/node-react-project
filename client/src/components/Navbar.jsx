import { NavLink, useNavigate, } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux';
import { removeToken } from "../features/auth/authSlice"
import { Menubar } from 'primereact/menubar';
import { Badge } from 'primereact/badge';
import { Avatar } from 'primereact/avatar';
import { useGetBasketQuery } from "../features/basket/basketApiSlice"
import { useEffect } from 'react';

const Navbar = () => {
    const { isUserLoggedIn, fullname ,isAdmin} = useSelector((state) => state.auth)
    const { data, isLoading,refetch} = useGetBasketQuery(undefined,{skip: !isUserLoggedIn,})   
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const firstsLetters = fullname.substring(0, 1)
  

    useEffect(()=>{
        if(isUserLoggedIn)
           refetch()    
    },[isUserLoggedIn,refetch])

    if (isLoading) {
        return <div>טוען...</div>;
    }

    const counter = data?.[0]?.counter ?? 0;
    const itemRenderer = (item) => (
        <button className="flex align-items-center p-menuitem-link"
            onClick={item.command}
            disabled={item.disabled}
            style={{ background: 'none', border: 'none', padding: '0', cursor: 'pointer', color: 'inherit', marginLeft: '0px' }}
        >
            <span className={item.icon} />
            <span className="mx-1">{item.label}</span>
            {item.badge && <Badge className="ml-auto" value={item.badge} style={{ background: '#d2cac5ff', margin: '0' }} />}
            {item.shortcut && <span className="ml-auto border-1 surface-border border-round surface-100 text-xs p-2">{item.shortcut}</span>}
        </button >
    );

    const handleAdmin = () => {
        navigate("/prodAdmin")
    }

    const handleLogout = () => {
        dispatch(removeToken())
        navigate("/")
    }

    const items = [
        isUserLoggedIn&&{
            url: "/basket",
            icon: 'pi pi-cart-plus',
            disabled: !isUserLoggedIn,
            badge: counter,
            command: () => navigate("/basket"),
            template: itemRenderer
        },


        !isUserLoggedIn && {
            url: "/login",
            label: 'לחשבון',
            icon: 'pi pi-user'
        },

        isUserLoggedIn && {
            label: 'התנתק',
            icon: 'pi pi-sign-out',
            command: handleLogout,
            className: 'p-button-danger'
        },
        isAdmin && {
            label: 'לניהול המוצרים',
            icon: 'pi pi-user-edit',
            command: handleAdmin,
            className: 'p-button-danger'
        }

    ];

    const end = (

        <div style={{ display: 'flex', direction: 'row', gap: "0.6rem" }}>

            <NavLink to="/products" className="p-menuitem-link" style={{ color: "inherit" }}>
                <span style={{ marginInlineEnd: "0.5rem" }}>מוצרים</span>
            </NavLink>

            <NavLink to="/" className="p-menuitem-link" style={{ color: "inherit" }}>
                <span style={{ marginInlineEnd: "0.5rem" }}>בית</span>
                <span className="pi pi-home p-menuitem-icon" />
            </NavLink>
            {isUserLoggedIn && <Avatar label={firstsLetters} className="mr-2" shape="circle" style={{ backgroundColor: '#4b3a2f', color: 'white' }} />}

        </div>

    );

    return (
        <>
            <div className="card" >
                <Menubar model={items} end={end} />
            </div>
        </>
    )
}

export default Navbar