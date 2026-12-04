/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Form, Link, useNavigate } from "react-router-dom";

import AdminSidebar from "../../../component/Admin/AdminSidebar";

import FormValidator from "../../../Validators/FormValidator";
import ImageValidator from "../../../Validators/ImageValidator";

import {
  getProduct,
} from "../../../Redux/ActionCreators/ProductActionCreator";
import { invalidateCollectionCache } from "../../../Redux/catalogCache";
import { getMaincategory } from "../../../Redux/ActionCreators/MaincategoryActionCreator";
import { getSubcategory } from "../../../Redux/ActionCreators/SubcategoryActionCreator";
import { getBrand } from "../../../Redux/ActionCreators/BrandActionCreator";

let colors = [
  "White",
  "Black",
  "Blue",
  "Red",
  "Green",
  "Yellow",
  "Pink",
  "Navy",
  "Orange",
  "Lavendar",
  "N/A",
];
let sizes = [
  "XXXL",
  "XXL",
  "XL",
  "L",
  "M",
  "SM",
  "XS",
  "NB",
  "26",
  "28",
  "30",
  "32",
  "34",
  "36",
  "38",
  "40",
  "42",
  "N/A",
];
var rte;

export default function AdminProductCreatePage() {
  var refdiv = useRef(null);
  let [data, setData] = useState({
    name: "",
    maincategory: "",
    subcategory: "",
    brand: "",
    color: [],
    size: [],
    basePrice: 0,
    discount: 0,
    finalPrice: 0,
    stock: true,
    stockQuantity: 0,
    pic: [],
    status: true,
  });

  let [errorMessage, setErrorMessage] = useState({
    name: " Name is Mandatory ",
    color: " Please Select atleast one Color",
    size: " Please Select atleast one Size ",
    basePrice: " Base Price is Mandatory ",
    discount: " Discount is Mandatory ",
    stockQuantity: " Stock Quantity is Mandatory ",
    pic: " Pic is Mandatory",
  });

  let [show, setShow] = useState(false);
  let [saving, setSaving] = useState(false);
  let [submitError, setSubmitError] = useState("");

  let MaincategoryStateData = useSelector(
    (state) => state.MaincategoryStateData,
  );
  let SubcategoryStateData = useSelector((state) => state.SubcategoryStateData);
  let BrandStateData = useSelector((state) => state.BrandStateData);
  let dispatch = useDispatch();

  let navigate = useNavigate();

  function getInputData(e) {
    let name = e.target.name;
    let value = name === "pic" ? Array.from(e.target.files) : e.target.value;

    setData({
      ...data,
      [name]:
        name === "status" || name === "stock"
          ? value === "1"
            ? true
            : false
          : value,
    });

    setErrorMessage({
      ...errorMessage,
      [name]: name === "pic" ? ImageValidator(e) : FormValidator(e),
    });
  }

  function getCheckboxData(key, value) {
    let arr = key === "color" ? data.color : data.size;

    if (arr.includes(value)) {
      arr = arr.filter((x) => x !== value);
    } else {
      arr.push(value);
    }

    setErrorMessage({
      ...errorMessage,
      [key]: arr.length ? "" : `Please Select atleast one ${key}`,
    });
    setData({ ...data, [key]: arr });
  }

  async function postData(e) {
    e.preventDefault();
    if (saving) return;

    let error = Object.values(errorMessage).find((x) => x !== "");
    if (error) {
      setShow(true);
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      localStorage.clear();
      navigate("/login");
      return;
    }

    setSaving(true);
    setSubmitError("");
    try {
      const activeMain = MaincategoryStateData.filter((x) => x && x.status);
      const activeSub = SubcategoryStateData.filter((x) => x && x.status);
      const activeBrands = BrandStateData.filter((x) => x && x.status);

      const maincategoryId = data.maincategory || activeMain[0]?.id || "";
      const subcategoryId = data.subcategory || activeSub[0]?.id || "";
      const brandId = data.brand || activeBrands[0]?.id || "";

      let fp = parseInt(
        data.basePrice - (data.basePrice * data.discount) / 100,
      ) || 0;

      let formData = new FormData();
      formData.append("name", data.name);
      if (maincategoryId !== "") formData.append("maincategoryId", maincategoryId);
      if (subcategoryId !== "") formData.append("subcategoryId", subcategoryId);
      if (brandId !== "") formData.append("brandId", brandId);
      data.color.forEach((c) => formData.append("color", c));
      data.size.forEach((s) => formData.append("size", s));
      formData.append("basePrice", data.basePrice);
      formData.append("discount", data.discount);
      formData.append("finalPrice", fp);
      formData.append("stock", data.stock);
      formData.append("stockQuantity", data.stockQuantity);
      formData.append("description", rte && typeof rte.getHTMLCode === "function" ? rte.getHTMLCode() : "");
      data.pic.forEach((p) => formData.append("pic", p));
      formData.append("status", data.status);

      const response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/product`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
        },
        body: formData,
      });

      if (response.status === 401 || response.status === 403) {
        localStorage.clear();
        navigate("/login");
        return;
      }

      const resBody = await response.json().catch(() => null);
      if (!response.ok || !resBody || !resBody.id) {
        setSubmitError(resBody?.message || resBody?.msg || "Failed to create product. Please check fields & image sizes (<10MB).");
        return;
      }

      invalidateCollectionCache("product");
      dispatch(getProduct());
      navigate("/admin/product");
    } catch (err) {
      console.error("Create product error:", err);
      setSubmitError("Network error while saving product. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  useEffect(() => {
    if (window.RichTextEditor && refdiv.current) {
      rte = new window.RichTextEditor(refdiv.current);
      rte.setHTMLCode("");
    }
  }, []);

  useEffect(() => {
    (() => {
      dispatch(getMaincategory());
    })();
  }, [MaincategoryStateData.length]);

  useEffect(() => {
    (() => {
      dispatch(getSubcategory());
    })();
  }, [SubcategoryStateData.length]);

  useEffect(() => {
    (() => {
      dispatch(getBrand());
    })();
  }, [BrandStateData.length]);

  return (
    <div className="container-fluid my-3">
      <div className="row">
        <div className="col-lg-3">
          <AdminSidebar />
        </div>
        <div className="col-lg-9">
          <h5 className="bg-primary text-center p-2 text-light">
            Create Product
            <Link to="/admin/product">
              <i className="bi bi-arrow-left text-light fs-5 float-end"></i>
            </Link>
          </h5>

          <form onSubmit={postData}>
            <div className="row">
              <div className="col-12 mb-3">
                <label>Name*</label>
                <input
                  type="text"
                  name="name"
                  onChange={getInputData}
                  placeholder="Product Name"
                  className={`form-control ${show && errorMessage.name ? "border-danger" : "border-primary"}`}
                />
                {show && errorMessage.name && (
                  <p className="text-danger">{errorMessage.name}</p>
                )}
              </div>

              <div className="col-md-3 mb-3">
                <label>Maincategory*</label>
                <select
                  name="maincategory"
                  onChange={getInputData}
                  className="form-select border-primary "
                >
                  {MaincategoryStateData.filter((x) => x.status).map((item) => {
                    return (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="col-md-3 mb-3">
                <label>Subcategory*</label>
                <select
                  name="subcategory"
                  onChange={getInputData}
                  className="form-select border-primary "
                >
                  {SubcategoryStateData.filter((x) => x.status).length === 0 ? (
                    <option value="">No subcategories found</option>
                  ) : SubcategoryStateData.filter((x) => x.status).map((item) => {
                    return (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="col-md-3 mb-3">
                <label>Brand*</label>
                <select
                  name="brand"
                  onChange={getInputData}
                  className="form-select border-primary "
                >
                  {BrandStateData.filter((x) => x.status).map((item) => {
                    return (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="col-md-3 mb-3">
                <label>Stock*</label>
                <select
                  name="stock"
                  onChange={getInputData}
                  className="form-select border-primary "
                >
                  <option value="1">In Stock</option>
                  <option value="0">Out of Stock</option>
                </select>
              </div>

              <div className="col-12 mb-3">
                <div className="row border border-primary p-2 m-1 rounded">
                  <label>Color*</label>
                  {colors.map((item, index) => {
                    return (
                      <div
                        key={index}
                        className="col-xl-2 col-lg-3 col-md-4 col-sm-6"
                      >
                        <input
                          type="checkbox"
                          onChange={() => getCheckboxData("color", item)}
                          checked={data.color.includes(item)}
                          name={item}
                        />
                        <label className="ms-2">{item}</label>
                      </div>
                    );
                  })}
                </div>
                {show && errorMessage.color && (
                  <p className="text-danger text-capitalize">
                    {errorMessage.color}
                  </p>
                )}
              </div>

              <div className="col-12 mb-3">
                <div className="row border border-primary p-2 m-1 rounded">
                  <label>Size*</label>
                  {sizes.map((item, index) => {
                    return (
                      <div
                        key={index}
                        className="col-xl-2 col-lg-3 col-md-4 col-sm-6"
                      >
                        <input
                          type="checkbox"
                          onChange={() => getCheckboxData("size", item)}
                          checked={data.size.includes(item)}
                          name={item}
                        />
                        <label className="ms-2">{item}</label>
                      </div>
                    );
                  })}
                </div>
                {show && errorMessage.size && (
                  <p className="text-danger text-capitalize">
                    {errorMessage.size}
                  </p>
                )}
              </div>

              <div className="col-lg-6 mb-3">
                <label>BasePrice*</label>
                <input
                  type="number"
                  name="basePrice"
                  onChange={getInputData}
                  placeholder="Product Base Price"
                  className={`form-control ${show && errorMessage.basePrice ? "border-danger" : "border-primary"}`}
                />
                {show && errorMessage.basePrice && (
                  <p className="text-danger">{errorMessage.basePrice}</p>
                )}
              </div>

              <div className="col-lg-6 mb-3">
                <label>Discount*</label>
                <input
                  type="number"
                  name="discount"
                  onChange={getInputData}
                  placeholder="Product Base Price"
                  className={`form-control ${show && errorMessage.discount ? "border-danger" : "border-primary"}`}
                />
                {show && errorMessage.discount && (
                  <p className="text-danger">{errorMessage.discount}</p>
                )}
              </div>

              <div className="col-lg-6 mb-3">
                <label>Final Price (Auto Calculated)</label>
                <input
                  type="number"
                  readOnly
                  value={
                    parseInt(
                      data.basePrice - (data.basePrice * data.discount) / 100,
                    ) || 0
                  }
                  className="form-control border-primary"
                />
              </div>
              <div className="col-12 mb-3">
                <label>Description</label>
                <div
                  ref={refdiv}
                  onChange={getInputData}
                  className="border border-primary"
                ></div>
              </div>

              <div className="col-lg-4 col-md-6 mb-3">
                <label>Stock Quantity*</label>
                <input
                  type="number"
                  name="stockQuantity"
                  onChange={getInputData}
                  placeholder="Stock Quantity"
                  className={`form-control ${show && errorMessage.stockQuantity ? "border-danger" : "border-primary"}`}
                />
                {show && errorMessage.stockQuantity && (
                  <p className="text-danger">{errorMessage.stockQuantity}</p>
                )}
              </div>

              <div className="col-lg-4 col-md-6 mb-3">
                <label>Pic*</label>
                <input
                  type="file"
                  name="pic"
                  multiple
                  onChange={getInputData}
                  className={`form-control ${show && errorMessage.pic ? "border-danger" : "border-primary"}`}
                />
                {show &&
                  errorMessage.pic &&
                  errorMessage.pic?.split(".").map((err, index) => {
                    return (
                      <p className="text-danger" key={index}>
                        {err}
                      </p>
                    );
                  })}
              </div>

              <div className="col-lg-4 col-md-6 mb-3">
                <label>Status*</label>
                <select
                  name="status"
                  onChange={getInputData}
                  className="form-select border-primary"
                >
                  <option value="1">Active</option>
                  <option value="0">Inactive</option>
                </select>
              </div>

              {submitError && (
                <div className="col-12 mb-3">
                  <div className="alert alert-danger py-2 mb-0">{submitError}</div>
                </div>
              )}

              <div className="col-12 mb-3">
                <button type="submit" className="btn btn-primary w-100" disabled={saving}>
                  {saving ? "Creating Product..." : "Create"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
