import { NavLink, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux';
import { removeToken } from "../features/auth/authSlice"
import { useGetBasketQuery } from "../features/basket/basketApiSlice"
import { useEffect, useState } from 'react';
import '../cssPages/navbar.css';

const Navbar = () => {
    const { isUserLoggedIn, fullname, isAdmin } = useSelector((state) => state.auth)
    const { data, isLoading, refetch } = useGetBasketQuery(undefined, { skip: !isUserLoggedIn })
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const firstLetter = fullname?.substring(0, 1) ?? ''
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        if (isUserLoggedIn) refetch()
    }, [isUserLoggedIn, refetch])

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const counter = data?.[0]?.counter ?? 0

    const handleLogout = () => {
        dispatch(removeToken())
        navigate('/')
        setMenuOpen(false)
    }

    return (
        <>
        {/* ── Top Announcement Bar ── */}
        <div className="nav-topbar">
            <div className="nav-topbar-inner">
                <span>✦ משלוחים חינם ברכישה מעל 499 ש״ח ✦</span>
            </div>
        </div>

        {/* ── Main Navigation Bar ── */}
        <nav className={`main-navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="nav-container" dir="rtl">
                
                {/* צד ימין: לוגו ומיתוג */}
                <div className="nav-right">
                    <NavLink to="/" className="nav-logo" onClick={() => setMenuOpen(false)}>      
                        <span className="logo-text">Avenue</span>
                        <span className="logo-num">13</span>
                    </NavLink>
                </div>

               
                <div className="nav-center">
                    <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>טקסטיל לבית</NavLink>
                    <NavLink to="/products" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>מצעים</NavLink>
                    <NavLink to="/towel" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>מגבות</NavLink>
                    <NavLink to="/about" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>על המותג</NavLink>
                    {isAdmin && <NavLink to="/prodAdmin" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>ניהול</NavLink>}
                </div>

             
                <div className="nav-left">
                    {isUserLoggedIn ? (
                        <div className="nav-user-area">
                            <div className="user-avatar" title={fullname}>
                                {firstLetter.toUpperCase()}
                            </div>
                            
                            <NavLink to="/basket" className="nav-cart-wrapper" title="סל הקניות שלי">
                                <i className="pi pi-shopping-bag nav-cart-icon" />
                                {counter > 0 && (
                                    <span className="cart-badge-count">{counter}</span>
                                )}
                            </NavLink>

                            <button className="nav-btn-logout" onClick={handleLogout}>התנתק</button>
                        </div>
                    ) : (
                        <NavLink to="/login" className="nav-btn-login">כניסה / הרשמה</NavLink>
                    )}

                    {/* כפתור המבורגר למובייל */}
                    <button 
                        className="nav-burger" 
                        onClick={() => setMenuOpen(!menuOpen)} 
                        aria-label="תפריט"
                    >
                        <span className={menuOpen ? 'burger-line open' : 'burger-line'} />
                        <span className={menuOpen ? 'burger-line open' : 'burger-line'} />
                        <span className={menuOpen ? 'burger-line open' : 'burger-line'} />
                    </button>
                </div>

            </div>

            {menuOpen && (
                <div className="nav-drawer" dir="rtl">
                    <NavLink to="/" className="drawer-link" onClick={() => setMenuOpen(false)}>בית</NavLink>
                    <NavLink to="/products" className="drawer-link" onClick={() => setMenuOpen(false)}>מוצרים</NavLink>
                    <NavLink to="/about" className="drawer-link" onClick={() => setMenuOpen(false)}>על המותג</NavLink>
                    {isAdmin && <NavLink to="/prodAdmin" className="drawer-link" onClick={() => setMenuOpen(false)}>ניהול מוצרים</NavLink>}
                    {isUserLoggedIn ? (
                        <>
                            <NavLink to="/basket" className="drawer-link mobile-drawer-cart" onClick={() => setMenuOpen(false)}>
                                <span>סל קניות</span>
                                <div className="mobile-cart-badge-container">
                                    <i className="pi pi-shopping-bag" />
                                    {counter > 0 && <span className="mobile-cart-badge">{counter}</span>}
                                </div>
                            </NavLink>
                            <button className="drawer-link drawer-logout" onClick={handleLogout}>התנתק</button>
                        </>
                    ) : (
                        <NavLink to="/login" className="drawer-link" onClick={() => setMenuOpen(false)}>כניסה / הרשמה</NavLink>
                    )}
                </div>
            )}
        </nav>
        </>
    )
}

export default Navbar