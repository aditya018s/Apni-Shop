import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function AdminSidebar() {
  const location = useLocation()
  const isActive = (path) =>
    location.pathname === path
      ? "list-group-item list-group-item-action active mb-1"
      : "list-group-item list-group-item-action mb-1 text-dark"

  return (
    <div className="list-group shadow-sm">
      <Link to="/admin" className={isActive("/admin")}>
        <i className='bi bi-speedometer2 fs-5 me-2'></i>Dashboard
      </Link>
      <Link to="/admin/checkout" className={isActive("/admin/checkout")}>
        <i className='bi bi-bag-check fs-5 me-2'></i>Orders
      </Link>
      <Link to="/admin/product" className={isActive("/admin/product")}>
        <i className='bi bi-box-seam fs-5 me-2'></i>Products
      </Link>
      <Link to="/admin/maincategory" className={isActive("/admin/maincategory")}>
        <i className='bi bi-tags fs-5 me-2'></i>MainCategory
      </Link>
      <Link to="/admin/subcategory" className={isActive("/admin/subcategory")}>
        <i className='bi bi-tag fs-5 me-2'></i>SubCategory
      </Link>
      <Link to="/admin/brand" className={isActive("/admin/brand")}>
        <i className='bi bi-bookmark-star fs-5 me-2'></i>Brand
      </Link>
      <Link to="/admin/features" className={isActive("/admin/features")}>
        <i className='bi bi-bookmark-check fs-5 me-2'></i>Features
      </Link>
      <Link to="/admin/faq" className={isActive("/admin/faq")}>
        <i className='bi bi-question-circle fs-5 me-2'></i>Faq
      </Link>
      <Link to="/admin/setting" className={isActive("/admin/setting")}>
        <i className='bi bi-gear fs-5 me-2'></i>Settings
      </Link>
      <Link to="/admin/newsletter" className={isActive("/admin/newsletter")}>
        <i className='bi bi-envelope fs-5 me-2'></i>Newsletter
      </Link>
      <Link to="/admin/coupon" className={isActive("/admin/coupon")}>
        <i className='bi bi-percent fs-5 me-2'></i>Coupons
      </Link>
      <Link to="/admin/contactus" className={isActive("/admin/contactus")}>
        <i className='bi bi-telephone fs-5 me-2'></i>Contact Queries
      </Link>
      {localStorage.getItem("role") === "superadmin" ? (
        <Link to="/admin/user" className={isActive("/admin/user")}>
          <i className='bi bi-people fs-5 me-2'></i>Users
        </Link>
      ) : null}
    </div>
  )
}
