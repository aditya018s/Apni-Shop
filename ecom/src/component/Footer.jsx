import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import { useDispatch, useSelector } from 'react-redux'

import { getSetting } from "../Redux/ActionCreators/SettingActionCreator"

export default function Footer() {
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

    let [email, setEmail] = useState("")
    let [message, setMessage] = useState("")


    let SettingStateData = useSelector(state => state.SettingStateData)
    let dispatch = useDispatch()

    async function postData(e){
        e.preventDefault()
        if(email==="" || email.length<13)
            setMessage("Please Enter The Valid Email Address")
        else{
            try {
                let res = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/newsletter`, {
                    method: "POST",
                    headers: { "content-type": "application/json" },
                    body: JSON.stringify({ email: email.trim(), status: true })
                })
                let data = await res.json()
                if (data.result === 1) {
                    setMessage("Thanks To Subscribe Our Newsletter Service")
                    setEmail("")
                } else {
                    setMessage(data.msg || "This Email Address Is Already Registered With Us!")
                }
            } catch {
                setMessage("Unable to subscribe right now. Please try again.")
            }
        }
    }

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

            <div className="container-fluid bg-dark text-light mt-4 mt-md-5 py-4 py-md-5">
                <div className="container py-3 py-md-4">
                    <div className="row g-4 g-md-5">
                        <div className="col-lg-4 col-md-6">
                            <Link to="/" className="fs-4 d-inline-block text-light text-uppercase border-bottom border-5 border-secondary mb-3 mb-md-4 text-decoration-none">
                                <i className='bi bi-bag-check me-2' ></i> {settingData.siteName}</Link>
                            <p className="mb-3 mb-md-4 text-justify">ApniShop is your one-stop destination for quality products at the best prices. We bring you a wide range of items from trusted
                                sellers, with fast delivery and secure payments. Shop smart, shop local, and experience convenience like never before with ApniShop.</p>
                            <Link to={settingData.map1} target='_blank' className="d-block text-light text-break text-decoration-none mb-2"><i className="bi bi-geo-alt fs-5 text-light me-3"></i>{settingData.address}</Link>
                            <Link to={`mailto:${settingData.email}`} target='_blank' className="d-block text-light text-break text-decoration-none mb-2"><i className="bi bi-envelope fs-5 text-light me-3"></i>{settingData.email}</Link>
                            <Link to={`tel:${settingData.phone}`} target='_blank' className="d-block text-light text-decoration-none mb-2"><i className="bi bi-telephone fs-5 text-light me-3"></i>{settingData.phone}</Link>
                            <Link to={`https://wa.me/${settingData.whatsapp}`} target='_blank' className="d-block text-light text-decoration-none mb-2"><i className="bi bi-whatsapp fs-5 text-light me-3"></i>{settingData.whatsapp}</Link>

                        </div>

                        <div className="col-lg-4 col-md-6">
                            <h4 className="d-inline-block text-light text-uppercase border-bottom border-5 border-secondary mb-4">
                                Popular Links</h4>
                            <div className="d-flex flex-column justify-content-start">
                                <Link className="text-light mb-2" to="/"><i className="fa fa-angle-right me-2"></i>Home</Link>
                                <Link className="text-light mb-2" to="/about"><i className="fa fa-angle-right me-2"></i>About</Link>
                                <Link className="text-light mb-2" to="/shop"><i className="fa fa-angle-right me-2"></i>Shop</Link>
                                <Link className="text-light mb-2" to="/features"><i className="fa fa-angle-right me-2"></i>Features</Link>
                                <Link className="text-light mb-2" to="/faq"><i className="fa fa-angle-right me-2"></i>Faq</Link>
                                <Link className="text-light mb-2" to="/testimonial"><i className="fa fa-angle-right me-2"></i>Testimonials</Link>
                                <Link className="text-light mb-2" to="/contactus"><i className="fa fa-angle-right me-2"></i>ContactUs</Link>
                                <Link className="text-light mb-2" to="/privacy-policy"><i className="fa fa-angle-right me-2"></i>Privacy Policy</Link>
                                <Link className="text-light mb-2" to="/tc"><i className="fa fa-angle-right me-2"></i>Term and Condition</Link>
                                <Link className="text-light mb-2" to="/refund-policy"><i className="fa fa-angle-right me-2"></i>Refund Policy</Link>

                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                            <h4 className="d-inline-block text-light text-uppercase border-bottom border-5 border-secondary mb-4">
                                Newsletter</h4>
                            <p className='text-justify'>Subscribe to our newsletter and be the first to know about exclusive deals, new arrivals, and special offers. Join the ApniShop community and never miss an update made just for you.</p>
                            <form onSubmit={postData}>
                                <div className="input-group rounded-pill overflow-hidden bg-white p-1 shadow-sm">
                                    <input type="email" name='email' value={email} onChange={(e) => setEmail(e.target.value)} className="form-control px-3 border-0 bg-transparent" placeholder="Your Email Address" required />
                                    <button className="btn btn-primary rounded-pill px-4" type='submit'>Subscribe</button>
                                </div>
                                {message?<p className="small mt-2 text-warning">{message}</p>:null}
                            </form>
                            <h6 className="mt-4 text-light text-uppercase mb-3 small fw-bold">Connect With Us</h6>
                            <div className="d-flex gap-2">
                                <Link className="btn btn-sm btn-outline-light rounded-circle d-flex align-items-center justify-content-center" style={{ width: 38, height: 38 }} to={settingData.facebook} target='_blank'>
                                    <i className="fab fa-facebook-f"></i>
                                </Link>
                                <Link className="btn btn-sm btn-outline-light rounded-circle d-flex align-items-center justify-content-center" style={{ width: 38, height: 38 }} to={settingData.twitter} target='_blank'>
                                    <i className="fab fa-twitter"></i>
                                </Link>
                                <Link className="btn btn-sm btn-outline-light rounded-circle d-flex align-items-center justify-content-center" style={{ width: 38, height: 38 }} to={settingData.linkedin} target='_blank'>
                                    <i className="fab fa-linkedin-in"></i>
                                </Link>
                                <Link className="btn btn-sm btn-outline-light rounded-circle d-flex align-items-center justify-content-center" style={{ width: 38, height: 38 }} to={settingData.instagram} target='_blank'>
                                    <i className="fab fa-instagram"></i>
                                </Link>
                                <Link className="btn btn-sm btn-outline-light rounded-circle d-flex align-items-center justify-content-center" style={{ width: 38, height: 38 }} to={settingData.youtube} target='_blank'>
                                    <i className="fab fa-youtube"></i>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container-fluid bg-dark text-light border-top border-secondary py-4">
                <div className="container">
                    <div className="text-center ">
                        <p className="mb-md-0 text-muted small">&copy; {new Date().getFullYear()} <Link className="text-light fw-bold text-decoration-none" to="/">{settingData.siteName}</Link>. All Rights Reserved.
                        </p>
                    </div>

                </div>
            </div>

        </>
    )
}
