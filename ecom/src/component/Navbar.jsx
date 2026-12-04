import React, { useEffect, useState, useRef } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'

import { useDispatch, useSelector } from 'react-redux'

import { getSetting } from "../Redux/ActionCreators/SettingActionCreator"
import { getCart } from "../Redux/ActionCreators/CartActionCreator"
import { getWishlist } from "../Redux/ActionCreators/WishlistActionCreator"

export default function Navbar() {
    let [settingData, setSettingData] = useState({
        siteName: import.meta.env.VITE_APP_SITE_NAME,
        address: import.meta.env.VITE_APP_ADDRESS,
        map1: import.meta.env.VITE_APP_MAP1,
        email: import.meta.env.VITE_APP_EMAIL,
        phone: import.meta.env.VITE_APP_PHONE,
        whatsapp: import.meta.env.VITE_APP_WHATSAPP,
        facebook: import.meta.env.VITE_APP_FACEBOOK,
        twitter: import.meta.env.VITE_APP_TWITTER,
        linkedin: import.meta.env.VITE_APP_LINKEDIN,
        instagram: import.meta.env.VITE_APP_INSTAGRAM,
        youtube: import.meta.env.VITE_APP_YOUTUBE,

    })
    let SettingStateData = useSelector(state => state.SettingStateData)
    let CartStateData = useSelector(state => state.CartStateData)
    let WishlistStateData = useSelector(state => state.WishlistStateData)
    let dispatch = useDispatch()

    let navigate = useNavigate()
    let location = useLocation()
    let [searchTerm, setSearchTerm] = useState("")

    function closeMobileMenu() {
        const collapseEl = document.getElementById("navbarCollapse")
        if (collapseEl && collapseEl.classList.contains("show")) {
            const bsCollapse = window.bootstrap && window.bootstrap.Collapse
                ? window.bootstrap.Collapse.getInstance(collapseEl)
                : null
            if (bsCollapse) {
                bsCollapse.hide()
            } else {
                collapseEl.classList.remove("show", "collapsing")
                collapseEl.style.height = ""
            }
            setTimeout(() => {
                if (collapseEl.classList.contains("show")) {
                    collapseEl.classList.remove("show", "collapsing")
                    collapseEl.style.height = ""
                }
            }, 400)
        }
        const toggler = document.querySelector('[data-bs-target="#navbarCollapse"]')
        if (toggler) {
            toggler.setAttribute("aria-expanded", "false")
            toggler.classList.add("collapsed")
        }
    }

    useEffect(() => {
        closeMobileMenu()
        setUserDropdownOpen(false)
    }, [location.pathname, location.search])

    function handleSearchSubmit(e) {
        e.preventDefault()
        if (searchTerm.trim()) {
            closeMobileMenu()
            navigate(`/shop?search=${encodeURIComponent(searchTerm.trim())}`)
            setSearchTerm("")
        }
    }

    function logOut() {
        closeMobileMenu()
        localStorage.clear()
        navigate('/login')
    }

    let [userDropdownOpen, setUserDropdownOpen] = useState(false)
    let dropdownRef = useRef(null)

    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setUserDropdownOpen(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    let currentUserId = localStorage.getItem("userid")
    let loadedUserRef = useRef(null)
    let cartCount = Array.isArray(CartStateData) ? CartStateData.filter(x => String(x.user) === String(currentUserId)).length : 0
    let wishlistCount = Array.isArray(WishlistStateData) ? WishlistStateData.filter(x => String(x.user) === String(currentUserId)).length : 0

    useEffect(() => {
        const isLoggedIn = Boolean(localStorage.getItem("login") && localStorage.getItem("token") && currentUserId)
        if (!isLoggedIn) {
            loadedUserRef.current = null
            return
        }
        if (loadedUserRef.current !== currentUserId) {
            loadedUserRef.current = currentUserId
            dispatch(getCart())
            dispatch(getWishlist())
        }
    }, [dispatch, currentUserId, location.pathname])

    useEffect(() => {
        (() => {
            dispatch(getSetting())
            if (SettingStateData.length) {
                let item = SettingStateData[0]
                setSettingData({
                    siteName: item.siteName ? item.siteName : settingData.siteName,
                    address: item.address ? item.address : settingData.address,
                    map1: item.map1 ? item.map1 : settingData.map1,
                    email: item.email ? item.email : settingData.email,
                    phone: item.phone ? item.phone : settingData.phone,
                    whatsapp: item.whatsapp ? item.whatsapp : settingData.whatsapp,
                    facebook: item.facebook ? item.facebook : settingData.facebook,
                    twitter: item.twitter ? item.twitter : settingData.twitter,
                    linkedin: item.linkedin ? item.linkedin : settingData.linkedin,
                    instagram: item.instagram ? item.instagram : settingData.instagram,
                    youtube: item.youtube ? item.youtube : settingData.youtube,
                })
            }
        })()
    }, [SettingStateData.length])
    return (
        <>

            {/* Topbar: hidden on small mobile to maximize screen real estate */}
            <div className="container-fluid py-2 border-bottom d-none d-md-block bg-light">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-xl-9 col-8 text-start">
                            <div className="d-inline-flex align-items-center small">
                                <Link target='_blank' rel='noreferrer' className="text-decoration-none text-secondary pe-3" to={settingData.map1}>
                                    <i className="bi bi-geo-alt text-primary me-1"></i>
                                    <span className='d-none d-lg-inline-block'> {settingData.address} </span>
                                </Link>
                                <Link target='_blank' rel='noreferrer' className="text-decoration-none text-secondary pe-3" to={`mailto:${settingData.email}`}>
                                    <i className="bi bi-envelope text-primary me-1"></i>
                                    <span> {settingData.email} </span>
                                </Link>
                                <Link target='_blank' rel='noreferrer' className="text-decoration-none text-secondary pe-3" to={`tel:${settingData.phone}`}>
                                    <i className="bi bi-telephone text-primary me-1"></i>
                                    <span> {settingData.phone} </span>
                                </Link>
                            </div>
                        </div>

                        <div className="col-xl-3 col-4 text-end">
                            <div className="d-inline-flex align-items-center gap-2">
                                <Link className="text-secondary small px-1" to={settingData.facebook} target='_blank'>
                                    <i className="fab fa-facebook-f"></i>
                                </Link>
                                <Link className="text-secondary small px-1" to={settingData.twitter} target='_blank'>
                                    <i className="fab fa-twitter"></i>
                                </Link>
                                <Link className="text-secondary small px-1" to={settingData.instagram} target='_blank'>
                                    <i className="fab fa-instagram"></i>
                                </Link>
                                <Link className="text-secondary small px-1" to={settingData.youtube} target='_blank'>
                                    <i className="fab fa-youtube"></i>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container-fluid sticky-top bg-white shadow-sm">
                <div className="container">
                    <nav className="navbar navbar-expand-lg bg-white navbar-light py-2 py-lg-0">
                        <Link to="/" className="navbar-brand py-2">
                            <h1 className="m-0 text-uppercase text-primary fs-3 fw-bold">
                                <i className="bi bi-bag-check me-2"></i>{settingData.siteName}
                            </h1>
                        </Link>

                        {/* Mobile Header Actions (Wishlist, Cart & Toggler) - Visible ONLY on < 992px */}
                        <div className="d-flex d-lg-none align-items-center gap-2 ms-auto">
                            {localStorage.getItem('login') && (
                                <div className="d-flex align-items-center me-1">
                                    <NavLink to="/profile?option=Wishlist" className="btn btn-light position-relative p-0 rounded-circle me-1 text-dark border shadow-sm" style={{ width: "36px", height: "36px", display: "inline-flex", alignItems: "center", justifyContent: "center" }} title="Wishlist">
                                        <i className="bi bi-heart fs-6 text-primary"></i>
                                        {wishlistCount > 0 && (
                                            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary" style={{ fontSize: "0.6rem" }}>
                                                {wishlistCount}
                                            </span>
                                        )}
                                    </NavLink>
                                    <NavLink to="/cart" className="btn btn-light position-relative p-0 rounded-circle text-dark border shadow-sm" style={{ width: "36px", height: "36px", display: "inline-flex", alignItems: "center", justifyContent: "center" }} title="Cart">
                                        <i className="bi bi-cart3 fs-6 text-primary"></i>
                                        {cartCount > 0 && (
                                            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: "0.6rem" }}>
                                                {cartCount}
                                            </span>
                                        )}
                                    </NavLink>
                                </div>
                            )}

                            <button className="navbar-toggler border-0 p-2 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse" aria-label="Toggle navigation">
                                <span className="navbar-toggler-icon"></span>
                            </button>
                        </div>

                        <div className="collapse navbar-collapse" id="navbarCollapse">
                            {/* Navigation Links */}
                            <div className="navbar-nav ms-auto py-2 py-lg-0 align-items-lg-center" onClick={closeMobileMenu}>
                                <NavLink to="/" className="nav-item nav-link">Home</NavLink>
                                <NavLink to="/shop" className="nav-item nav-link">Shop</NavLink>
                                <NavLink to="/about" className="nav-item nav-link">About</NavLink>
                                <NavLink to="/features" className="nav-item nav-link">Features</NavLink>
                                <NavLink to="/faq" className="nav-item nav-link">Faq</NavLink>
                                <NavLink to="/testimonial" className="nav-item nav-link">Testimonials</NavLink>
                                <NavLink to="/contactus" className="nav-item nav-link">Contact</NavLink>
                            </div>

                            {/* Mobile Search Bar inside Collapse Drawer (< 992px) */}
                            <div className="d-lg-none my-3 px-1">
                                <form onSubmit={handleSearchSubmit} className="w-100">
                                    <div className="input-group search-pill-box rounded-pill overflow-hidden border border-primary bg-light shadow-sm">
                                        <input
                                            type="text"
                                            className="form-control border-0 bg-transparent px-3 py-2 shadow-none"
                                            placeholder="Search products..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            style={{ fontSize: "0.9rem" }}
                                        />
                                        <button className="btn btn-primary px-3 border-0 d-flex align-items-center justify-content-center" type="submit">
                                            <i className="bi bi-search"></i>
                                        </button>
                                    </div>
                                </form>
                            </div>

                            {/* Desktop Header Actions (Search, Wishlist, Cart, Profile) (>= 992px) */}
                            <div className="d-none d-lg-flex align-items-center gap-2 ms-lg-3">
                                {/* Desktop Search Bar */}
                                <form onSubmit={handleSearchSubmit} className="d-flex align-items-center" style={{ width: "210px", flexShrink: 0 }}>
                                    <div className="input-group input-group-sm search-pill-box rounded-pill overflow-hidden bg-light border border-secondary-subtle w-100">
                                        <input
                                            type="text"
                                            className="form-control border-0 bg-transparent px-3 py-1 shadow-none"
                                            placeholder="Search products..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            style={{ fontSize: "0.85rem" }}
                                        />
                                        <button className="btn btn-primary px-3 border-0 d-flex align-items-center justify-content-center" type="submit" title="Search">
                                            <i className="bi bi-search" style={{ fontSize: "0.8rem" }}></i>
                                        </button>
                                    </div>
                                </form>

                                {localStorage.getItem('login') ? (
                                    <>
                                        <NavLink 
                                            to="/profile?option=Wishlist" 
                                            className="btn btn-light position-relative p-0 rounded-circle text-dark border border-secondary-subtle shadow-sm d-flex align-items-center justify-content-center" 
                                            title="Wishlist" 
                                            style={{ width: "38px", height: "38px", flexShrink: 0 }}
                                        >
                                            <i className="bi bi-heart fs-6 text-primary"></i>
                                            {wishlistCount > 0 && (
                                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary" style={{ fontSize: "0.62rem" }}>
                                                    {wishlistCount}
                                                </span>
                                            )}
                                        </NavLink>

                                        <NavLink 
                                            to="/cart" 
                                            className="btn btn-light position-relative p-0 rounded-circle text-dark border border-secondary-subtle shadow-sm d-flex align-items-center justify-content-center" 
                                            title="Shopping Cart" 
                                            style={{ width: "38px", height: "38px", flexShrink: 0 }}
                                        >
                                            <i className="bi bi-cart3 fs-6 text-primary"></i>
                                            {cartCount > 0 && (
                                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: "0.62rem" }}>
                                                    {cartCount}
                                                </span>
                                            )}
                                        </NavLink>

                                        {/* User Profile Dropdown Pill */}
                                        <div className="dropdown position-relative" ref={dropdownRef} style={{ flexShrink: 0 }}>
                                            <button
                                                type="button"
                                                className="btn btn-light btn-sm rounded-pill px-3 py-1 border border-secondary-subtle shadow-sm d-inline-flex align-items-center gap-2 user-account-pill"
                                                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                                                aria-expanded={userDropdownOpen}
                                                style={{ fontWeight: "600", fontSize: "0.85rem", height: "38px" }}
                                            >
                                                <span className="avatar-mini bg-primary text-white rounded-circle d-flex align-items-center justify-content-center fw-bold" style={{ width: "24px", height: "24px", fontSize: "0.75rem" }}>
                                                    {(localStorage.getItem("name") || "U").charAt(0).toUpperCase()}
                                                </span>
                                                <span className="text-truncate" style={{ maxWidth: "110px" }}>
                                                    {localStorage.getItem("name") || "Account"}
                                                </span>
                                                <i className={`bi bi-chevron-${userDropdownOpen ? 'up' : 'down'} text-muted`} style={{ fontSize: "0.7rem" }}></i>
                                            </button>

                                            {userDropdownOpen && (
                                                <div className="dropdown-menu dropdown-menu-end shadow-lg border-0 py-2 show position-absolute mt-2" style={{ right: 0, minWidth: "220px", zIndex: 1050, borderRadius: "12px" }}>
                                                    <div className="px-3 py-2 border-bottom mb-1 bg-light rounded-top">
                                                        <div className="fw-bold text-dark text-truncate">{localStorage.getItem("name") || "User"}</div>
                                                        <div className="small text-muted text-capitalize">{localStorage.getItem("role") || "Shopper"}</div>
                                                    </div>
                                                    <Link to="/profile" className="dropdown-item py-2 d-flex align-items-center" onClick={() => setUserDropdownOpen(false)}>
                                                        <i className="bi bi-person me-2 text-primary fs-6"></i>My Profile
                                                    </Link>
                                                    {localStorage.getItem('role') !== "user" && (
                                                        <Link to="/admin" className="dropdown-item py-2 d-flex align-items-center" onClick={() => setUserDropdownOpen(false)}>
                                                            <i className="bi bi-speedometer2 me-2 text-warning fs-6"></i>Admin Dashboard
                                                        </Link>
                                                    )}
                                                    <Link to="/profile?option=Orders" className="dropdown-item py-2 d-flex align-items-center" onClick={() => setUserDropdownOpen(false)}>
                                                        <i className="bi bi-bag-check me-2 text-success fs-6"></i>My Orders
                                                    </Link>
                                                    <Link to="/profile?option=Wishlist" className="dropdown-item py-2 d-flex align-items-center" onClick={() => setUserDropdownOpen(false)}>
                                                        <i className="bi bi-heart me-2 text-danger fs-6"></i>Wishlist ({wishlistCount})
                                                    </Link>
                                                    <Link to="/cart" className="dropdown-item py-2 d-flex align-items-center" onClick={() => setUserDropdownOpen(false)}>
                                                        <i className="bi bi-cart3 me-2 text-info fs-6"></i>Shopping Cart ({cartCount})
                                                    </Link>
                                                    <div className="dropdown-divider my-1"></div>
                                                    <button className="dropdown-item py-2 text-danger d-flex align-items-center" onClick={() => { setUserDropdownOpen(false); logOut(); }}>
                                                        <i className="bi bi-box-arrow-right me-2 fs-6"></i>Sign Out
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </>
                                ) : (
                                    <NavLink to="/login" className="btn btn-primary btn-sm px-4 py-2 text-light rounded-pill fw-semibold shadow-sm text-center" style={{ height: "38px", display: "inline-flex", alignItems: "center" }}>
                                        Login / Sign Up
                                    </NavLink>
                                )}
                            </div>

                            {/* Mobile Drawer User / Auth Info (< 992px) */}
                            <div className="d-lg-none pt-3 mt-2 border-top">
                                {localStorage.getItem('login') ? (
                                    <div className="d-flex flex-column gap-2">
                                        <div className="d-flex align-items-center gap-2 p-2 bg-light rounded-3">
                                            <span className="avatar-mini bg-primary text-white rounded-circle d-flex align-items-center justify-content-center fw-bold" style={{ width: "32px", height: "32px" }}>
                                                {(localStorage.getItem("name") || "U").charAt(0).toUpperCase()}
                                            </span>
                                            <div className="overflow-hidden">
                                                <div className="fw-bold text-dark text-truncate">{localStorage.getItem("name") || "User"}</div>
                                                <div className="small text-muted text-capitalize">{localStorage.getItem("role") || "Shopper"}</div>
                                            </div>
                                        </div>
                                        <div className="row g-2 mt-1">
                                            <div className="col-6">
                                                <Link to="/profile" className="btn btn-outline-secondary btn-sm w-100 rounded-pill py-2" onClick={closeMobileMenu}>
                                                    <i className="bi bi-person me-1"></i>Profile
                                                </Link>
                                            </div>
                                            <div className="col-6">
                                                <Link to="/profile?option=Orders" className="btn btn-outline-secondary btn-sm w-100 rounded-pill py-2" onClick={closeMobileMenu}>
                                                    <i className="bi bi-bag-check me-1"></i>Orders
                                                </Link>
                                            </div>
                                            {localStorage.getItem('role') !== "user" && (
                                                <div className="col-12">
                                                    <Link to="/admin" className="btn btn-outline-warning btn-sm w-100 rounded-pill py-2" onClick={closeMobileMenu}>
                                                        <i className="bi bi-speedometer2 me-1"></i>Admin Dashboard
                                                    </Link>
                                                </div>
                                            )}
                                            <div className="col-12">
                                                <button className="btn btn-outline-danger btn-sm w-100 rounded-pill py-2" onClick={logOut}>
                                                    <i className="bi bi-box-arrow-right me-1"></i>Sign Out
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <NavLink to="/login" className="btn btn-primary w-100 rounded-pill py-2 text-center fw-semibold" onClick={closeMobileMenu}>
                                        Login / Sign Up
                                    </NavLink>
                                )}
                            </div>
                        </div>
                    </nav>
                </div>
            </div>

        </>
    )
}
