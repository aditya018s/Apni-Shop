import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getMaincategory } from "../Redux/ActionCreators/MaincategoryActionCreator";
import { getSubcategory } from "../Redux/ActionCreators/SubcategoryActionCreator";
import { getBrand } from "../Redux/ActionCreators/BrandActionCreator";
import { getProduct } from "../Redux/ActionCreators/ProductActionCreator";
import { useDispatch, useSelector } from "react-redux";
import SingleProduct from "../component/SingleProduct";

const colors = ["White", "Black", "Blue", "Red", "Green", "Yellow", "Pink", "Navy", "Orange", "Lavendar"];
const sizes = ["XS", "S", "M", "L", "XL", "XXL", "XXXL", "28", "30", "32", "34", "36", "38", "40"];

export default function ShopPage() {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [sortFilter, setSortFilter] = useState("1");
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const [filter, setFilter] = useState({
    maincategory: [],
    subcategory: [],
    brand: [],
    color: [],
    size: [],
  });

  const [data, setData] = useState([]);

  const MaincategoryStateData = useSelector((state) => state.MaincategoryStateData);
  const SubcategoryStateData = useSelector((state) => state.SubcategoryStateData);
  const BrandStateData = useSelector((state) => state.BrandStateData);
  const ProductStateData = useSelector((state) => state.ProductStateData);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getMaincategory());
    dispatch(getSubcategory());
    dispatch(getBrand());
    dispatch(getProduct());
  }, [dispatch]);

  function getInputCheckbox(key, value) {
    let arr = [...filter[key]];
    if (arr.includes(value)) {
      arr = arr.filter((x) => x !== value);
    } else {
      arr.push(value);
    }
    const updatedFilter = { ...filter, [key]: arr };
    setFilter(updatedFilter);
    applyFilter(updatedFilter);
  }

  function clearAllFilters() {
    const emptyFilter = {
      maincategory: [],
      subcategory: [],
      brand: [],
      color: [],
      size: [],
    };
    setFilter(emptyFilter);
    setSearch("");
    applyFilter(emptyFilter);
  }

  function applyFilter(currentFilter) {
    let filtered = ProductStateData.filter(
      (x) =>
        x.status &&
        (currentFilter.maincategory.length === 0 ||
          currentFilter.maincategory.includes(x.maincategory || x.subCategory?.mainCategory?.name)) &&
        (currentFilter.subcategory.length === 0 ||
          currentFilter.subcategory.includes(x.subcategory || x.subCategory?.name)) &&
        (currentFilter.brand.length === 0 ||
          currentFilter.brand.includes(x.brand || x.brand?.name)) &&
        (currentFilter.color.length === 0 ||
          (Array.isArray(x.color) && currentFilter.color.some((c) => x.color.includes(c)))) &&
        (currentFilter.size.length === 0 ||
          (Array.isArray(x.size) && currentFilter.size.some((s) => x.size.includes(s))))
    );
    applySortFilter(sortFilter, filtered);
  }

  function postSearchData(e) {
    e.preventDefault();
    if (!search.trim()) {
      applyFilter(filter);
      return;
    }
    const ch = search.toLowerCase();
    const filtered = ProductStateData.filter(
      (x) =>
        x.status &&
        ((x.name && x.name.toLowerCase().includes(ch)) ||
          (x.maincategory && x.maincategory.toLowerCase().includes(ch)) ||
          (x.subcategory && x.subcategory.toLowerCase().includes(ch)) ||
          (x.brand && x.brand.toLowerCase().includes(ch)) ||
          (Array.isArray(x.color) && x.color.some((c) => c.toLowerCase().includes(ch))))
    );
    applySortFilter(sortFilter, filtered);
  }

  function applySortFilter(sortOption, listData) {
    setSortFilter(sortOption);
    let sorted = [...listData];
    if (sortOption === "1") {
      sorted.sort((x, y) => (y.id || 0) - (x.id || 0));
    } else if (sortOption === "2") {
      sorted.sort((x, y) => (x.finalPrice || 0) - (y.finalPrice || 0));
    } else if (sortOption === "3") {
      sorted.sort((x, y) => (y.finalPrice || 0) - (x.finalPrice || 0));
    }
    setData(sorted);
  }

  useEffect(() => {
    const q = searchParams.get("search");
    if (q != null && q.trim()) {
      setSearch(q);
      const ch = q.toLowerCase();
      const filtered = ProductStateData.filter(
        (x) =>
          x.status &&
          ((x.name && x.name.toLowerCase().includes(ch)) ||
            (x.maincategory && x.maincategory.toLowerCase().includes(ch)) ||
            (x.subcategory && x.subcategory.toLowerCase().includes(ch)) ||
            (x.brand && x.brand.toLowerCase().includes(ch)))
      );
      applySortFilter(sortFilter, filtered);
    } else if (ProductStateData.length) {
      applyFilter(filter);
    }
  }, [searchParams, ProductStateData]);

  const activeFilterCount =
    filter.maincategory.length +
    filter.subcategory.length +
    filter.brand.length +
    filter.color.length +
    filter.size.length;

  return (
    <div className="container-fluid my-3 my-md-4 px-2 px-md-4 px-lg-5">
      {/* Mobile-only Filter & Refine Trigger Bar */}
      <div className="d-lg-none d-flex gap-2 mb-3">
        <button
          type="button"
          className={`btn w-100 rounded-pill py-2 fw-semibold d-flex align-items-center justify-content-center gap-2 ${
            showMobileFilter ? "btn-primary text-white" : "btn-outline-primary bg-white shadow-sm"
          }`}
          onClick={() => setShowMobileFilter(!showMobileFilter)}
        >
          <i className="bi bi-funnel-fill"></i>
          {showMobileFilter ? "Hide Filters" : "Filter & Refine"}
          {activeFilterCount > 0 && (
            <span className="badge bg-danger rounded-pill ms-1">{activeFilterCount}</span>
          )}
        </button>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={clearAllFilters}
            className="btn btn-outline-danger rounded-pill px-3 py-2 fw-semibold text-nowrap"
            title="Clear all filters"
          >
            Reset
          </button>
        )}
      </div>

      <div className="row g-3 g-md-4">
        {/* Filter Sidebar (col-lg-3, collapsible on mobile) */}
        <div className={`col-lg-3 ${showMobileFilter ? "d-block mb-3" : "d-none d-lg-block"}`}>
          <div className="card shadow-sm border-0 rounded-4 p-3 p-md-4 sticky-top" style={{ top: "90px" }}>
            <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
              <h6 className="fw-bold m-0 text-dark">
                <i className="bi bi-funnel-fill text-primary me-2"></i>Filter Products
              </h6>
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="btn btn-sm btn-link text-danger text-decoration-none p-0 fw-semibold"
                  style={{ fontSize: "0.8rem" }}
                >
                  Clear All ({activeFilterCount})
                </button>
              )}
            </div>

            {/* Maincategory */}
            <div className="mb-4">
              <h6 className="fw-bold text-dark small text-uppercase mb-2">Category</h6>
              <div style={{ maxHeight: "170px", overflowY: "auto" }}>
                {MaincategoryStateData.filter((x) => x.status).map((item) => (
                  <div key={item.id} className="form-check mb-1">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id={`mc-${item.id}`}
                      onChange={() => getInputCheckbox("maincategory", item.name)}
                      checked={filter.maincategory.includes(item.name)}
                    />
                    <label className="form-check-label text-secondary small" htmlFor={`mc-${item.id}`}>
                      {item.name}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Subcategory */}
            <div className="mb-4">
              <h6 className="fw-bold text-dark small text-uppercase mb-2">Subcategory</h6>
              <div style={{ maxHeight: "170px", overflowY: "auto" }}>
                {SubcategoryStateData.filter((x) => x.status).map((item) => (
                  <div key={item.id} className="form-check mb-1">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id={`sc-${item.id}`}
                      onChange={() => getInputCheckbox("subcategory", item.name)}
                      checked={filter.subcategory.includes(item.name)}
                    />
                    <label className="form-check-label text-secondary small" htmlFor={`sc-${item.id}`}>
                      {item.name}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Brand */}
            <div className="mb-4">
              <h6 className="fw-bold text-dark small text-uppercase mb-2">Brand</h6>
              <div style={{ maxHeight: "170px", overflowY: "auto" }}>
                {BrandStateData.filter((x) => x.status).map((item) => (
                  <div key={item.id} className="form-check mb-1">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id={`br-${item.id}`}
                      onChange={() => getInputCheckbox("brand", item.name)}
                      checked={filter.brand.includes(item.name)}
                    />
                    <label className="form-check-label text-secondary small" htmlFor={`br-${item.id}`}>
                      {item.name}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Colors */}
            <div className="mb-3">
              <h6 className="fw-bold text-dark small text-uppercase mb-2">Color</h6>
              <div className="d-flex flex-wrap gap-1">
                {colors.map((c, idx) => {
                  const isChecked = filter.color.includes(c);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => getInputCheckbox("color", c)}
                      className={`btn btn-sm rounded-pill px-2 py-1 small ${
                        isChecked
                          ? "btn-primary text-white"
                          : "btn-outline-secondary border text-muted"
                      }`}
                      style={{ fontSize: "0.75rem" }}
                    >
                      {c}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sizes */}
            <div>
              <h6 className="fw-bold text-dark small text-uppercase mb-2">Size</h6>
              <div className="d-flex flex-wrap gap-1">
                {sizes.map((s, idx) => {
                  const isChecked = filter.size.includes(s);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => getInputCheckbox("size", s)}
                      className={`btn btn-sm rounded-pill px-2 py-1 small ${
                        isChecked
                          ? "btn-primary text-white"
                          : "btn-outline-secondary border text-muted"
                      }`}
                      style={{ fontSize: "0.75rem" }}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mobile-only Apply & Close CTA */}
            <div className="d-lg-none mt-4 pt-3 border-top">
              <button
                type="button"
                className="btn btn-primary w-100 rounded-pill py-2 fw-semibold shadow-sm"
                onClick={() => setShowMobileFilter(false)}
              >
                <i className="bi bi-check2 me-1"></i> Apply & View ({data.length}) Items
              </button>
            </div>
          </div>
        </div>

        {/* Products Grid Area (col-lg-9) */}
        <div className="col-lg-9">
          {/* Top Bar: Search, Sort, Counter */}
          <div className="card shadow-sm border-0 rounded-4 p-3 mb-4">
            <div className="row g-3 align-items-center">
              <div className="col-md-7">
                <form onSubmit={postSearchData}>
                  <div className="input-group flex-nowrap rounded-pill overflow-hidden border border-primary bg-light">
                    <input
                      type="search"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search products by title, category, or brand..."
                      className="form-control border-0 bg-transparent px-3 py-2"
                      style={{ fontSize: "0.9rem", boxShadow: "none" }}
                    />
                    <button className="btn btn-primary px-4 fw-semibold border-0" type="submit">
                      <i className="bi bi-search me-1"></i> Search
                    </button>
                  </div>
                </form>
              </div>

              <div className="col-md-5 d-flex align-items-center justify-content-md-end gap-2">
                <span className="small text-muted text-nowrap">Sort by:</span>
                <select
                  value={sortFilter}
                  onChange={(e) => applySortFilter(e.target.value, data)}
                  className="form-select form-select-sm rounded-pill border shadow-none"
                  style={{ width: "auto" }}
                >
                  <option value="1">Latest Additions</option>
                  <option value="2">Price: Low to High</option>
                  <option value="3">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Active Filter Chips */}
            {activeFilterCount > 0 && (
              <div className="d-flex flex-wrap align-items-center gap-2 mt-3 pt-2 border-top">
                <span className="small text-muted me-1">Active filters:</span>
                {Object.keys(filter).map((key) =>
                  filter[key].map((val) => (
                    <span
                      key={`${key}-${val}`}
                      className="badge bg-light text-primary border border-primary rounded-pill px-3 py-1 d-inline-flex align-items-center gap-1"
                      style={{ fontSize: "0.78rem" }}
                    >
                      <span>{val}</span>
                      <i
                        className="bi bi-x-circle-fill text-muted ms-1 cursor-pointer"
                        style={{ cursor: "pointer" }}
                        onClick={() => getInputCheckbox(key, val)}
                      ></i>
                    </span>
                  ))
                )}
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="btn btn-sm btn-link text-danger text-decoration-none p-0 ms-2 small"
                  style={{ fontSize: "0.78rem" }}
                >
                  Reset All
                </button>
              </div>
            )}
          </div>

          {/* Results Summary */}
          <div className="d-flex justify-content-between align-items-center mb-3 px-1">
            <span className="text-muted small">
              Showing <strong className="text-dark">{data.length}</strong> items
            </span>
          </div>

          {/* Products Grid */}
          {ProductStateData.length === 0 ? (
            <div>
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3 px-1">
                <small className="text-muted">Waking up server & loading catalog (first cold load may take 30–45s)...</small>
                <button type="button" onClick={() => dispatch(getProduct())} className="btn btn-outline-primary btn-sm rounded-pill px-3 fw-semibold">
                  <i className="bi bi-arrow-clockwise me-1"></i>Retry
                </button>
              </div>
              <div className="row g-2 g-md-4 placeholder-glow">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div className="col-xl-4 col-lg-4 col-md-6 col-6" key={n}>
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
          ) : data.length === 0 ? (
            <div className="card shadow-sm border-0 rounded-4 text-center py-5 my-4">
              <div className="py-4">
                <i
                  className="bi bi-search text-muted opacity-50"
                  style={{ fontSize: "3.5rem" }}
                ></i>
                <h5 className="mt-3 text-dark fw-bold">No Products Found</h5>
                <p className="text-muted small mb-4" style={{ maxWidth: "420px", margin: "0 auto" }}>
                  We couldn't find any products matching your selected filters. Try broadening your criteria or reset your filters.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="btn btn-primary rounded-pill px-4 py-2 fw-semibold shadow-sm"
                >
                  <i className="bi bi-arrow-repeat me-2"></i>Reset All Filters
                </button>
              </div>
            </div>
          ) : (
            <div className="row g-2 g-md-4">
              {data.map((item) => (
                <div className="col-xl-4 col-lg-4 col-md-6 col-6" key={item.id}>
                  <SingleProduct item={item} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
