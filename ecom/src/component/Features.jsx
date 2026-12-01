import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getFeatures } from "../Redux/ActionCreators/FeaturesActionCreator"

export default function Features() {
    let FeaturesStateData = useSelector(state => state.FeaturesStateData)
    let dispatch = useDispatch()


    useEffect(() => {
        (() =>
            dispatch(getFeatures())
        )()
    }, [FeaturesStateData.length])
    return (
        <>
            <div className="container-fluid py-5">
                <div className="container">
                    <div className="text-center mx-auto mb-5" >
                        <h5 className="d-inline-block text-primary text-uppercase border-bottom border-5">Features</h5>
                        <h1>Our Features - Designed to Make Your Shopping Experience Better</h1>
                        <p>our features are built to provide convenience, security, and satisfaction at every step. From secure payments and fast delivery to easy returns and 24/7 customer support, we focus on making online shopping smooth and stress-free. With a wide product range, competitive pricing, and a user-friendly interface, we ensure that every customer enjoys a reliable and efficient shopping journey from start to finish.</p>
                    </div>
                    <div className="row g-4">
                       {
                        FeaturesStateData.filter(x=>x.status).map(item=>{
                            return  <div className="col-lg-4 col-md-6" key={item.id}>
                            <div className="feature-card h-100 d-flex flex-column align-items-center justify-content-center text-center p-4">
                                <div className="feature-icon-wrapper mb-3">
                                   <span className='fs-2' dangerouslySetInnerHTML={{__html:item.icon}}/>
                                </div>
                                <h5 className="fw-bold mb-2 text-dark">{item.name}</h5>
                                <p className="text-muted small m-0" style={{ lineHeight: 1.6 }}>{item.shortDescription}</p>
                            </div>
                        </div>
                        })
                       }
                    </div>
                </div>
            </div>
        </>
    )
}
