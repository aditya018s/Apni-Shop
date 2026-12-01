/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import DataTable from "datatables.net-dt";
import "datatables.net-dt/css/dataTables.dataTables.min.css";

import AdminSidebar from "../../../component/Admin/AdminSidebar";

import {
  deleteFeatures,
  getFeatures,
} from "../../../Redux/ActionCreators/FeaturesActionCreator";

export default function AdminFeaturesPage() {
  let [data, setData] = useState([]);

  let FeaturesStateData = useSelector(
    (state) => state.FeaturesStateData,
  );
  
  let dispatch = useDispatch();

  function deleteRecord(id) {
    if (window.confirm("Are You Sure To Delete That Record :)")) {
      dispatch(deleteFeatures({ id: id }));
      setData(data.filter((x) => x.id !== id));
    }
  }

  useEffect(() => {
    let time = (() => {
      dispatch(getFeatures());

      if (FeaturesStateData.length) setData(FeaturesStateData);
      else setData([]);

      let time = setTimeout(() => {
        new DataTable("#myTable");
      }, 500);

      return time;
    })();

    return () => clearTimeout(time);
  }, [FeaturesStateData.length]);

  return (
    <div className="container-fluid my-3">
      <div className="row">
        <div className="col-lg-3">
          <AdminSidebar/>
        </div>

        <div className="col-lg-9">
          <h5 className="bg-primary text-center p-2 text-light">
            Features
            <Link to="/admin/features/create">
              <i className="bi bi-plus text-light fs-5 float-end"></i>
            </Link>
          </h5>

          <div className="table-responsive">
            <table className="table table-bordered" id="myTable">
              <thead>
                <tr>
                  <th>Id</th>
                  <th>Name</th>
                  <th>Icon</th>
                  <th>Short Description</th>
                  <th>Status</th>
                  <th></th>
                  <th></th>
                </tr>
              </thead>

              <tbody>
                {data.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.name}</td>
                    <td><span className="fs-1" dangerouslySetInnerHTML={{__html:item.icon}}/></td>
                    <td>{item.shortDescription}</td>
                    <td>{item.status ? "Active" : "Inactive"}</td>

                    <td>
                      <Link
                        to={`/admin/features/update/${item.id}`}
                        className="btn btn-primary"
                      >
                        <i className="bi bi-pencil"></i>
                      </Link>
                    </td>

                    <td>
                      <button
                        className="btn btn-danger"
                        onClick={() => deleteRecord(item.id)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
