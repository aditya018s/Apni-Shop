/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Manipulation } from "swiper/modules";
import "swiper/css";

import About from "../component/About";
import Features from "../component/Features";
import ProductSliders from "../component/ProductSliders";
import Testimonial from "../component/Testimonial";
import Products from "../component/Products";

import { getSetting } from "../Redux/ActionCreators/SettingActionCreator";
import { getProduct } from "../Redux/ActionCreators/ProductActionCreator";
import { getMaincategory} from "../Redux/ActionCreators/MaincategoryActionCreator";

export default function HomePage() {
  let [settingData, setSettingData] = useState({
    siteName: import.meta.env.VITE_APP_SITE_NAME,
  });
  let SettingStateData = useSelector((state) => state.SettingStateData);
  let ProductStateData = useSelector((state) => state.ProductStateData);
  let MaincategoryStateData = useSelector((state) => state.MaincategoryStateData);
  let dispatch = useDispatch();

  let sliderOptions = {
    loop: true,
    modules: [Autoplay],
    autoplay: {
      delay: 2000,
      disableOnInteraction: false,
    },
  };
    useEffect(() => {
    (() => {
      dispatch(getSetting());
      if (SettingStateData.length) {
        let item = SettingStateData[0];
        setSettingData({
          siteName: item.siteName ? item.siteName : settingData.siteName,
        });
      }
    })();
  }, [SettingStateData.length]);

  useEffect(()=>{
    (()=>dispatch(getProduct()))()
  },[ProductStateData.length]) 

  useEffect(()=>{
    (()=>dispatch(getMaincategory()))()
  },[MaincategoryStateData.length]) 
  
  return (
    <>
      <Swiper {...sliderOptions} className="hero-swiper" style={{ height: 600, position: "relative" }}>
        {/* Slide 1 */}
        <SwiperSlide>
          <div className="position-relative h-100 w-100 overflow-hidden d-flex align-items-center">
            <img
              src="/slide_image/Slider1.jpg"
              className="my-slider-image"
              alt="Fashion Banner"
              style={{ objectFit: "cover" }}
            />
            <div className="hero-gradient-overlay"></div>
            <div className="container hero-content py-4 py-md-5">
              <div className="row justify-content-start">
                <div className="col-lg-7 col-md-9 text-start">
                  <span className="glass-pill mb-2 mb-md-3">
                    <i className="bi bi-stars text-warning me-2"></i>Welcome to {settingData.siteName} • 2026 Season
                  </span>
                  <h1 className="hero-title display-3 text-white fw-bold mb-2 mb-md-3">
                    Style That Defines You.
                  </h1>
                  <p className="lead text-light mb-3 mb-md-4 d-none d-md-block" style={{ opacity: 0.9 }}>
                    Explore curated fashion collections, trending streetwear, and everyday staples tailored for effortless confidence.
                  </p>
                  <div className="d-flex flex-wrap gap-2 gap-md-3 pt-2">
                    <Link
                      to="/shop"
                      className="btn btn-primary rounded-pill py-2 py-md-3 px-3 px-md-4 fw-semibold shadow d-inline-flex align-items-center gap-2 hero-btn"
                    >
                      <i className="bi bi-bag-check"></i> Shop Collection
                    </Link>
                    <Link
                      to="/shop"
                      className="btn btn-outline-light rounded-pill py-2 py-md-3 px-3 px-md-4 fw-semibold d-inline-flex align-items-center gap-2 hero-btn"
                    >
                      Explore Deals <i className="bi bi-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
          <div className="position-relative h-100 w-100 overflow-hidden d-flex align-items-center">
            <img
              src="/slide_image/Slider2.jpg"
              className="my-slider-image"
              alt="Summer Collection"
              style={{ objectFit: "cover" }}
            />
            <div className="hero-gradient-overlay"></div>
            <div className="container hero-content py-4 py-md-5">
              <div className="row justify-content-start">
                <div className="col-lg-7 col-md-9 text-start">
                  <span className="glass-pill mb-2 mb-md-3">
                    <i className="bi bi-fire text-danger me-2"></i>Trending Now • Up to 40% Off
                  </span>
                  <h1 className="hero-title display-3 text-white fw-bold mb-2 mb-md-3">
                    Where Fashion Meets Confidence.
                  </h1>
                  <p className="lead text-light mb-3 mb-md-4 d-none d-md-block" style={{ opacity: 0.9 }}>
                    Step into the spotlight with our bestselling apparel, handpicked fabrics, and modern aesthetics.
                  </p>
                  <div className="d-flex flex-wrap gap-2 gap-md-3 pt-2">
                    <Link
                      to="/shop"
                      className="btn btn-primary rounded-pill py-2 py-md-3 px-3 px-md-4 fw-semibold shadow d-inline-flex align-items-center gap-2 hero-btn"
                    >
                      <i className="bi bi-bag-check"></i> Discover Now
                    </Link>
                    <Link
                      to="/shop"
                      className="btn btn-outline-light rounded-pill py-2 py-md-3 px-3 px-md-4 fw-semibold d-inline-flex align-items-center gap-2 hero-btn"
                    >
                      View Catalog <i className="bi bi-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 3 */}
        <SwiperSlide>
          <div className="position-relative h-100 w-100 overflow-hidden d-flex align-items-center">
            <img
              src="/slide_image/Slider3.jpg"
              className="my-slider-image"
              alt="Tech & Gadgets"
              style={{ objectFit: "cover" }}
            />
            <div className="hero-gradient-overlay"></div>
            <div className="container hero-content py-4 py-md-5">
              <div className="row justify-content-start">
                <div className="col-lg-7 col-md-9 text-start">
                  <span className="glass-pill mb-2 mb-md-3">
                    <i className="bi bi-lightning-charge text-warning me-2"></i>Smart Electronics • Premium Audio
                  </span>
                  <h1 className="hero-title display-3 text-white fw-bold mb-2 mb-md-3">
                    Smart Tech for a Smarter Life.
                  </h1>
                  <p className="lead text-light mb-3 mb-md-4 d-none d-md-block" style={{ opacity: 0.9 }}>
                    Upgrade your everyday tech with cutting-edge electronics, audio gear, and lifestyle accessories.
                  </p>
                  <div className="d-flex flex-wrap gap-2 gap-md-3 pt-2">
                    <Link
                      to="/shop"
                      className="btn btn-primary rounded-pill py-2 py-md-3 px-3 px-md-4 fw-semibold shadow d-inline-flex align-items-center gap-2 hero-btn"
                    >
                      <i className="bi bi-bag-check"></i> Shop Gadgets
                    </Link>
                    <Link
                      to="/shop"
                      className="btn btn-outline-light rounded-pill py-2 py-md-3 px-3 px-md-4 fw-semibold d-inline-flex align-items-center gap-2 hero-btn"
                    >
                      Explore Deals <i className="bi bi-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 4 */}
        <SwiperSlide>
          <div className="position-relative h-100 w-100 overflow-hidden d-flex align-items-center">
            <img
              src="/slide_image/Slider4.jpg"
              className="my-slider-image"
              alt="Kids & Lifestyle"
              style={{ objectFit: "cover" }}
            />
            <div className="hero-gradient-overlay"></div>
            <div className="container hero-content py-4 py-md-5">
              <div className="row justify-content-start">
                <div className="col-lg-7 col-md-9 text-start">
                  <span className="glass-pill mb-2 mb-md-3">
                    <i className="bi bi-heart-fill text-danger me-2"></i>Kids & Family Collection
                  </span>
                  <h1 className="hero-title display-3 text-white fw-bold mb-2 mb-md-3">
                    Fun, Comfort & Cute All in One.
                  </h1>
                  <p className="lead text-light mb-3 mb-md-4 d-none d-md-block" style={{ opacity: 0.9 }}>
                    Adorable outfits and cozy comfort for little ones, created with premium child-safe fabrics.
                  </p>
                  <div className="d-flex flex-wrap gap-2 gap-md-3 pt-2">
                    <Link
                      to="/shop"
                      className="btn btn-primary rounded-pill py-2 py-md-3 px-3 px-md-4 fw-semibold shadow d-inline-flex align-items-center gap-2 hero-btn"
                    >
                      <i className="bi bi-bag-check"></i> Shop Kids
                    </Link>
                    <Link
                      to="/shop"
                      className="btn btn-outline-light rounded-pill py-2 py-md-3 px-3 px-md-4 fw-semibold d-inline-flex align-items-center gap-2 hero-btn"
                    >
                      Browse All <i className="bi bi-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>

      {/* 4-Pillar Trust Features Bar */}
      <div className="container my-4 my-md-5">
        <div className="row g-2 g-md-3">
          <div className="col-lg-3 col-6">
            <div className="trust-pillar-card d-flex align-items-center p-3 rounded-4 bg-light border h-100 shadow-sm">
              <div className="feature-icon-wrapper me-2 me-md-3 mb-0" style={{ width: "46px", height: "46px", fontSize: "1.25rem", flexShrink: 0 }}>
                <i className="bi bi-truck text-primary"></i>
              </div>
              <div>
                <h6 className="mb-0 fw-bold text-dark">Free Shipping</h6>
                <small className="text-muted" style={{ fontSize: "0.78rem" }}>On orders over ₹500</small>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-6">
            <div className="trust-pillar-card d-flex align-items-center p-3 rounded-4 bg-light border h-100 shadow-sm">
              <div className="feature-icon-wrapper me-2 me-md-3 mb-0" style={{ width: "46px", height: "46px", fontSize: "1.25rem", flexShrink: 0 }}>
                <i className="bi bi-shield-check text-primary"></i>
              </div>
              <div>
                <h6 className="mb-0 fw-bold text-dark">Secure Payment</h6>
                <small className="text-muted" style={{ fontSize: "0.78rem" }}>100% Protected Checkout</small>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-6">
            <div className="trust-pillar-card d-flex align-items-center p-3 rounded-4 bg-light border h-100 shadow-sm">
              <div className="feature-icon-wrapper me-2 me-md-3 mb-0" style={{ width: "46px", height: "46px", fontSize: "1.25rem", flexShrink: 0 }}>
                <i className="bi bi-arrow-repeat text-primary"></i>
              </div>
              <div>
                <h6 className="mb-0 fw-bold text-dark">7-Day Easy Returns</h6>
                <small className="text-muted" style={{ fontSize: "0.78rem" }}>Instant replacement policy</small>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-6">
            <div className="trust-pillar-card d-flex align-items-center p-3 rounded-4 bg-light border h-100 shadow-sm">
              <div className="feature-icon-wrapper me-2 me-md-3 mb-0" style={{ width: "46px", height: "46px", fontSize: "1.25rem", flexShrink: 0 }}>
                <i className="bi bi-headset text-primary"></i>
              </div>
              <div>
                <h6 className="mb-0 fw-bold text-dark">24/7 Support</h6>
                <small className="text-muted" style={{ fontSize: "0.78rem" }}>Dedicated priority desk</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      <About />
      {ProductStateData.length === 0 ? (
        <div className="container py-5">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
            <div>
              <span className="badge bg-primary-subtle text-primary px-3 py-1 rounded-pill fw-bold mb-2">Loading Catalog</span>
              <h3 className="fw-bold text-dark mb-0">Waking Up Server & Fetching Products...</h3>
              <small className="text-muted">First load after server sleep can take up to 30–45 seconds.</small>
            </div>
            <button type="button" onClick={() => dispatch(getProduct())} className="btn btn-outline-primary btn-sm rounded-pill px-3 fw-semibold">
              <i className="bi bi-arrow-clockwise me-1"></i>Retry
            </button>
          </div>
          <div className="row g-2 g-md-4 placeholder-glow">
            {[1, 2, 3, 4].map((n) => (
              <div className="col-xl-3 col-lg-4 col-md-6 col-6" key={n}>
                <div className="card border rounded-4 p-3 h-100 shadow-sm">
                  <div className="placeholder col-12 rounded-3 mb-3" style={{ height: "190px", backgroundColor: "#e2e8f0" }}></div>
                  <span className="placeholder col-5 rounded mb-2"></span>
                  <span className="placeholder col-10 rounded mb-2"></span>
                  <span className="placeholder col-7 rounded mb-3"></span>
                  <span className="placeholder col-12 rounded-pill py-3"></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        MaincategoryStateData.filter(x=>x.status).map((item)=>{
          let data=ProductStateData.filter(x=>x.maincategory===item.name)
            if(data.length)
              return <ProductSliders key={item.id} maincategory={item.name} data={data}/>
        })
      )}
      <Features />
      
      <Products maincategory={MaincategoryStateData.filter(x=>x.status)} data={ProductStateData.filter(x=>x.status)}/>
      <Testimonial />
    </>
  );
}
