import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import { getTestimonial } from "../Redux/ActionCreators/TestimonialActionCreator";
import { Link } from "react-router-dom";

export default function Testimonial({ pid }) {
  let TestimonialStateData = useSelector((state) => state.TestimonialStateData);
  let dispatch = useDispatch();

  let filteredReviews = Array.isArray(TestimonialStateData)
    ? TestimonialStateData.filter((x) => (pid ? x.product === pid : x.star >= 4))
    : [];

  let sliderOptions = {
    breakpoints: {
      640: {
        slidesPerView: 1,
        spaceBetween: 0,
      },
      768: {
        slidesPerView: 2,
        spaceBetween: 10,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 20,
      },
    },
    loop: filteredReviews.length > 3,
    modules: [Autoplay],
    autoplay: {
      delay: 2000,
      disableOnInteraction: false,
    },
  };

  function getStar(star) {
    if (star === 5)
      return (
        <>
          {" "}
          <i className="bi bi-star-fill text-warning"></i>{" "}
          <i className="bi bi-star-fill text-warning"></i>
          <i className="bi bi-star-fill text-warning"></i>
          <i className="bi bi-star-fill text-warning"></i>
          <i className="bi bi-star-fill text-warning"></i>
        </>
      );
    else if (star === 4)
      return (
        <>
          {" "}
          <i className="bi bi-star-fill text-warning"></i>
          <i className="bi bi-star-fill text-warning"></i>
          <i className="bi bi-star-fill text-warning"></i>
          <i className="bi bi-star-fill text-warning"></i>
          <i className="bi bi-star text-warning"></i>
        </>
      );
    else if (star === 3)
      return (
        <>
          {" "}
          <i className="bi bi-star-fill text-warning"></i>
          <i className="bi bi-star-fill text-warning"></i>
          <i className="bi bi-star-fill text-warning"></i>
          <i className="bi bi-star text-warning">
            <i className="bi bi-star text-warning"></i>
          </i>
        </>
      );
    else if (star === 2)
      return (
        <>
          {" "}
          <i className="bi bi-star-fill text-warning"></i>
          <i className="bi bi-star-fill text-warning"></i>
          <i className="bi bi-star text-warning"></i>
          <i className="bi bi-star text-warning">
            <i className="bi bi-star text-warning"></i>
          </i>
        </>
      );
    else if (star === 1)
      return (
        <>
          {" "}
          <i className="bi bi-star-fill text-warning"></i>
          <i className="bi bi-star text-warning"></i>
          <i className="bi bi-star text-warning"></i>
          <i className="bi bi-star text-warning">
            <i className="bi bi-star text-warning"></i>
          </i>
        </>
      );
  }

  useEffect(() => {
    (() => {
      dispatch(getTestimonial());
    })();
  }, [TestimonialStateData.length]);

  return (
    <>
      <div className="container-fluid py-5">
        <div className="container">
          {pid === undefined ? (
            <div className="text-center mx-auto mb-5">
              <h5 className="d-inline-block text-primary text-uppercase border-bottom border-5">
                Reviews
              </h5>
              <h1>Our Happy Customers</h1>
              <p>
                Our customers love shopping with ApniShop for its quality
                products, fast delivery, and reliable service. Their trust
                inspires us to keep improving every day. From fashion to
                electronics, positive experiences and happy feedback reflect our
                commitment to making every purchase smooth, secure, and truly
                satisfying for all our valued shoppers.
              </p>
            </div>
          ) : null}
          <div className="row justify-content-center">
            <div className="col-12">
              <Swiper {...sliderOptions}>
                <div className=" testimonial-carousel">
                  {filteredReviews.map((x) => {
                    return (
                      <SwiperSlide key={x.id}>
                        <div className="testimonial-item text-center">
                          <div className="position-relative mb-5">
                            <Link className="fs-5" to={`/product/${x.product}`}>
                              {x.pname}
                            </Link>
                            <div className="text-center">{getStar(x.star)}</div>
                          </div>
                          <p className="testimonial-message">{x.message}</p>
                          <hr className="w-25 mx-auto" />
                          <h5>{x.userName}</h5>
                        </div>
                      </SwiperSlide>
                    );
                  })}
                </div>
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
