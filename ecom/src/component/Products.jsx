import React, { useState } from "react";
import SingleProduct from "./SingleProduct";

export default function Products({ maincategory, data }) {
  let [selected, setSelected] = useState("");

  const filteredList = data
    .filter((x) => selected === "" || x.maincategory === selected)
    .slice(0, 24);

  return (
    <div className="container-fluid py-5 bg-light">
      <div className="container">
        <div className="text-center mx-auto mb-5" style={{ maxWidth: "600px" }}>
          <span className="badge bg-primary-subtle text-primary border border-primary-subtle px-3 py-2 rounded-pill fw-bold text-uppercase mb-2">
            Trending Catalog
          </span>
          <h2 className="fw-bold text-dark mt-1">Our Latest Products</h2>
          <p className="text-muted small">
            Handpicked bestsellers and newly arrived collections tailored for quality and everyday elegance.
          </p>
        </div>

        {/* Category Pills Bar */}
        <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
          <button
            type="button"
            className={`btn rounded-pill px-4 py-2 fw-semibold small ${
              selected === ""
                ? "btn-primary shadow-sm text-white"
                : "btn-white bg-white border text-secondary shadow-sm"
            }`}
            onClick={() => setSelected("")}
          >
            All Products
          </button>
          {maincategory.map((item) => (
            <button
              type="button"
              className={`btn rounded-pill px-4 py-2 fw-semibold small ${
                selected === item.name
                  ? "btn-primary shadow-sm text-white"
                  : "btn-white bg-white border text-secondary shadow-sm"
              }`}
              key={item.id}
              onClick={() => setSelected(item.name)}
            >
              {item.name}
            </button>
          ))}
        </div>

        {/* Product Cards Grid: 2 columns on mobile (col-6), 4 on desktop (col-xl-3) */}
        <div className="row g-2 g-md-4">
          {filteredList.map((item) => (
            <div className="col-xl-3 col-lg-4 col-md-6 col-6" key={item.id}>
              <SingleProduct item={item} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
