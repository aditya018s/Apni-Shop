/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ToastContainer, toast } from "react-toastify";

import AdminSidebar from "../../../component/Admin/AdminSidebar";

import { getSetting, createSetting, updateSetting, } from "../../../Redux/ActionCreators/SettingActionCreator";

var rtePrivacyPolicy;
var rteTermsConditions;
var rteRefundPolicy;

export default function AdminSettingPage() {
  var refdivPrivacyPolicy = useRef(null);
  var refdivTermsConditions = useRef(null);
  var refdivRefundPolicy = useRef(null);

  let [data, setData] = useState({
    siteName: "",
    map1: "",
    map2: "",
    address: "",
    email: "",
    phone: "",
    whatsapp: "",
    twitter: "",
    facebook: "",
    linkedin: "",
    instagram: "",
    youtube: "",
    privacyPolicy: "",
    termsCondition: "",
    refundPolicy: "",
  });

  let SettingStateData = useSelector((state) => state.SettingStateData);

  let dispatch = useDispatch();

  function getInputData(e) {
    let { name, value } = e.target;
    setData({ ...data, [name]: value });
  }

  function postData(e) {
    e.preventDefault();
    let item = {
      ...data,
      privacyPolicy: rtePrivacyPolicy.getHTMLCode(),
      termsCondition: rteTermsConditions.getHTMLCode(),
      refundPolicy: rteRefundPolicy.getHTMLCode(),
    }

    if (SettingStateData.length) {
      dispatch(updateSetting(item));

    }
    else {
      dispatch(createSetting(item))
    }
    toast("Record has Been Updated !!!!")
  }

  useEffect(() => {
    dispatch(getSetting());

    rtePrivacyPolicy = new window.RichTextEditor(refdivPrivacyPolicy.current);
    rteRefundPolicy = new window.RichTextEditor(refdivRefundPolicy.current);
    rteTermsConditions = new window.RichTextEditor(refdivTermsConditions.current);

    if (SettingStateData.length) {
      let item=SettingStateData[0]
      setData({ ...data,...item}); //to avoid the override
      
      rteTermsConditions.setHTMLCode(item.termsCondition?item.termsCondition:"");
      rtePrivacyPolicy.setHTMLCode(item.privacyPolicy?item.privacyPolicy:"");
      rteRefundPolicy.setHTMLCode(item.refundPolicy?item.refundPolicy:"");

    }
  }, [SettingStateData.length]);

  return (
    <>
      <ToastContainer/>
      <div className="container-fluid my-3">
        <div className="row">
          <div className="col-lg-3">
            <AdminSidebar />
          </div>

          <div className="col-lg-9">
            <h5 className="bg-primary text-center p-2 text-light">
              Configuration Settings
            </h5>
            <form onSubmit={postData}>
              <div className="row">
                <div className="col-12 mb-3">
                  <label>Google Map1</label>
                  <input
                    type="url"
                    name="map1"
                    onChange={getInputData}
                    value={data.map1}
                    placeholder="Google Map1"
                    className="form-control border-primary"
                  />
                </div>
                <div className="col-12 mb-3">
                  <label>Google Map2</label>
                  <input
                    type="url"
                    name="map2"
                    onChange={getInputData}
                    value={data.map2}
                    placeholder="Google Map2"
                    className="form-control border-primary"
                  />
                </div>
                <div className="col-12 mb-3">
                  <label>Address</label>
                  <input
                    type="text"
                    name="address"
                    onChange={getInputData}
                    value={data.address}
                    placeholder="Address"
                    className="form-control border-primary"
                  />
                </div>
                <div className="col-md-3 mb-3">
                  <label>Site Name</label>
                  <input
                    type="text"
                    name="siteName"
                    onChange={getInputData}
                    value={data.siteName}
                    placeholder="Site Name "
                    className="form-control border-primary"
                  />
                </div>
                <div className="col-md-3 mb-3">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    onChange={getInputData}
                    value={data.email}
                    placeholder="Email Address "
                    className="form-control border-primary"
                  />
                </div>
                <div className="col-md-3 mb-3">
                  <label>Phone Number</label>
                  <input
                    type="text"
                    name="phone"
                    onChange={getInputData}
                    value={data.phone}
                    placeholder="Phone Number  "
                    className="form-control border-primary"
                  />
                </div>
                <div className="col-md-3 mb-3">
                  <label>Whatsapp</label>
                  <input
                    type="text"
                    name="whatsapp"
                    onChange={getInputData}
                    value={data.whatsapp}
                    placeholder="Whatsapp"
                    className="form-control border-primary"
                  />
                </div>

                <div className="col-12mb-3">
                  <label>Privacy Policy</label>
                  <div ref={refdivPrivacyPolicy} className="border border-primary"></div>
                </div>

                <div className="col-12mb-3">
                  <label>Term and Condition</label>
                  <div ref={refdivTermsConditions} className="border border-primary"></div>
                </div>

                <div className="col-12mb-3">
                  <label>Refund Policy</label>
                  <div ref={refdivRefundPolicy} className="border border-primary"></div>
                </div>

                <div className="col-md-6 mb-3">
                  <label>Facebook Profile Page URL</label>
                  <input
                    type="url"
                    name="facebook"
                    onChange={getInputData}
                    value={data.facebook}
                    placeholder="Facebook url"
                    className="form-control border-primary"
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label>Twitter Profile Page URL</label>
                  <input
                    type="url"
                    name="twitter"
                    onChange={getInputData}
                    value={data.twitter}
                    placeholder="Twitter url"
                    className="form-control border-primary"
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label>Linkedin Profile Page URL</label>
                  <input
                    type="url"
                    name="linkedin"
                    onChange={getInputData}
                    value={data.linkedin}
                    placeholder="Linkedin url"
                    className="form-control border-primary"
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label>Instagram Profile Page URL</label>
                  <input
                    type="url"
                    name="instagram"
                    onChange={getInputData}
                    value={data.instagram}
                    placeholder="Instagram url"
                    className="form-control border-primary"
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label>Youtube Profile Page URL</label>
                  <input
                    type="url"
                    name="youtube"
                    onChange={getInputData}
                    value={data.youtube}
                    placeholder="Youtube url"
                    className="form-control border-primary"
                  />
                </div>
                <div className="col-12">
                  <button type="submit" className="btn btn-primary w-100" >Submit</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
