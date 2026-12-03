import React from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import SingleProduct from "./SingleProduct";

export default function ProductSliders({ maincategory, data }) {
  if (!Array.isArray(data) || data.length === 0) return null;

  const sliderOptions = {
    breakpoints: {
      0: {
        slidesPerView: 2,
        spaceBetween: 10,
      },
      640: {
        slidesPerView: 2,
        spaceBetween: 14,
      },
      768: {
        slidesPerView: 3,
        spaceBetween: 18,
      },
      1024: {
        slidesPerView: 4,
        spaceBetween: 22,
      },
    },
    loop: Array.isArray(data) && data.length > 4,
    modules: [Autoplay],
    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
    },
  };

  return (
    <div className="container-fluid py-5">
      <div className="container">
        <div className="d-flex justify-content-between align-items-end mb-4">
          <div>
            <span className="badge bg-primary-subtle text-primary border border-primary-subtle px-3 py-1 rounded-pill fw-bold text-uppercase mb-1">
              {maincategory !== "Related Products" ? `${maincategory} Showcase` : "Recommendations"}
            </span>
            <h3 className="fw-bold text-dark mb-0">
              {maincategory === "Related Products"
                ? "Similar Products You May Like"
                : `Featured in ${maincategory}`}
            </h3>
          </div>
          <Link
            to={`/shop?search=${encodeURIComponent(maincategory)}`}
            className="btn btn-outline-primary btn-sm rounded-pill px-3 d-none d-md-inline-flex align-items-center gap-1 fw-semibold text-decoration-none"
          >
            View All <i className="bi bi-arrow-right"></i>
          </Link>
        </div>

        <Swiper {...sliderOptions} className="py-2">
          {data.map((item) => (
            <SwiperSlide key={item.id} className="h-auto pb-3">
              <SingleProduct item={item} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
