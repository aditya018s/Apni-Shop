import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { getSetting } from "../Redux/ActionCreators/SettingActionCreator"
import { Link } from 'react-router-dom'


export default function About() {
      let [settingData, setSettingData] = useState({
            siteName: import.meta.env.VITE_APP_SITE_NAME,
            facebook: import.meta.env.VITE_APP_FACEBOOK,
            twitter: import.meta.env.VITE_APP_TWITTER,
            linkedin: import.meta.env.VITE_APP_LINKEDIN,
            instagram: import.meta.env.VITE_APP_INSTAGRAM,
            youtube: import.meta.env.VITE_APP_YOUTUBE,
    
        })
        let SettingStateData = useSelector(state => state.SettingStateData)
        let dispatch = useDispatch()
    
        useEffect(() => {
            (() => {
                dispatch(getSetting())
                if (SettingStateData.length) {
                    let item = SettingStateData[0]
                    setSettingData({
                        siteName: item.siteName ? item.siteName : settingData.siteName,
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
    <div className="container-fluid py-5">
        <div className="container">
            <div className="row gx-lg-5 gy-4 align-items-center">
                <div className="col-lg-5">
                    <div className="position-relative rounded-4 overflow-hidden shadow-sm" style={{ minHeight: "260px", height: "100%" }}>
                        <img className="w-100 h-100 rounded-4" src="/slide_image/aboutpage.jpg" alt="About ApniShop"
                            style={{ objectFit: "cover", minHeight: "260px", maxHeight: "460px" }}/>
                    </div>
                </div> 
                <div className="col-lg-7">
                    <div className="mb-3 mb-md-4">
                        <h5 className="d-inline-block text-primary text-uppercase border-bottom border-5">About Us</h5>
                        <h2 className="fw-bold fs-2">Your Trusted Online Destination for Quality, Value, and Everyday Convenience</h2>
                    </div>
                    <p className="text-secondary">At {settingData.siteName}, we are committed to delivering a seamless and reliable shopping experience for customers seeking quality products at competitive prices. From fashion and electronics to home essentials, we carefully select items that meet high standards of durability and style. Our focus is on customer satisfaction, secure transactions, and timely delivery. With a user-friendly platform and dedicated support team, ApniShop aims to make online shopping simple, affordable, and enjoyable for everyone.</p>
                    <div className="row g-2 g-md-3 pt-2">
                        <div className="col-sm-3 col-6">
                            <div className="bg-light text-center rounded-4 p-3 border h-100">
                                <i className="bi bi-patch-check fs-2 text-primary mb-2 d-block"></i>
                                <h6 className="mb-0 fw-bold">100%<small className="d-block text-primary fw-normal mt-1">Genuine Products</small></h6>
                            </div>
                        </div>
                        <div className="col-sm-3 col-6">
                            <div className="bg-light text-center rounded-4 p-3 border h-100">
                                <i className="bi bi-headset fs-2 text-primary mb-2 d-block"></i>
                                <h6 className="mb-0 fw-bold">24x7<small className="d-block text-primary fw-normal mt-1">Customer Support</small></h6>
                            </div>
                        </div>
                        <div className="col-sm-3 col-6">
                            <div className="bg-light text-center rounded-4 p-3 border h-100">
                                <i className="bi bi-people fs-2 text-primary mb-2 d-block"></i>
                                <h6 className="mb-0 fw-bold">10000+<small className="d-block text-primary fw-normal mt-1">Happy Customers</small></h6>
                            </div>
                        </div>
                        <div className="col-sm-3 col-6">
                            <div className="bg-light text-center rounded-4 p-3 border h-100">
                                <i className="bi bi-arrow-repeat fs-2 text-primary mb-2 d-block"></i>
                                <h6 className="mb-0 fw-bold">7 Days<small className="d-block text-primary fw-normal mt-1">Refund Policy</small></h6>
                            </div>
                        </div>
                    </div>
                    <div className="card p-3 p-md-4 mt-3 border rounded-4 shadow-sm">
                        <div className="d-flex flex-wrap justify-content-center align-items-center gap-3 gap-md-4">
                            <Link className="text-primary p-2" to={settingData.facebook || "#"} target='_blank' rel='noreferrer' aria-label="Facebook">
                                <i className="fs-4 fab fa-facebook-f"></i>
                            </Link>
                            <Link className="text-primary p-2" to={settingData.twitter || "#"} target='_blank' rel='noreferrer' aria-label="Twitter">
                                <i className="fs-4 fab fa-twitter"></i>
                            </Link>
                            <Link className="text-primary p-2" to={settingData.linkedin || "#"} target='_blank' rel='noreferrer' aria-label="LinkedIn">
                                <i className="fs-4 fab fa-linkedin-in"></i>
                            </Link>
                            <Link className="text-primary p-2" to={settingData.instagram || "#"} target='_blank' rel='noreferrer' aria-label="Instagram">
                                <i className="fs-4 fab fa-instagram"></i>
                            </Link>
                            <Link className="text-primary p-2" to={settingData.youtube || "#"} target='_blank' rel='noreferrer' aria-label="YouTube">
                                <i className="fs-4 fab fa-youtube"></i>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
   
</>
)
}
