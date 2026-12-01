/* eslint-disable no-undef */
/* eslint-disable react-hooks/exhaustive-deps */

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Form, Link, useNavigate } from "react-router-dom";

import AdminSidebar from "../../../component/Admin/AdminSidebar";

import FormValidator from "../../../Validators/FormValidator";
import ImageValidator from "../../../Validators/ImageValidator";

import {
  getSubcategory,
  createSubcategory,
} from "../../../Redux/ActionCreators/SubcategoryActionCreator";

import { getMaincategory } from "../../../Redux/ActionCreators/MaincategoryActionCreator";

export default function AdminSubcategoryCreatePage() {
  let [data, setData] = useState({
    name: "",
    pic: "",
    status: true,
    maincategoryId:""
  });

  let MaincategoryStateData = useSelector(
    (state) => state.MaincategoryStateData,
  );

  let [errorMessage, setErrorMessage] = useState({
    name: " Name is Mandatory ",
    pic: " Pic is Mandatory",
  });

  let [show, setShow] = useState(false);

  let SubcategoryStateData = useSelector((state) => state.SubcategoryStateData);
  let dispatch = useDispatch();

  let navigate = useNavigate();

  function getInputData(e) {
    let name = e.target.name;
    let value = name === "pic" ? e.target.files[0] : e.target.value;

    setData({
      ...data,
      [name]: name === "status" ? (value === "1" ? true : false) : value,
    });

    setErrorMessage({
      ...errorMessage,
      [name]: name === "pic" ? ImageValidator(e) : FormValidator(e),
    });
  }

  function postData(e) {
    e.preventDefault();

    let error = Object.values(errorMessage).find((x) => x !== "");
    if (error) {
      setShow(true);
    } else {
      let item = SubcategoryStateData.find(
        (x) => x.name?.toLowerCase() === data.name?.toLowerCase(),
      );

      if (item) {
        setErrorMessage({
          ...errorMessage,
          name: "Subcategory With This Name Is Already Exist",
        });
        setShow(true);
      } else {
        // dispatch(createSubcategory({...data}))

        let formData = new FormData();
        formData.append("name", data.name);
        formData.append("pic", data.pic);
        formData.append("status", data.status);
        formData.append("maincategoryId", data.maincategoryId);
        dispatch(createSubcategory(formData));
        navigate("/admin/subcategory");
      }
    }
  }

  useEffect(() => {
    (() => {
      dispatch(getSubcategory());
    })();
  }, [SubcategoryStateData.length]);

  useEffect(() => {
    dispatch(getMaincategory());
  }, []);

  return (
    <div className="container-fluid my-3">
      <div className="row">
        <div className="col-lg-3">
          <AdminSidebar />
        </div>
        <div className="col-lg-9">
          <h5 className="bg-primary text-center p-2 text-light">
            Create Subcategory
            <Link to="/admin/subcategory">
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
                  placeholder="Subcategory Name"
                  className={`form-control ${show && errorMessage.name ? "border-danger" : "border-primary"}`}
                />
                {show && errorMessage.name && (
                  <p className="text-danger">{errorMessage.name}</p>
                )}
              </div>

              <div className="col-6 mb-3">
                <label>Pic*</label>
                <input
                  type="file"
                  name="pic"
                  onChange={getInputData}
                  className={`form-control ${show && errorMessage.pic ? "border-danger" : "border-primary"}`}
                />
                {show && errorMessage.pic && (
                  <p className="text-danger">{errorMessage.pic}</p>
                )}
              </div>

              <div className="col-lg-6 mb-3">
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
              
              <div className="col-12 mb-3">
                <select
                name="maincategoryId"
                onChange={getInputData}
                className="form-select border-primary"
              >
                {MaincategoryStateData.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>

              </div>
              
              <div className="col-12 mb-3">
                <button type="submit" className="btn btn-primary w-100">
                  Create
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
