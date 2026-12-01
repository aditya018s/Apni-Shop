/* eslint-disable react-hooks/exhaustive-deps */

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";

import AdminSidebar from "../../../component/Admin/AdminSidebar";

import FormValidator from "../../../Validators/FormValidator";
import ImageValidator from "../../../Validators/ImageValidator";

import {
  getMaincategory,
  updateMaincategory,
} from "../../../Redux/ActionCreators/MaincategoryActionCreator";
export default function AdminMaincategoryUpdatePage() {
  let { id } = useParams();
  let [data, setData] = useState({
    name: "",
    pic: "",
    status: true,
  });

  let [errorMessage, setErrorMessage] = useState({
    name: "",
    pic: "",
  });

  let [show, setShow] = useState(false);

  let MaincategoryStateData = useSelector(
    (state) => state.MaincategoryStateData,
  );

  let dispatch = useDispatch();

  let navigate = useNavigate();

  function getInputData(e) {
    let name = e.target.name;
    let value =
      name === "pic"
        ?  e.target.files[0]
        : e.target.value;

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
      let item = MaincategoryStateData.find(
        (x) =>
          x.id !== id && x.name?.toLowerCase() === data.name?.toLowerCase(),
      );
      if (item) {
        setErrorMessage({
          ...errorMessage,
          name: "Maincategory With This Name Is Already Exist",
        });
        setShow(true);
      } 
      else {
        let formData = new FormData();
        formData.append("id", data.id);
        formData.append("name", data.name);
        formData.append("status", data.status);
        if (data.pic instanceof File) {
          formData.append("pic", data.pic);
        }
        dispatch(updateMaincategory(formData));

        navigate("/admin/maincategory");
      }
    }
  }

  useEffect(() => {
    (() => {
      dispatch(getMaincategory());

      if (MaincategoryStateData.length) {
        let item = MaincategoryStateData.find((x) => x.id == id);
        console.log(item);
        if (item) setData({ ...data, ...item });
        // else navigate("/admin/maincategory");
      }
    })();
  }, [MaincategoryStateData.length]);

  return (
    <div className="container-fluid my-3">
      <div className="row">
        <div className="col-lg-3">
          <AdminSidebar />
        </div>
        <div className="col-lg-9">
          <h5 className="bg-primary text-center p-2 text-light">
            Update Maincategory
            <Link to="/admin/maincategory">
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
                  placeholder="Maincategory Name"
                  className={`form-control ${show && errorMessage.name ? "border-danger" : "border-primary"}`}
                />
                {show && errorMessage.name ? (
                  <p className="text-danger">{errorMessage.name}</p>
                ) : null}
              </div>

              <div className="col-6 mb-3">
                <label>Pic</label>
                <input
                  type="file"
                  name="pic"
                  onChange={getInputData}
                  className={`form-control ${show && errorMessage.pic ? "border-danger" : "border-primary"}`}
                />
                {show && errorMessage.pic ? (
                  <p className="text-danger">{errorMessage.pic}</p>
                ) : null}
              </div>

              <div className="col-lg-6 mb-3">
                <label>Status</label>
                <select
                  name="status"
                  onChange={getInputData}
                  value={data.status ? "1" : "0"}
                  className="form-select border-primary"
                >
                  <option value="1">Active</option>
                  <option value="0">Inactive</option>
                </select>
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
