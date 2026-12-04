/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Form, Link, useNavigate, useParams } from "react-router-dom";

import AdminSidebar from "../../../component/Admin/AdminSidebar";

import FormValidator from "../../../Validators/FormValidator";
import ImageValidator from "../../../Validators/ImageValidator";
var rte;

import {
  getProduct,
  updateProduct,
} from "../../../Redux/ActionCreators/ProductActionCreator";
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

export default function AdminProductUpdatePage() {
  let refdiv = useRef(null);
  let { id } = useParams();
  let [flag, setFlag] = useState(false);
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
    name: "",
    color: "",
    size: "",
    basePrice: "",
    discount: "",
    stockQuantity: "",
    pic: "",
  });

  let [show, setShow] = useState(false);

  let MaincategoryStateData = useSelector(
    (state) => state.MaincategoryStateData,
  );
  let SubcategoryStateData = useSelector((state) => state.SubcategoryStateData);
  let BrandStateData = useSelector((state) => state.BrandStateData);

  let ProductStateData = useSelector((state) => state.ProductStateData);

  let dispatch = useDispatch();

  let navigate = useNavigate();

  function getInputData(e) {
    let name = e.target.name;
    if (name === "pic") {
      var picError = ImageValidator(e);
    }
    if (name === "pic" && picError === "") {
      var value =data.pic.concat(Array.from(e.target.files))
    } else if (name !== "pic") {
      value = e.target.value;
      setData({
        ...data,
        [name]:
          name === "status" || name === "stock"
            ? value === "1"
              ? true
              : false
            : value,
      });
    }
    setErrorMessage({
      ...errorMessage,
      [name]: name === "pic" ? picError : FormValidator(e),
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

  function postData(e) {
    e.preventDefault();

    let error = Object.values(errorMessage).find((x) => x !== "");
    if (error) {
      setShow(true);
    } else {
     let bp = parseInt(data.basePrice)
    let d = parseInt(data.discount)
    let fp = parseInt(bp - (bp * d) / 100)

    let formData = new FormData()
    formData.append("id", data.id)
    formData.append("name", data.name)
    formData.append("subcategoryId", data.subcategory)
    formData.append("brandId", data.brand)
    formData.append("basePrice", bp)
    formData.append("discount", d)
    formData.append("finalPrice", fp)
    formData.append("stock", data.stock)
    formData.append("stockQuantity", parseInt(data.stockQuantity))
    formData.append("status", data.status)
    formData.append("description", rte && typeof rte.getHTMLCode === "function" ? rte.getHTMLCode() : (data.description || ""))
    data.color.forEach(c => formData.append("color", c))
    data.size.forEach(s => formData.append("size", s))
    data.pic.forEach(p => { if (p instanceof File) formData.append("pic", p) })

    dispatch(updateProduct(formData))
    navigate("/admin/product")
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

  useEffect(() => {
    (() => {
      dispatch(getProduct());
      if (ProductStateData.length) {
        let item = ProductStateData.find((x) => x.id == id);
        if (item) {
          setData({
            ...data,
            ...item,
            maincategory: item.subCategory?.mainCategory?.id || "",
            subcategory: item.subCategory?.id || "",
            brand: item.brand?.id || "",
          });
        } else navigate("/admin/product");
      }
    })();
  }, [ProductStateData.length]);

  return (
    <div className="container-fluid my-3">
      <div className="row">
        <div className="col-lg-3">
          <AdminSidebar />
        </div>
        <div className="col-lg-9">
          <h5 className="bg-primary text-center p-2 text-light">
            Update Product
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
                  value={data.name}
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
                  value={data.maincategory}
                  onChange={getInputData}
                  className="form-select border-primary "
                >
                  {MaincategoryStateData.filter((x) => x.status).map((item) => {
                    return <option key={item.id} value={item.id}>{item.name}</option>;
                    // return <option key={item.id} value={item.id}>{item.name}</option>
                  })}
                </select>
                {show && errorMessage.name && (
                  <p className="text-danger">{errorMessage.name}</p>
                )}
              </div>

              <div className="col-md-3 mb-3">
                <label>Subcategory*</label>
                <select
                  name="subcategory"
                  value={data.subcategory}
                  onChange={getInputData}
                  className="form-select border-primary "
                >
                  {SubcategoryStateData.filter((x) => x.status).map((item) => {
                    return <option key={item.id} value={item.id}>{item.name}</option>;
                    // return <option key={item.id} value={item.id}>{item.name}</option>
                  })}
                </select>
                {show && errorMessage.name && (
                  <p className="text-danger">{errorMessage.name}</p>
                )}
              </div>

              <div className="col-md-3 mb-3">
                <label>Brand*</label>
                <select
                  name="brand"
                  value={data.brand}
                  onChange={getInputData}
                  className="form-select border-primary "
                >
                  {BrandStateData.filter((x) => x.status).map((item) => {
                    return <option key={item.id} value={item.id}>{item.name}</option>;
                    // return <option key={item.id} value={item.id}>{item.name}</option>
                  })}
                </select>
                {show && errorMessage.name && (
                  <p className="text-danger">{errorMessage.name}</p>
                )}
              </div>

              <div className="col-md-3 mb-3">
                <label>Stock*</label>
                <select
                  name="stock"
                  value={data.stock}
                  onChange={getInputData}
                  className="form-select border-primary "
                >
                  <option value="1">In Stock</option>
                  <option value="0">Out of Stock</option>
                </select>
                {show && errorMessage.name && (
                  <p className="text-danger">{errorMessage.name}</p>
                )}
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
                  value={data.basePrice}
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
                  value={data.discount}
                  onChange={getInputData}
                  placeholder="Product Base Price"
                  className={`form-control ${show && errorMessage.discount ? "border-danger" : "border-primary"}`}
                />
                {show && errorMessage.discount && (
                  <p className="text-danger">{errorMessage.discount}</p>
                )}
              </div>

              <div className="col-12 mb-3">
                <label>Description</label>
                <div
                  ref={refdiv}
                  onChange={getInputData}
                  className="border border-primary"
                ></div>
              </div>

              <div className="col-lg-6 col-md-6 mb-3">
                <label>Stock Quantity*</label>
                <input
                  type="number"
                  name="stockQuantity"
                  onChange={getInputData}
                  value={data.stockQuantity}
                  placeholder="Product Base Price"
                  className={`form-control ${show && errorMessage.stockQuantity ? "border-danger" : "border-primary"}`}
                />
                {show && errorMessage.stockQuantity && (
                  <p className="text-danger">{errorMessage.stockQuantity}</p>
                )}
              </div>

              <div className="col-lg-6 col-md-6 mb-3">
                <label>Status*</label>
                <select
                  name="status"
                  value={data.status}
                  onChange={getInputData}
                  className="form-select border-primary"
                >
                  <option value="1">Active</option>
                  <option value="0">Inactive</option>
                </select>
              </div>

              <div className="col-lg-6 col-md-6 mb-3">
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

              <div className="col-lg-6 col-md-6 mb-3">
                <label>Old Pic(Click On Image To Remove.)</label>
                <div>
                  {data.pic?.map((item, index) => {
                    return (
                      <img
                        key={index}
                        onClick={() => {
                          data.pic.splice(index, 1);
                          setFlag(!flag);
                        }}
                        src={item instanceof File ? URL.createObjectURL(item) : `${import.meta.env.VITE_APP_IMAGE_SERVER}${item}`}
                        height={70}
                        width={70}
                      />
                    );
                  })}
                </div>
              </div>

              <div className="col-12 mb-3">
                <button type="submit" className="btn btn-primary w-100">
                  Update
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
