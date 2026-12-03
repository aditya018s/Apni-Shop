import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import { useDispatch, useSelector } from 'react-redux'

import { getSetting } from "../Redux/ActionCreators/SettingActionCreator"
import { createContactUs } from "../Redux/ActionCreators/ContactUsActionCreator"
import FormValidator from '../Validators/FormValidator'
let dataOption = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',

}
let errorMessageOption = {
    name: 'Name Field is Mandatory',
    email: 'Email Field is Mandatory',
    phone: 'Phone Number Field is Mandatory',
    subject: 'Subject Field is Mandatory',
    message: 'Message Field is Mandatory',
}
export default function ContactUsPage() {
    let [data, setData] = useState( dataOption )
    let [errorMessage, setErrorMessage] = useState( errorMessageOption )
    let [show, setShow] = useState(false)
    let [message, setMessage] = useState("")

    let [settingData, setSettingData] = useState({
        address: import.meta.env.VITE_APP_ADDRESS,
        map1: import.meta.env.VITE_APP_MAP1,
        map2: import.meta.env.VITE_APP_MAP2,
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
    let dispatch = useDispatch()

    function getInputData(e) {
        let { name, value } = e.target
        setData({ ...data, [name]: value })
        setErrorMessage({ ...errorMessage, [name]: FormValidator(e) })

    }

    function postData(e) {
        e.preventDefault()
        let error = Object.values(errorMessage).find(x => x !== "")
        if (error)
            setShow(true)
        else {
            dispatch(createContactUs({ ...data, status: true, date: new Date() }))
            setMessage("Thanks To Contact Us ,Our Team Will Assist You Soon To Resolve Your Query.")
            setData(dataOption)
            setErrorMessage(errorMessageOption)
        }
    }

    useEffect(() => {
        (() => {
            dispatch(getSetting())
            if (SettingStateData.length) {
                let item = SettingStateData[0]
                setSettingData({
                    address: item.address ? item.address : settingData.address,
                    map1: item.map1 ? item.map1 : settingData.map1,
                    map2: item.map2 ? item.map2 : settingData.map2,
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
            <div className="container-fluid py-4 py-md-5">
                <div className="container">
                    <div className="text-center mx-auto mb-4 mb-md-5" style={{ maxWidth: "540px" }}>
                        <h5 className="d-inline-block text-primary text-uppercase border-bottom border-5">Any Questions?</h5>
                        <h1 className="display-5 fw-bold">Please Feel Free To Contact Us</h1>
                    </div>
                    <div className="row g-4">
                        <div className="col-lg-5">
                            <div className="row g-3 g-md-4 mb-2 mb-lg-4">
                                <div className="col-12 col-sm-6">
                                    <div className="bg-light rounded-4 border d-flex flex-column align-items-center justify-content-center text-center p-3 p-md-4 h-100">
                                        <div className="d-flex align-items-center justify-content-center bg-primary rounded-circle mb-3"
                                            style={{ width: "64px", height: "64px" }}>
                                            <i className="fa fa-lg fa-location-arrow text-white"></i>
                                        </div>
                                        <Link to={settingData.map1 || "#"} className="mb-0 text-primary text-decoration-none text-break fw-medium small" target='_blank' rel='noreferrer'>{settingData.address}</Link>
                                    </div>
                                </div>
                                <div className="col-12 col-sm-6">
                                    <div className="bg-light rounded-4 border d-flex flex-column align-items-center justify-content-center text-center p-3 p-md-4 h-100">
                                        <div className="d-flex align-items-center justify-content-center bg-primary rounded-circle mb-3"
                                            style={{ width: "64px", height: "64px" }}>
                                            <i className="fa fa-lg fa-envelope-open text-white"></i>
                                        </div>
                                        <Link to={`mailto:${settingData.email}`} className="mb-0 text-primary text-decoration-none text-break fw-medium small" target='_blank' rel='noreferrer'>{settingData.email}</Link>
                                    </div>
                                </div>
                                <div className="col-12 col-sm-6">
                                    <div className="bg-light rounded-4 border d-flex flex-column align-items-center justify-content-center text-center p-3 p-md-4 h-100">
                                        <div className="d-flex align-items-center justify-content-center bg-primary rounded-circle mb-3"
                                            style={{ width: "64px", height: "64px" }}>
                                            <i className="fa fa-lg fa-phone text-white"></i>
                                        </div>
                                        <Link to={`tel:${settingData.phone}`} className="mb-0 text-primary text-decoration-none fw-medium small" target='_blank' rel='noreferrer'>{settingData.phone}</Link>
                                    </div>
                                </div>
                                <div className="col-12 col-sm-6">
                                    <div className="bg-light rounded-4 border d-flex flex-column align-items-center justify-content-center text-center p-3 p-md-4 h-100">
                                        <div className="d-flex align-items-center justify-content-center bg-primary rounded-circle mb-3"
                                            style={{ width: "64px", height: "64px" }}>
                                            <i className="bi bi-whatsapp fs-4 text-white"></i>
                                        </div>
                                        <Link to={`https://wa.me/${settingData.whatsapp}`} className="mb-0 text-primary text-decoration-none fw-medium small" target='_blank' rel='noreferrer'>{settingData.whatsapp}</Link>
                                    </div>
                                </div>

                                <div className="col-12">
                                    <div className="bg-light rounded-4 border d-flex flex-column align-items-center justify-content-center text-center p-3 p-md-4">
                                        <h6 className="fw-bold text-dark mb-3">Connect With Us</h6>
                                        <div className="d-flex flex-wrap justify-content-center align-items-center gap-3">
                                            <Link to={settingData.facebook || "#"} className="btn btn-light border rounded-circle d-inline-flex align-items-center justify-content-center text-primary" style={{ width: 42, height: 42 }} target='_blank' rel='noreferrer' aria-label="Facebook"><i className='bi bi-facebook fs-5'></i></Link>
                                            <Link to={settingData.twitter || "#"} className="btn btn-light border rounded-circle d-inline-flex align-items-center justify-content-center text-primary" style={{ width: 42, height: 42 }} target='_blank' rel='noreferrer' aria-label="Twitter"><i className='bi bi-twitter fs-5'></i></Link>
                                            <Link to={settingData.linkedin || "#"} className="btn btn-light border rounded-circle d-inline-flex align-items-center justify-content-center text-primary" style={{ width: 42, height: 42 }} target='_blank' rel='noreferrer' aria-label="LinkedIn"><i className='bi bi-linkedin fs-5'></i></Link>
                                            <Link to={settingData.youtube || "#"} className="btn btn-light border rounded-circle d-inline-flex align-items-center justify-content-center text-primary" style={{ width: 42, height: 42 }} target='_blank' rel='noreferrer' aria-label="YouTube"><i className='bi bi-youtube fs-5'></i></Link>
                                            <Link to={settingData.instagram || "#"} className="btn btn-light border rounded-circle d-inline-flex align-items-center justify-content-center text-primary" style={{ width: 42, height: 42 }} target='_blank' rel='noreferrer' aria-label="Instagram"><i className='bi bi-instagram fs-5'></i></Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-7">
                            <div className="rounded-4 overflow-hidden border shadow-sm contact-map-box">
                                <iframe className="w-100 h-100 border-0"
                                    title="Google Maps Location"
                                    src={(() => {
                                        let raw = (settingData.map2 || "").trim().replaceAll("&amp;", "&");
                                        return (raw.includes("output=embed") || raw.includes("/embed"))
                                            ? raw
                                            : "https://maps.google.com/maps?q=A-43+Ducat+Sector+16+Noida&t=&z=14&ie=UTF8&iwloc=&output=embed";
                                    })()}></iframe>
                            </div>
                            <div className="contact-form-overlay">
                                <div className="bg-white rounded-4 shadow-sm border p-3 p-sm-4 p-lg-5">
                                    {message ? <p className='text-success text-center fw-semibold mb-3'>{message}</p> : null}
                                    <form onSubmit={postData}>
                                        <div className="row g-3">
                                            <div className="col-12">
                                                <label className="form-label fw-semibold small">Name</label>
                                                <input type="text" name='name' onChange={getInputData} value={data.name} className={`form-control ${show && errorMessage.name ? 'border-danger' : 'border-primary'}`} placeholder="Your Name" />
                                                {show && errorMessage.name ? <small className='text-danger d-block mt-1'>{errorMessage.name}</small> : null}
                                            </div>
                                            <div className="col-12 col-sm-6">
                                                <label className="form-label fw-semibold small">Email</label>
                                                <input type="email" name='email' onChange={getInputData} value={data.email} className={`form-control ${show && errorMessage.email ? 'border-danger' : 'border-primary'}`} placeholder="Your Email Address" />
                                                {show && errorMessage.email ? <small className='text-danger d-block mt-1'>{errorMessage.email}</small> : null}
                                            </div>
                                            <div className="col-12 col-sm-6">
                                                <label className="form-label fw-semibold small">Phone</label>
                                                <input type="text" name='phone' onChange={getInputData} value={data.phone} className={`form-control ${show && errorMessage.phone ? 'border-danger' : 'border-primary'}`} placeholder="Your Phone Number" />
                                                {show && errorMessage.phone ? <small className='text-danger d-block mt-1'>{errorMessage.phone}</small> : null}
                                            </div>
                                            <div className="col-12">
                                                <label className="form-label fw-semibold small">Subject</label>
                                                <input type="text" name='subject' onChange={getInputData} value={data.subject} className={`form-control ${show && errorMessage.subject ? 'border-danger' : 'border-primary'}`} placeholder="Subject" />
                                                {show && errorMessage.subject ? <small className='text-danger d-block mt-1'>{errorMessage.subject}</small> : null}
                                            </div>
                                            <div className="col-12">
                                                <label className="form-label fw-semibold small">Message</label>
                                                <textarea name='message' onChange={getInputData} value={data.message} className={`form-control ${show && errorMessage.message ? 'border-danger' : 'border-primary'}`} placeholder="Enter Your Message" rows={4}></textarea>
                                                {show && errorMessage.message ? <small className='text-danger d-block mt-1'>{errorMessage.message}</small> : null}
                                            </div>

                                            <div className="col-12">
                                                <button className="btn btn-primary w-100 py-3 fw-semibold" type="submit">Send Message</button>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
