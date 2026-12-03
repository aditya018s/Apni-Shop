import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { createWishlist, deleteWishlist } from "../Redux/ActionCreators/WishlistActionCreator";

export default function SingleProduct({ item }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const WishlistStateData = useSelector((state) => state.WishlistStateData);
  const currentUserId = localStorage.getItem("userid");
  const isLoggedIn = Boolean(localStorage.getItem("login"));

  const existingWishlist = Array.isArray(WishlistStateData)
    ? WishlistStateData.find(
        (x) => String(x.user) === String(currentUserId) && String(x.product) === String(item.id)
      )
    : null;

  const isWishlisted = Boolean(existingWishlist);

  function handleWishlistToggle(e) {
    e.preventDefault();
    e.stopPropagation();
    if (!isLoggedIn || !localStorage.getItem("token") || !currentUserId) {
      localStorage.clear();
      navigate("/login");
      return;
    }

    if (isWishlisted && existingWishlist) {
      dispatch(deleteWishlist({ id: existingWishlist.id }));
    } else {
      dispatch(
        createWishlist({
          user: currentUserId,
          product: item.id,
          name: item.name,
          brand: item.brand || "",
          color: Array.isArray(item.color) && item.color.length > 0 ? item.color[0] : "Default",
          size: Array.isArray(item.size) && item.size.length > 0 ? item.size[0] : "Regular",
          price: item.finalPrice,
          pic: Array.isArray(item.pic) && item.pic.length > 0 ? item.pic[0] : "",
        })
      );
    }
  }

  const imageSrc =
    item.pic?.length > 0 && item.pic[0]
      ? `${import.meta.env.VITE_APP_IMAGE_SERVER}${item.pic[0]}`
      : "/noimage.png";

  const savings =
    item.basePrice && item.finalPrice && item.basePrice > item.finalPrice
      ? item.basePrice - item.finalPrice
      : 0;

  return (
    <div className="product-card h-100">
      {/* Floating Badges */}
      <div className="img-wrapper">
        {item.discount > 0 && (
          <span className="badge-discount">
            {item.discount}% OFF
          </span>
        )}

        <button
          type="button"
          onClick={handleWishlistToggle}
          className="btn-wishlist-float"
          title={isWishlisted ? "Remove from Wishlist" : "Save to Wishlist"}
          aria-label="Wishlist"
        >
          <i
            className={`bi ${
              isWishlisted ? "bi-heart-fill text-danger" : "bi-heart text-secondary"
            }`}
            style={{ fontSize: "1rem" }}
          ></i>
        </button>

        <Link to={`/product/${item.id}`} className="w-100 h-100 d-flex align-items-center justify-content-center text-decoration-none">
          <img
            src={imageSrc}
            alt={item.name}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = "/noimage.png";
            }}
          />
        </Link>
      </div>

      {/* Card Content */}
      <div className="p-3 d-flex flex-column flex-grow-1">
        {/* Brand & Stock Status */}
        <div className="d-flex justify-content-between align-items-center mb-1">
          <span
            className="text-uppercase fw-semibold text-muted"
            style={{ fontSize: "0.72rem", letterSpacing: "0.5px" }}
          >
            {item.brand || "ApniShop"}
          </span>

          {item.stockQuantity > 5 ? (
            <span
              className="badge bg-success-subtle text-success border border-success-subtle"
              style={{ fontSize: "0.68rem" }}
            >
              <i className="bi bi-check2 me-1"></i>In Stock
            </span>
          ) : item.stockQuantity > 0 ? (
            <span
              className="badge bg-warning-subtle text-warning border border-warning-subtle"
              style={{ fontSize: "0.68rem" }}
            >
              Only {item.stockQuantity} left
            </span>
          ) : (
            <span
              className="badge bg-danger-subtle text-danger border border-danger-subtle"
              style={{ fontSize: "0.68rem" }}
            >
              Sold Out
            </span>
          )}
        </div>

        {/* Product Title */}
        <Link
          to={`/product/${item.id}`}
          className="text-dark fw-bold text-decoration-none line-clamp-2 my-1"
          style={{ fontSize: "0.95rem" }}
          title={item.name}
        >
          {item.name}
        </Link>

        {/* Price & Savings */}
        <div className="mt-auto pt-2 border-top">
          <div className="d-flex align-items-baseline gap-2">
            <span className="fs-5 fw-bold text-dark">
              ₹{Number(item.finalPrice || 0).toLocaleString("en-IN")}
            </span>
            {item.basePrice > item.finalPrice && (
              <span className="text-muted text-decoration-line-through small">
                ₹{Number(item.basePrice).toLocaleString("en-IN")}
              </span>
            )}
          </div>
          {savings > 0 && (
            <div className="text-success small fw-semibold" style={{ fontSize: "0.75rem" }}>
              Save ₹{Number(savings).toLocaleString("en-IN")}
            </div>
          )}
        </div>

        {/* CTA Button */}
        <Link
          to={`/product/${item.id}`}
          className="btn btn-primary btn-sm w-100 rounded-pill py-2 mt-3 d-flex align-items-center justify-content-center gap-2 fw-semibold shadow-sm text-decoration-none"
        >
          <i className="bi bi-bag-plus"></i> View Details
        </Link>
      </div>
    </div>
  );
}
