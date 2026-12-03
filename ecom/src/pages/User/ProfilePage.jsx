import React, { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import UpdateProfile from '../../component/User/UpdateProfile'
import Address from '../../component/User/Address'
import Orders from '../../component/User/Orders'
import Wishlist from '../../component/User/Wishlist'
import Profile from '../../component/User/Profile'

export default function ProfilePage() {
    let [option, setOption] = useState("Profile")

    let [searchParams] = useSearchParams()

    useEffect(() => {
        (() => {
            setOption(searchParams.get("option")??"Profile")
        })()
    }, [searchParams])
    
    return (
        <div className="container my-3">
            {/* Mobile Horizontal Scrollable Navigation Pills */}
            <div className="d-flex d-lg-none overflow-auto gap-2 pb-2 mb-3 mobile-tabs-scroll">
                {["Profile", "Update Profile", "Address", "Orders", "Wishlist"].map((tab) => (
                    <button
                        key={tab}
                        type="button"
                        className={`btn btn-sm rounded-pill px-3 py-2 fw-semibold flex-shrink-0 ${
                            option === tab ? "btn-primary text-white shadow-sm" : "btn-light border text-secondary"
                        }`}
                        onClick={() => setOption(tab)}
                    >
                        {tab}
                    </button>
                ))}
                <Link to="/cart" className="btn btn-sm btn-light border text-secondary rounded-pill px-3 py-2 fw-semibold flex-shrink-0">
                    Cart
                </Link>
                <Link to="/checkout" className="btn btn-sm btn-light border text-secondary rounded-pill px-3 py-2 fw-semibold flex-shrink-0">
                    Checkout
                </Link>
            </div>

            <div className='row g-3'>
                {/* Desktop Sidebar */}
                <div className="col-lg-3 d-none d-lg-block">
                    <div className="list-group shadow-sm rounded-3 overflow-hidden">
                        <button type="button" className={`list-group-item list-group-item-action mb-1 ${option === "Profile" ? 'active' :''} `} onClick={() => setOption("Profile")} >Profile</button>
                        <button type="button" className={`list-group-item list-group-item-action mb-1 ${option === "Update Profile" ? 'active' :''} `} onClick={() => setOption("Update Profile")} >Update Profile</button>
                        <button type="button" className={`list-group-item list-group-item-action mb-1 ${option === "Address" ? 'active' :''} `} onClick={() => setOption("Address")} >Address</button>
                        <button type="button" className={`list-group-item list-group-item-action mb-1 ${option === "Orders" ? 'active' :''} `} onClick={() => setOption("Orders")} >Orders</button>
                        <button type="button" className={`list-group-item list-group-item-action mb-1 ${option === "Wishlist" ? 'active' :''} `} onClick={() => setOption("Wishlist")} >Wishlist</button>
                        <Link to="/cart" className={`list-group-item list-group-item-action mb-1 ${option === "Cart" ? 'active' :''} `} onClick={() => setOption("Cart")} >Cart</Link>
                        <Link to="/checkout" className={`list-group-item list-group-item-action mb-1 ${option === "Checkout" ? 'active' :''} `} onClick={() => setOption("Checkout")} >Checkout</Link>
                    </div>
                </div>
                
                <div className="col-lg-9">
                    <div className={`${option==="Profile"?"d-block":"d-none"}`}>
                        <h5 className='bg-primary text-center p-2 text-light' >Your Profile</h5>
                      <Profile option={option}/>
                    </div>
                    <div className={`${option==="Update Profile"?"d-block":"d-none"}`}>
                        <h5 className='bg-primary text-center p-2 text-light' > Update Your Profile Details</h5>
                        <UpdateProfile setOption={setOption}/>
                    </div>
                   
                    <div className={`${option==="Address"?"d-block":"d-none"}`}>
                        <h5 className='bg-primary text-center p-2 text-light' >Manage Your Address</h5>
                        <Address/>
                    </div>
                    <div className={`${option==="Orders"?"d-block":"d-none"}`}>
                        <h5 className='bg-primary text-center p-2 text-light' >Your Orders</h5>
                        <Orders/>
                    </div>
                    
                    <div className={`${option==="Wishlist"?"d-block":"d-none"}`}>
                        <h5 className='bg-primary text-center p-2 text-light' >Your Wishlist</h5>
                        <Wishlist/>
                    </div>
                    
                    
                </div>
            </div>
        </div>
    )
}

