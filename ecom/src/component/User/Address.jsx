/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FormValidator from '../../Validators/FormValidator'
import { ToastContainer, toast } from "react-toastify";

const addressDataOptions = {
  name: "",
  email: "",
  phone: "",
  address: "",
  pin: "",
  city: "",
  state: "",
}

const errorMessageOptions = {
  name: "Name field Is Mandatory",
  email: "Email field Is Mandatory",
  phone: "Phone Number field Is Mandatory",
  address: "Address field Is Mandatory",
  pin: "Pin field Is Mandatory",
  city: "City Name field Is Mandatory",
  state: "State field Is Mandatory"
}

const emptyErrorOptions = {
  name: "",
  email: "",
  phone: "",
  address: "",
  pin: "",
  city: "",
  state: "",
}

function sanitizeAddress(addr) {
  return {
    name: addr.name || "",
    email: addr.email || "",
    phone: addr.phone || "",
    address: addr.address || "",
    pin: addr.pin || "",
    city: addr.city || "",
    state: addr.state || "",
  }
}

export default function Address() {
  const navigate = useNavigate()
  let [addressData, setAddressData] = useState(addressDataOptions)
  let [errorMessage, setErrorMessage] = useState(errorMessageOptions)
  let [show, setShow] = useState(false)
  let [data, setData] = useState({ address: [] })
  let [loading, setLoading] = useState(true)
  let [saving, setSaving] = useState(false)
  let [option, setOption] = useState("Create")
  let [editIndex, setEditIndex] = useState(-1)
  let [showModal, setShowModal] = useState(false)

  function handleAuthExpired() {
    localStorage.clear()
    toast.error("Your session expired. Please sign in again.")
    navigate("/login")
  }

  function getInputData(e) {
    let { name, value } = e.target
    setErrorMessage({ ...errorMessage, [name]: FormValidator(e) })
    setAddressData({ ...addressData, [name]: value })
  }

  async function saveAddressesToServer(nextAddresses, successMsg) {
    const userId = localStorage.getItem('userid')
    const token = localStorage.getItem("token")
    if (!userId || !token) {
      handleAuthExpired()
      return false
    }

    setSaving(true)
    try {
      const response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/user/${userId}`, {
        method: "PUT",
        headers: {
          "content-type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ address: nextAddresses.map(sanitizeAddress) })
      })

      if (response.status === 401 || response.status === 403) {
        handleAuthExpired()
        return false
      }

      const resJson = await response.json().catch(() => null)
      if (!response.ok || !resJson || resJson.result !== 1) {
        toast.error(resJson?.msg || "Failed to save address. Please try again.")
        return false
      }

      if (resJson.data) {
        setData(resJson.data)
      } else {
        setData(prev => ({ ...prev, address: nextAddresses.map(sanitizeAddress) }))
      }
      toast.success(successMsg)
      return true
    } catch (err) {
      toast.error("Network error while saving address. Please try again.")
      return false
    } finally {
      setSaving(false)
    }
  }

  async function postData(e) {
    e.preventDefault()
    let error = Object.values(errorMessage).find(x => x !== "")
    if (error) {
      setShow(true)
      return
    }

    const currentAddresses = Array.isArray(data?.address) ? [...data.address] : []
    const cleanEntry = sanitizeAddress(addressData)
    const nextAddresses =
      option === "Create"
        ? [...currentAddresses, cleanEntry]
        : currentAddresses.map((item, idx) => (idx === editIndex ? cleanEntry : item))

    const ok = await saveAddressesToServer(
      nextAddresses,
      option === "Create" ? "Address saved successfully!" : "Address updated successfully!"
    )
    if (ok) {
      setShowModal(false)
      setAddressData(addressDataOptions)
      setErrorMessage(errorMessageOptions)
      setEditIndex(-1)
    }
  }

  function createAddress() {
    setShowModal(true)
    setAddressData(addressDataOptions)
    setErrorMessage(errorMessageOptions)
    setShow(false)
    setOption("Create")
    setEditIndex(-1)
  }

  function updateAddress(index) {
    setShowModal(true)
    setAddressData(sanitizeAddress(data.address[index] || {}))
    setErrorMessage(emptyErrorOptions)
    setShow(false)
    setOption("Update")
    setEditIndex(index)
  }

  async function deleteRecord(idx) {
    if (window.confirm("Are You Sure To Delete That Record :)")) {
      const currentAddresses = Array.isArray(data?.address) ? data.address : []
      const nextAddresses = currentAddresses.filter((_, index) => idx !== index)
      await saveAddressesToServer(nextAddresses, "Address deleted successfully!")
    }
  }

  useEffect(() => {
    (async () => {
      const userId = localStorage.getItem('userid')
      const token = localStorage.getItem("token")
      if (!userId || !token) {
        setLoading(false)
        return
      }
      try {
        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/user/${userId}`, {
          headers: {
            "content-type": "application/json",
            "Authorization": `Bearer ${token}`
          }
        })
        if (response.status === 401 || response.status === 403) {
          handleAuthExpired()
          return
        }
        if (response.ok) {
          const userData = await response.json()
          setData(userData && typeof userData === "object" ? userData : { address: [] })
        }
      } catch (err) {
        console.error("Failed to fetch addresses:", err)
      } finally {
        setLoading(false)
      }
    })()
  }, [])
  return (
    <>

      <div className='d-flex justify-content-end mb-3'>
        <button className='btn btn-primary rounded-pill px-4' onClick={createAddress}>Add New Address</button>
      </div>
      <div>
        {loading ? (
          <div className="text-center py-4 text-muted">
            <div className="spinner-border spinner-border-sm text-primary me-2" role="status"></div>
            Loading your saved addresses...
          </div>
        ) : !Array.isArray(data?.address) || data.address.length === 0 ? (
          <div className="card p-4 text-center rounded-4 border bg-light">
            <i className="bi bi-geo-alt fs-2 text-primary mb-2"></i>
            <h6 className="fw-bold mb-1">No Saved Addresses Yet</h6>
            <p className="text-muted small mb-0">Click "Add New Address" above to save a delivery address.</p>
          </div>
        ) : (
          data.address.map((item, index) => {
            return <div className='card p-3 my-3 rounded-4 border shadow-sm' key={index}>
              <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
                <p className='text-dark fw-bold mb-0'>{item.name}</p>
                <div className="btn-group btn-group-sm">
                  <button className='btn btn-primary' disabled={saving} onClick={() => updateAddress(index)}>Edit</button>
                  <button className='btn btn-danger' disabled={saving} onClick={() => deleteRecord(index)}>Delete</button>
                </div>
              </div>
              <p className='text-dark mb-1 text-break small'>{item.phone}, {item.email}</p>
              <p className='text-dark mb-1 text-break small'>{item.address}</p>
              <p className='text-muted mb-0 small'>{item.pin}, {item.city}, {item.state}</p>
            </div>
          })
        )}

      </div>


      <div className={`modal fade ${showModal ? "show d-block" : 'd-none'}`} style={showModal ? { backgroundColor: "rgba(0,0,0,0.45)" } : undefined} id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <form onSubmit={postData}>
            <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="exampleModalLabel">{option} Address</h5>
              <button type="button" className="btn-close" onClick={()=>setShowModal(false)}></button>
            </div>
            <div className="modal-body">
              <div className="row">
                <div className="col-lg-4 col-12 mb-3">
                  <label>Name*</label>
                  <input type="text" name='name' onChange={getInputData} value={addressData.name} className={`form-control ${show && errorMessage.name?'border-danger':"border-primary"}`} placeholder='Full Name' />
                  {show && errorMessage.name?<p className='text-danger'>{errorMessage.name}</p>:null}
                </div>

                <div className="col-lg-4 col-12 mb-3">
                  <label>Email*</label>
                  <input type="text" name='email' onChange={getInputData} value={addressData.email} className={`form-control ${show && errorMessage.email?'border-danger':"border-primary"}`} placeholder='Email Address' />
                  {show && errorMessage.email?<p className='text-danger'>{errorMessage.email}</p>:null}
                </div>

                <div className="col-lg-4 col-12 mb-3">
                  <label>Phone*</label>
                  <input type="text" name='phone' onChange={getInputData} value={addressData.phone} className={`form-control ${show && errorMessage.phone?'border-danger':"border-primary"}`} placeholder='Phone Number' />
                  {show && errorMessage.phone?<p className='text-danger'>{errorMessage.phone}</p>:null}
                </div>

                 <div className="col-12 mb-3">
                  <label>Address*</label>
                  <textarea type="text" name='address' onChange={getInputData} value={addressData.address} className={`form-control ${show && errorMessage.address?'border-danger':"border-primary"}`} placeholder='Address' rows={2} ></textarea>
                  {show && errorMessage.address?<p className='text-danger'>{errorMessage.address}</p>:null}
                </div>


                <div className="col-lg-4 col-12 mb-3">
                  <label>Pin Code*</label>
                  <input type="text" name='pin' onChange={getInputData} value={addressData.pin} className={`form-control ${show && errorMessage.pin?'border-danger':"border-primary"}`} placeholder='PinCode' />
                  {show && errorMessage.pin?<p className='text-danger'>{errorMessage.pin}</p>:null}
                </div>

                <div className="col-lg-4 col-12 mb-3">
                  <label>City Name*</label>
                  <input type="text" name='city' onChange={getInputData} value={addressData.city} className={`form-control ${show && errorMessage.city?'border-danger':"border-primary"}`} placeholder='City Name' />
                  {show && errorMessage.city?<p className='text-danger'>{errorMessage.city}</p>:null}
                </div>

                <div className="col-lg-4 col-12 mb-3">
                  <label>State*</label>
                  <input type="text" name='state' onChange={getInputData} value={addressData.state} className={`form-control ${show && errorMessage.state?'border-danger':"border-primary"}`} placeholder='State Name' />
                  {show && errorMessage.state?<p className='text-danger'>{errorMessage.state}</p>:null}
                </div>

              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-outline-secondary" disabled={saving} onClick={() => setShowModal(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? "Saving..." : option}</button>
            </div>
          </div>
          </form>
        </div>
      </div>
      <ToastContainer/>
    </>
  )
}
