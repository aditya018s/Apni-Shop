import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import 'swiper/css/pagination';

import ProductSliders from '../component/ProductSliders';
import Testimonial from '../component/Testimonial';

import { getProduct } from "../Redux/ActionCreators/ProductActionCreator"
import { getTestimonial } from "../Redux/ActionCreators/TestimonialActionCreator"
import { getWishlist, createWishlist } from "../Redux/ActionCreators/WishlistActionCreator"
import { getCart, createCart } from "../Redux/ActionCreators/CartActionCreator"

export default function ProductPage() {

    let [selected, setSelected] = useState({
        color: "",
        size: '',
        qty: 1
    })
    let { id } = useParams()
    let [data, setData] = useState({})
    let [relatedProducts, setRelatedProducts] = useState([])

    let [reviewStats, setReviewStats] = useState({
        rating: 0,
        star: [0, 0, 0, 0, 0],
        total: 0
    })

    let [show, setShow] = useState("Description")

    let TestimonialStateData = useSelector(state => state.TestimonialStateData)
    let ProductStateData = useSelector(state => state.ProductStateData)
    let CartStateData = useSelector(state => state.CartStateData)
    let WishlistStateData = useSelector(state => state.WishlistStateData)
    let dispatch = useDispatch()

    let navigate = useNavigate()
    let [swiperInstance, setSwiperInstance] = useState(null)
    let [activeSlideIndex, setActiveSlideIndex] = useState(0)

    let sliderOptions = {
        slidesPerView: 1,
        spaceBetween: 0,
        loop: Boolean(data?.pic && data.pic.length > 1),
        modules: [Autoplay, Pagination],
        pagination: {
            clickable: true,
        },
        autoplay: data?.pic && data.pic.length > 1 ? {
            delay: 3500,
            disableOnInteraction: false,
        } : false,
    };


    function addToCart() {
        if (!localStorage.getItem("login") || !localStorage.getItem("token") || !localStorage.getItem("userid")) {
            localStorage.clear()
            navigate("/login")
            return
        }
        let currentUserId = localStorage.getItem("userid")
        let chosenColor = selected.color || (data.color?.[0] || "")
        let chosenSize = selected.size || (data.size?.[0] || "")
        let safeCart = Array.isArray(CartStateData) ? CartStateData : []
        let item = safeCart.find(x =>
            String(x.user) === String(currentUserId) &&
            String(x.product) === String(id) &&
            String(x.color || "") === String(chosenColor) &&
            String(x.size || "") === String(chosenSize)
        )
        if (!item) {
            item = {
                user: currentUserId,
                userId: currentUserId,
                product: id,
                productId: id,
                color: chosenColor,
                size: chosenSize,
                qty: selected.qty || 1,
                total: (selected.qty || 1) * (data.finalPrice || 0),
                name: data.name,
                brand: data.brand,
                stockQuantity: data.stockQuantity,
                price: data.finalPrice,
                pic: data.pic?.[0]
            }
            dispatch(createCart(item))
        }
        navigate("/cart")
    }


    function addToWishlist() {
        if (!localStorage.getItem("login") || !localStorage.getItem("token") || !localStorage.getItem("userid")) {
            localStorage.clear()
            navigate("/login")
            return
        }
        let currentUserId = localStorage.getItem("userid")
        let safeWishlist = Array.isArray(WishlistStateData) ? WishlistStateData : []
        let item = safeWishlist.find(x => String(x.user) === String(currentUserId) && String(x.product) === String(id))
        if (!item) {
            item = {
                user: currentUserId,
                userId: currentUserId,
                product: id,
                productId: id,
                name: data.name,
                brand: data.brand,
                color: data.color,
                size: data.size,
                stockQuantity: data.stockQuantity,
                price: data.finalPrice,
                pic: data.pic?.[0]
            }
            dispatch(createWishlist(item))
        }
        navigate("/profile?option=Wishlist")
    }
    let [reviewList, setReviewList] = useState([])

    useEffect(() => {
        dispatch(getProduct())
        // Fetch reviews specifically for this product
        fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/reviews?productId=${id}`)
            .then(res => res.json())
            .then(revs => {
                if (Array.isArray(revs)) {
                    setReviewList(revs)
                    let total = revs.length
                    let stars = [0, 0, 0, 0, 0]
                    let sum = 0
                    revs.forEach(r => {
                        let rVal = Math.min(5, Math.max(1, r.rating || 5))
                        stars[rVal - 1] += 1
                        sum += rVal
                    })
                    setReviewStats({
                        rating: total > 0 ? (sum / total).toFixed(1) : "5.0",
                        star: stars,
                        total: total
                    })
                }
            })
            .catch(err => console.error("Could not fetch reviews:", err))
    }, [id, dispatch])

    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        if (ProductStateData.length) {
            let item = ProductStateData.find(x => String(x.id) === String(id))
            if (item) {
                setData(item)
                setSelected(prev => ({
                    ...prev,
                    color: item.color?.[0] || "",
                    size: item.size?.[0] || ""
                }))
                setRelatedProducts(ProductStateData.filter(x => x.maincategory === item.maincategory && String(x.id) !== String(id)))
            }
        }
    }, [ProductStateData, id])

    useEffect(() => {
        if (localStorage.getItem("login") && localStorage.getItem("token")) {
            dispatch(getCart())
            dispatch(getWishlist())
        }
    }, [dispatch])


    useEffect(() => {
        (() => {
            dispatch(getTestimonial())
            if (TestimonialStateData.length) {
                let reviews = TestimonialStateData.filter(x => x.product === id)
                let total = 0
                let star = [0, 0, 0, 0, 0]
                reviews.forEach(x => {
                    total += x.star
                    star[x.star - 1] += 1
                });
                setReviewStats({
                    rating: (total / reviews.length).toFixed(1),
                    star: star,
                    total: reviews.length
                })
            }

        })()
    }, [TestimonialStateData.length])

    if (!data?.id) {
        return (
            <div className="container my-5 py-4">
                {ProductStateData.length === 0 ? (
                    <div className="row g-4 placeholder-glow">
                        <div className="col-md-6">
                            <div className="placeholder col-12 rounded-4" style={{ height: "340px", backgroundColor: "#e2e8f0" }}></div>
                        </div>
                        <div className="col-md-6 d-flex flex-column gap-3">
                            <span className="placeholder col-4 rounded"></span>
                            <span className="placeholder col-9 rounded py-3"></span>
                            <span className="placeholder col-6 rounded py-2"></span>
                            <span className="placeholder col-12 rounded-4 py-4"></span>
                            <span className="placeholder col-12 rounded-pill py-3"></span>
                        </div>
                    </div>
                ) : (
                    <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 text-center">
                        <h4 className="fw-bold mb-2">Product Not Found</h4>
                        <p className="text-muted mb-3">This product may have been removed or is unavailable.</p>
                        <button type="button" onClick={() => navigate("/shop")} className="btn btn-primary rounded-pill px-4 m-auto">
                            Back to Shop
                        </button>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className='container my-3'>
            <div className="row">
                <div className="col-md-6 mb-4 mb-md-0">
                    <div className="product-showcase-wrapper">
                        {/* Main Product Image Frame */}
                        <div className="card border shadow-sm rounded-4 overflow-hidden position-relative" style={{ background: "#f8fafc" }}>
                            <Swiper 
                                {...sliderOptions} 
                                onSwiper={setSwiperInstance}
                                onSlideChange={(s) => setActiveSlideIndex(s.realIndex)}
                                className="w-100"
                                style={{ height: "460px", maxHeight: "65vh" }}
                            >
                                {
                                    data?.pic?.map((item, index) => {
                                        return <SwiperSlide key={index} className="h-100 d-flex align-items-center justify-content-center p-3" style={{ background: "#f8fafc" }}>
                                            <img 
                                                src={`${import.meta.env.VITE_APP_IMAGE_SERVER}${item}`} 
                                                className='img-fluid'
                                                style={{ 
                                                    maxWidth: "100%", 
                                                    maxHeight: "100%", 
                                                    width: "auto", 
                                                    height: "auto", 
                                                    objectFit: "contain",
                                                    display: "block",
                                                    margin: "auto",
                                                    filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.05))"
                                                }} 
                                                alt={data.name || "Product"} 
                                            />
                                        </SwiperSlide>
                                    })
                                }
                            </Swiper>
                        </div>

                        {/* Interactive Thumbnail Gallery Strip */}
                        {data?.pic && data.pic.length > 1 && (
                            <div className="d-flex align-items-center gap-2 mt-3 overflow-auto pb-2 px-1">
                                {data.pic.map((item, index) => (
                                    <button
                                        key={index}
                                        type="button"
                                        onClick={() => {
                                            if (swiperInstance) {
                                                swiperInstance.slideToLoop(index);
                                                setActiveSlideIndex(index);
                                            }
                                        }}
                                        className={`btn p-1 rounded-3 transition-all ${
                                            activeSlideIndex === index 
                                                ? "border-primary shadow-sm bg-white" 
                                                : "border bg-light opacity-75"
                                        }`}
                                        style={{ 
                                            width: "68px", 
                                            height: "68px", 
                                            flexShrink: 0, 
                                            borderWidth: activeSlideIndex === index ? "2px" : "1px",
                                            cursor: "pointer" 
                                        }}
                                        title={`View picture ${index + 1}`}
                                    >
                                        <img 
                                            src={`${import.meta.env.VITE_APP_IMAGE_SERVER}${item}`} 
                                            className="w-100 h-100 rounded-2"
                                            style={{ objectFit: "contain" }}
                                            alt={`Thumbnail ${index + 1}`}
                                        />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
                <div className="col-md-6 ps-lg-4">
                    {/* Brand & Category Breadcrumbs */}
                    <div className="d-flex align-items-center gap-2 mb-2">
                        <span className="badge bg-primary-subtle text-primary border border-primary-subtle px-3 py-1 rounded-pill fw-bold text-uppercase" style={{ fontSize: "0.75rem" }}>
                            {data.brand || "ApniShop"}
                        </span>
                        <span className="text-muted small">
                            {data.maincategory} • {data.subcategory}
                        </span>
                    </div>

                    {/* Product Title */}
                    <h2 className="fw-bold text-dark mb-2" style={{ lineHeight: 1.25 }}>{data.name}</h2>

                    {/* Rating & Authenticity */}
                    <div className="d-flex align-items-center gap-2 mb-3">
                        <span className="badge bg-warning text-dark fw-bold px-2 py-1 d-inline-flex align-items-center gap-1">
                            <i className="bi bi-star-fill text-dark"></i> {reviewStats.rating}
                        </span>
                        <span className="text-muted small">({reviewStats.total} customer ratings)</span>
                        <span className="text-success small ms-2"><i className="bi bi-shield-check me-1"></i>100% Genuine</span>
                    </div>

                    {/* Price Box */}
                    <div className="p-3 rounded-4 bg-light mb-4 border">
                        <div className="d-flex align-items-baseline gap-2">
                            <span className="fs-2 fw-bold text-dark">₹{Number(data.finalPrice || 0).toLocaleString("en-IN")}</span>
                            {data.basePrice > data.finalPrice && (
                                <del className="text-muted fs-5">₹{Number(data.basePrice).toLocaleString("en-IN")}</del>
                            )}
                            {data.discount > 0 && (
                                <span className="badge bg-danger rounded-pill px-3 py-1 fw-bold">{data.discount}% OFF</span>
                            )}
                        </div>
                        {data.basePrice > data.finalPrice && (
                            <div className="text-success small fw-semibold mt-1">
                                <i className="bi bi-tag-fill me-1"></i>You save ₹{Number(data.basePrice - data.finalPrice).toLocaleString("en-IN")} on this product
                            </div>
                        )}
                    </div>

                    {/* Color Selector */}
                    {data?.color?.length > 0 && (
                        <div className="mb-3">
                            <label className="fw-bold text-dark small text-uppercase mb-2 d-block">Available Colors</label>
                            <div className="d-flex flex-wrap gap-2">
                                {data.color.map((item, index) => (
                                    <button
                                        key={index}
                                        type="button"
                                        onClick={() => setSelected({ ...selected, color: item })}
                                        className={`btn btn-sm rounded-pill px-3 py-1 fw-semibold ${
                                            selected.color === item ? "btn-primary shadow-sm text-white" : "btn-white bg-white border text-secondary"
                                        }`}
                                    >
                                        {item}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Size Selector */}
                    {data?.size?.length > 0 && (
                        <div className="mb-4">
                            <label className="fw-bold text-dark small text-uppercase mb-2 d-block">Select Size</label>
                            <div className="d-flex flex-wrap gap-2">
                                {data.size.map((item, index) => (
                                    <button
                                        key={index}
                                        type="button"
                                        onClick={() => setSelected({ ...selected, size: item })}
                                        className={`btn btn-sm rounded-pill px-3 py-1 fw-semibold ${
                                            selected.size === item ? "btn-primary shadow-sm text-white" : "btn-white bg-white border text-secondary"
                                        }`}
                                    >
                                        {item}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Stock Status & Quantity Stepper */}
                    <div className="mb-4">
                        <div className="d-flex align-items-center gap-3">
                            {data.stock && (
                                <div className="input-group input-group-sm rounded-pill overflow-hidden border border-secondary" style={{ width: "125px" }}>
                                    <button
                                        type="button"
                                        className="btn btn-light border-0 px-3"
                                        onClick={() => selected.qty > 1 && setSelected({ ...selected, qty: selected.qty - 1 })}
                                    >
                                        <i className="bi bi-dash"></i>
                                    </button>
                                    <input
                                        type="text"
                                        readOnly
                                        className="form-control text-center border-0 bg-transparent fw-bold"
                                        value={selected.qty}
                                    />
                                    <button
                                        type="button"
                                        className="btn btn-light border-0 px-3"
                                        onClick={() => selected.qty < (data.stockQuantity || 10) && setSelected({ ...selected, qty: selected.qty + 1 })}
                                    >
                                        <i className="bi bi-plus"></i>
                                    </button>
                                </div>
                            )}

                            <div>
                                {data.stock ? (
                                    <span className="badge bg-success-subtle text-success border border-success-subtle px-3 py-2 rounded-pill small">
                                        <i className="bi bi-check2-circle me-1"></i>In Stock ({data.stockQuantity} items)
                                    </span>
                                ) : (
                                    <span className="badge bg-danger-subtle text-danger border border-danger-subtle px-3 py-2 rounded-pill small">
                                        Out of Stock
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Action CTA Buttons */}
                    <div className="d-flex flex-wrap gap-3 mb-4">
                        <button
                            type="button"
                            className="btn btn-primary rounded-pill px-4 py-3 flex-grow-1 fw-semibold shadow-sm d-flex align-items-center justify-content-center gap-2"
                            onClick={addToCart}
                            disabled={!data.stock}
                        >
                            <i className="bi bi-cart3 fs-5"></i> Add to Cart
                        </button>
                        <button
                            type="button"
                            className="btn btn-outline-danger rounded-pill px-4 py-3 fw-semibold d-flex align-items-center justify-content-center gap-2"
                            onClick={addToWishlist}
                        >
                            <i className="bi bi-heart fs-5"></i> Save
                        </button>
                    </div>

                    {/* Trust Perks */}
                    <div className="row g-2 pt-3 border-top">
                        <div className="col-6">
                            <div className="d-flex align-items-center text-muted small">
                                <i className="bi bi-truck text-primary fs-5 me-2"></i>
                                <span>Free Shipping on orders &gt; ₹500</span>
                            </div>
                        </div>
                        <div className="col-6">
                            <div className="d-flex align-items-center text-muted small">
                                <i className="bi bi-arrow-repeat text-primary fs-5 me-2"></i>
                                <span>7-Day Replacement Guarantee</span>
                            </div>
                        </div>
                        <div className="col-6">
                            <div className="d-flex align-items-center text-muted small">
                                <i className="bi bi-cash-stack text-primary fs-5 me-2"></i>
                                <span>Cash on Delivery Available</span>
                            </div>
                        </div>
                        <div className="col-6">
                            <div className="d-flex align-items-center text-muted small">
                                <i className="bi bi-shield-lock text-primary fs-5 me-2"></i>
                                <span>100% Secure Checkout</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Modern Tab Buttons */}
            <div className="d-flex gap-2 my-4 border-bottom pb-3">
                <button
                    type="button"
                    className={`btn rounded-pill px-4 py-2 fw-semibold small ${show === "Description" ? "btn-primary shadow-sm text-white" : "btn-light border text-muted"}`}
                    onClick={() => setShow("Description")}
                >
                    <i className="bi bi-file-text me-2"></i>Product Details
                </button>
                <button
                    type="button"
                    className={`btn rounded-pill px-4 py-2 fw-semibold small ${show === "Reviews" ? "btn-primary shadow-sm text-white" : "btn-light border text-muted"}`}
                    onClick={() => setShow("Reviews")}
                >
                    <i className="bi bi-star me-2"></i>Ratings & Reviews ({reviewList.length})
                </button>
            </div>

            <div className={`${show === "Description" ? "d-block" : "d-none"}`}>
                <div className='card shadow-sm border-0 rounded-4 p-4 text-dark' style={{ lineHeight: 1.8 }} dangerouslySetInnerHTML={{ __html: data.description }} />
            </div>
            <div className={`${show === "Reviews" ? "d-block" : "d-none"}`}>
                <div className="row">
                    <div className="col-md-4">
                        <div className="card p-2 text-center ">
                            <h2>Rating</h2>
                            <h3>{reviewStats.rating}/5</h3>
                            <h5>Total Reviews:{reviewStats.total}</h5>

                        </div>
                    </div>
                    <div className="col-md-8">
                        <div className="row align-items-center mb-2">
                            <div className='col-5 col-sm-3 small fw-semibold'>5 Star ({ reviewStats.star[4] })</div>
                            <div className='col-7 col-sm-9'>
                                <div className="progress" style={{ height: "10px" }}>
                                    <div className="progress-bar bg-primary" role="progressbar" style={{ width:`${reviewStats.total > 0 ? (reviewStats.star[4]/reviewStats.total)*100 : 0}%` }}></div>
                                </div>
                            </div>
                        </div>
                        <div className="row align-items-center mb-2">
                            <div className='col-5 col-sm-3 small fw-semibold'>4 Star ({ reviewStats.star[3] })</div>
                            <div className='col-7 col-sm-9'>
                                <div className="progress" style={{ height: "10px" }}>
                                    <div className="progress-bar bg-success" role="progressbar" style={{ width:`${reviewStats.total > 0 ? (reviewStats.star[3]/reviewStats.total)*100 : 0}%` }}></div>
                                </div>
                            </div>
                        </div>
                        <div className="row align-items-center mb-2">
                            <div className='col-5 col-sm-3 small fw-semibold'>3 Star ({ reviewStats.star[2] })</div>
                            <div className='col-7 col-sm-9'>
                                <div className="progress" style={{ height: "10px" }}>
                                    <div className="progress-bar bg-info" role="progressbar" style={{ width:`${reviewStats.total > 0 ? (reviewStats.star[2]/reviewStats.total)*100 : 0}%` }}></div>
                                </div>
                            </div>
                        </div>
                        <div className="row align-items-center mb-2">
                            <div className='col-5 col-sm-3 small fw-semibold'>2 Star ({ reviewStats.star[1] })</div>
                            <div className='col-7 col-sm-9'>
                                <div className="progress" style={{ height: "10px" }}>
                                    <div className="progress-bar bg-warning" role="progressbar" style={{ width:`${reviewStats.total > 0 ? (reviewStats.star[1]/reviewStats.total)*100 : 0}%` }}></div>
                                </div>
                            </div>
                        </div>
                        <div className="row align-items-center mb-2">
                            <div className='col-5 col-sm-3 small fw-semibold'>1 Star ({ reviewStats.star[0] })</div>
                            <div className='col-7 col-sm-9'>
                                <div className="progress" style={{ height: "10px" }}>
                                    <div className="progress-bar bg-danger" role="progressbar" style={{ width:`${reviewStats.total > 0 ? (reviewStats.star[0]/reviewStats.total)*100 : 0}%` }}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Customer Reviews List */}
                <div className="mt-4">
                  <h5 className="border-bottom pb-2 fw-bold text-dark">
                    <i className="bi bi-chat-left-text me-2 text-primary"></i>Customer Reviews ({reviewList.length})
                  </h5>
                  {reviewList.length === 0 ? (
                    <div className="alert alert-light border text-muted py-3">
                      No reviews yet for this product. Be the first to share your experience after ordering!
                    </div>
                  ) : (
                    reviewList.map((rev) => (
                      <div key={rev.id} className="card p-3 mb-2 border-0 bg-light shadow-sm">
                        <div className="d-flex justify-content-between align-items-center mb-1">
                          <span className="fw-bold text-dark">
                            <i className="bi bi-person-circle me-2 text-primary"></i>{rev.userName || "Customer"}
                          </span>
                          <span className="text-warning">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <i key={s} className={`bi ${s <= rev.rating ? "bi-star-fill" : "bi-star"}`}></i>
                            ))}
                          </span>
                        </div>
                        <p className="mb-1 text-dark">{rev.comment}</p>
                        <small className="text-muted">
                          {rev.createdAt ? new Date(rev.createdAt).toLocaleDateString() : ""}
                        </small>
                      </div>
                    ))
                  )}
                </div>
            </div>
            <div className="mt-4">
                <ProductSliders maincategory="Related Products" data={relatedProducts} />
            </div>

        </div>
    )
}
