import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { getProduct } from './Redux/ActionCreators/ProductActionCreator'
import { getMaincategory } from './Redux/ActionCreators/MaincategoryActionCreator'
import { getSubcategory } from './Redux/ActionCreators/SubcategoryActionCreator'
import { getBrand } from './Redux/ActionCreators/BrandActionCreator'
import { getSetting } from './Redux/ActionCreators/SettingActionCreator'
import Navbar from './component/Navbar'
import Footer from './component/Footer'
import HomePage from './pages/HomePage'
import Aboutpage from './pages/Aboutpage'
import ShopPage from './pages/ShopPage'
import FeaturesPage from './pages/FeaturesPage'
import TestimonialPage from './pages/TestimonialPage'
import FaqPage from './pages/FaqPage'
import ContactUsPage from './pages/ContactUsPage'

import AdminHomePage from './pages/Admin/AdminHomePage'

import AdminMaincategoryPage from './pages/Admin/Maincategory/AdminMaincategoryPage'
import AdminMaincategoryCreatePage from './pages/Admin/Maincategory/AdminMaincategoryCreatePage'
import AdminMaincategoryUpdatePage from './pages/Admin/Maincategory/AdminMaincategoryUpdatePage'

import AdminSubcategoryPage from './pages/Admin/Subcategory/AdminSubcategoryPage'
import AdminSubcategoryCreatePage from './pages/Admin/Subcategory/AdminSubcategoryCreatePage'
import AdminSubcategoryUpdatePage from './pages/Admin/Subcategory/AdminSubcategoryUpdatePage'

import AdminBrandPage from './pages/Admin/Brand/AdminBrandPage'
import AdminBrandCreatePage from './pages/Admin/Brand/AdminBrandCreatePage'
import AdminBrandUpdatePage from './pages/Admin/Brand/AdminBrandUpdatePage'

import AdminFeaturesPage from './pages/Admin/Features/AdminFeaturesPage'
import AdminFeaturesCreatePage from './pages/Admin/Features/AdminFeaturesCreatePage'
import AdminFeaturesUpdatePage from './pages/Admin/Features/AdminFeaturesUpdatePage'

import AdminFaqPage from './pages/Admin/Faq/AdminFaqPage'
import AdminFaqCreatePage from './pages/Admin/Faq/AdminFaqCreatePage'
import AdminFaqUpdatePage from './pages/Admin/Faq/AdminFaqUpdatePage'

import AdminSettingPage from './pages/Admin/Setting/AdminSettingPage'

import AdminProductPage from './pages/Admin/Product/AdminProductPage'
import AdminProductCreatePage from './pages/Admin/Product/AdminProductCreatePage'
import AdminProductUpdatePage from './pages/Admin/Product/AdminProductUpdatePage'
import PrivacyPolicyPage from './pages/Policies/PrivacyPolicyPage'
import RefundPolicyPage from './pages/Policies/RefundPolicyPage'
import TermsConditionsPage from './pages/Policies/TermsConditionsPage'
import ProductPage from './pages/ProductPage'
import ErrorPage from './pages/ErrorPage'
import SignupPage from './pages/User/SignupPage'
import LoginPage from './pages/User/LoginPage'
import ForgotPasswordPage from './pages/User/ForgotPasswordPage'
import ProfilePage from './pages/User/ProfilePage'
import CartPage from './pages/User/CartPage'
import CheckoutPage from './pages/User/CheckoutPage'
import OrderConfirmation from './component/User/OrderConfirmation'
import AdminNewsletterPage from './pages/Admin/Newsletter/AdminNewsletter'
import AdminCouponPage from './pages/Admin/Coupon/AdminCouponPage'
import AdminContactUsPage from './pages/Admin/ContactUs/AdminContactUs'
import AdminContactUsShowPage from './pages/Admin/ContactUs/AdminContactUsShowPage'
import AdminCheckoutPage from './pages/Admin/Checkout/AdminCheckoutPage'
import AdminCheckoutShowPage from './pages/Admin/Checkout/AdminCheckoutShowPage'
import AdminUserPage from './pages/Admin/User/AdminUserPage'
import AdminUserCreatePage from './pages/Admin/User/AdminUserCreatePage'
import AdminUserUpdatePage from './pages/Admin/User/AdminUserUpdatePage'
import ScrollToTop from './component/ScrollToTop'


function ProtectedRoute({ children }) {
  const isLoggedIn = Boolean(localStorage.getItem("login") && localStorage.getItem("token"))
  return isLoggedIn ? children : <Navigate to="/login" replace />
}

function AdminRoute({ children, superAdminOnly = false }) {
  const isLoggedIn = Boolean(localStorage.getItem("login") && localStorage.getItem("token"))
  if (!isLoggedIn) return <Navigate to="/login" replace />
  const role = (localStorage.getItem("role") || "user").toLowerCase()
  if (role === "user" || role === "buyer") return <Navigate to="/profile" replace />
  if (superAdminOnly && role !== "superadmin") return <Navigate to="/admin" replace />
  return children
}

