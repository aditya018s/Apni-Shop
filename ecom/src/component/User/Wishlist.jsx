import React, { useEffect, useState } from 'react'

import { getWishlist, deleteWishlist } from "../../Redux/ActionCreators/WishlistActionCreator"
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

export default function Wishlist() {
  let [data, setData] = useState([])

  let WishlistStateData = useSelector(state => state.WishlistStateData)
  let dispatch = useDispatch()

  function deleteRecord(id) {
    if (window.confirm("Are you sure you want to remove this item from your wishlist?")) {
      dispatch(deleteWishlist({ id: id }));
      setData(data.filter((x) => x.id !== id));
    }
  }

  useEffect(() => {
    dispatch(getWishlist())
  }, [dispatch])

  useEffect(() => {
    if (Array.isArray(WishlistStateData)) {
      let currentUserId = localStorage.getItem("userid")
      setData(WishlistStateData.filter(x => String(x.user) === String(currentUserId)))
    }
  }, [WishlistStateData])
  return (
    <>
      {
        data.length ?
          <>
            <div className="d-none d-md-block table-responsive">
              <table className='table table-bordered align-middle'>
                <thead>
                  <tr>
                    <th></th>
                    <th>Name</th>
                    <th>Brand</th>
                    <th>Color</th>
                    <th>Size</th>
                    <th>Price</th>
                    <th></th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {
                    data.map(item => {
                      return <tr key={item.id}>
                        <td>
                          <Link to={`/product/${item.product}`}>
                            <img src={`${import.meta.env.VITE_APP_IMAGE_SERVER}${item.pic}`} className='mx-auto d-block rounded-2' style={{ height: 50, width: 80, objectFit: "contain" }} alt={item.name} />
                            <small className='d-block text-center text-muted'>({`${item.stockQuantity} Left in Stock`})</small>
                          </Link>
                        </td>
                        <td className="fw-semibold">{item.name}</td>
                        <td>{item.brand}</td>
                        <td>{Array.isArray(item.color) ? item.color.join(", ") : item.color}</td>
                        <td>{Array.isArray(item.size) ? item.size.join(", ") : item.size}</td>
                        <td className="fw-bold text-primary">&#8377; {item.price}</td>
                        <td><Link to={`/product/${item.product}`} className='btn btn-primary btn-sm'><i className='bi bi-cart-check'></i></Link></td>
                        <td><button className='btn btn-danger btn-sm' onClick={()=>deleteRecord(item.id)}><i className='bi bi-trash'></i></button></td>
                      </tr>
                    })
                  }
                </tbody>
              </table>
            </div>

            <div className="d-md-none d-flex flex-column gap-3">
              {data.map(item => (
                <div key={item.id} className="card border rounded-4 shadow-sm">
                  <div className="card-body p-3">
                    <div className="d-flex gap-3 align-items-start">
                      <Link to={`/product/${item.product}`} className="flex-shrink-0">
                        <img
                          src={`${import.meta.env.VITE_APP_IMAGE_SERVER}${item.pic}`}
                          className="rounded-3 border bg-light"
                          style={{ width: 64, height: 64, objectFit: "contain" }}
                          alt={item.name}
                        />
                      </Link>
                      <div className="flex-grow-1 min-width-0">
                        <div className="fw-bold text-dark text-truncate">{item.name}</div>
                        <small className="text-muted d-block mb-1">({item.stockQuantity} Left in Stock)</small>
                        <div className="d-flex flex-wrap gap-1">
                          {item.brand && <span className="badge bg-light text-secondary border">{item.brand}</span>}
                          <span className="badge bg-light text-dark border">{Array.isArray(item.color) ? item.color.join(", ") : item.color}</span>
                          <span className="badge bg-light text-dark border">{Array.isArray(item.size) ? item.size.join(", ") : item.size}</span>
                        </div>
                      </div>
                    </div>
                    <div className="d-flex justify-content-between align-items-center mt-3 pt-2 border-top">
                      <span className="fw-bold text-primary">&#8377; {item.price}</span>
                      <div className="d-flex gap-2">
                        <Link to={`/product/${item.product}`} className="btn btn-primary btn-sm rounded-pill px-3">
                          <i className="bi bi-cart-check me-1"></i>View
                        </Link>
                        <button className="btn btn-outline-danger btn-sm rounded-pill px-3" onClick={() => deleteRecord(item.id)}>
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
          :
          <div className='card p-4 p-md-5 text-center rounded-4'>
            <h3>Oops!</h3>
            <h4 className="mb-3">No Item in Wishlist</h4>
            <Link to="/shop" className="btn btn-primary w-auto px-4 m-auto rounded-pill">Shop Now</Link>
          </div>
      }
    </>
  )
}