export default function App() {
  const dispatch = useDispatch()

  useEffect(() => {
    // Pre-warm and refresh core catalog endpoints on app boot (deduplicated in Services/index.js)
    dispatch(getSetting())
    dispatch(getMaincategory())
    dispatch(getSubcategory())
    dispatch(getBrand())
    dispatch(getProduct())
  }, [dispatch])

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/about' element={<Aboutpage />} />
        <Route path='/shop' element={<ShopPage />} />
        <Route path='/features' element={<FeaturesPage />} />
        <Route path='/testimonial' element={<TestimonialPage />} />
        <Route path='/faq' element={<FaqPage />} />
        <Route path='/contactus' element={<ContactUsPage />} />
        <Route path='/product/:id' element={<ProductPage />} />

        <Route path='/privacy-policy' element={<PrivacyPolicyPage />} />
        <Route path='/refund-policy' element={<RefundPolicyPage />} />
        <Route path='/tc' element={<TermsConditionsPage />} />
        <Route path='/signup' element={<SignupPage />} />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/forgot-password' element={<ForgotPasswordPage />} />

        <Route path='/profile' element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
        <Route path='/cart' element={<ProtectedRoute><CartPage /></ProtectedRoute>} />
        <Route path='/checkout' element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
        <Route path='/order-confirmation' element={<ProtectedRoute><OrderConfirmation /></ProtectedRoute>} />

        <Route path='/admin' element={<AdminRoute><AdminHomePage /></AdminRoute>} />

        <Route path='/admin/maincategory' element={<AdminRoute><AdminMaincategoryPage /></AdminRoute>} />
        <Route path='/admin/maincategory/create' element={<AdminRoute><AdminMaincategoryCreatePage /></AdminRoute>} />
        <Route path='/admin/maincategory/update/:id' element={<AdminRoute><AdminMaincategoryUpdatePage /></AdminRoute>} />

        <Route path='/admin/subcategory' element={<AdminRoute><AdminSubcategoryPage /></AdminRoute>} />
        <Route path='/admin/subcategory/create' element={<AdminRoute><AdminSubcategoryCreatePage /></AdminRoute>} />
        <Route path='/admin/subcategory/update/:id' element={<AdminRoute><AdminSubcategoryUpdatePage /></AdminRoute>} />

        <Route path='/admin/brand' element={<AdminRoute><AdminBrandPage /></AdminRoute>} />
        <Route path='/admin/brand/create' element={<AdminRoute><AdminBrandCreatePage /></AdminRoute>} />
        <Route path='/admin/brand/update/:id' element={<AdminRoute><AdminBrandUpdatePage /></AdminRoute>} />

        <Route path='/admin/features' element={<AdminRoute><AdminFeaturesPage /></AdminRoute>} />
        <Route path='/admin/features/create' element={<AdminRoute><AdminFeaturesCreatePage /></AdminRoute>} />
        <Route path='/admin/features/update/:id' element={<AdminRoute><AdminFeaturesUpdatePage /></AdminRoute>} />

        <Route path='/admin/faq' element={<AdminRoute><AdminFaqPage /></AdminRoute>} />
        <Route path='/admin/faq/create' element={<AdminRoute><AdminFaqCreatePage /></AdminRoute>} />
        <Route path='/admin/faq/update/:id' element={<AdminRoute><AdminFaqUpdatePage /></AdminRoute>} />

        <Route path='/admin/product' element={<AdminRoute><AdminProductPage /></AdminRoute>} />
        <Route path='/admin/product/create' element={<AdminRoute><AdminProductCreatePage /></AdminRoute>} />
        <Route path='/admin/product/update/:id' element={<AdminRoute><AdminProductUpdatePage /></AdminRoute>} />

        <Route path='/admin/setting' element={<AdminRoute><AdminSettingPage /></AdminRoute>} />

        <Route path='/admin/newsletter' element={<AdminRoute><AdminNewsletterPage /></AdminRoute>} />
        <Route path='/admin/coupon' element={<AdminRoute><AdminCouponPage /></AdminRoute>} />
        <Route path='/admin/contactus' element={<AdminRoute><AdminContactUsPage /></AdminRoute>} />
        <Route path='/admin/contactus/show/:id' element={<AdminRoute><AdminContactUsShowPage /></AdminRoute>} />

        <Route path='/admin/checkout' element={<AdminRoute><AdminCheckoutPage /></AdminRoute>} />
        <Route path='/admin/checkout/show/:id' element={<AdminRoute><AdminCheckoutShowPage /></AdminRoute>} />

        <Route path='/admin/user' element={<AdminRoute superAdminOnly><AdminUserPage /></AdminRoute>} />
        <Route path='/admin/user/create' element={<AdminRoute superAdminOnly><AdminUserCreatePage /></AdminRoute>} />
        <Route path='/admin/user/update/:id' element={<AdminRoute superAdminOnly><AdminUserUpdatePage /></AdminRoute>} />
        <Route path='/*' element={<ErrorPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}
