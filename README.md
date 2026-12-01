# 🛍️ ApniShop — Full-Stack E-Commerce Platform

A production-grade, full-stack e-commerce web application engineered with **Spring Boot 3 (Java 17)** and **React 19 (Vite + Redux Toolkit + Redux-Saga)**. Features secure JWT authentication, atomic checkout with transactional stock deduction, Razorpay payment gateway integration, live order tracking stepper, customer review engine, promo coupon system, printable GST tax invoices, and an executive admin analytics suite.

---

## 🌟 Highlights & Features

### 🔐 1. Authentication & Account Security
- **Dual Login Identifier:** Log in seamlessly with either registered **Email** or **Username**.
- **BCrypt Password Hashing & JWT Security:** Passwords salted and hashed with BCrypt; stateless JWT tokens with role-based claims (`user`, `admin`, `superadmin`).
- **Forgot & Reset Password Workflow:** 2-step OTP verification flow dispatched via JavaMail (`/auth/forgot-password` and `/auth/reset-password`) with automatic expiration and demo fallbacks.
- **Route Guards & Session Persistence:** Frontend protected routes and session persistence in `localStorage`.

### 🛒 2. Shopping Cart, Inventory & Atomic Checkout
- **Transactional Stock Deduction:** Backend `@Transactional` checkout guarantees stock levels atomically deduct upon order placement; prevents overselling.
- **Permanent Order Item Snapshots:** Decoupled `OrderItem` entities lock in product title, price snapshot, selected size, and quantity, preventing data loss when shopping carts are cleared.
- **Real-Time Cart Badge Counts:** Header badges dynamically track active items across user sessions.
- **Stock Guard Validation:** Prevents adding out-of-stock items or exceeding available inventory.

### 💳 3. Razorpay Payment Gateway Integration
- **Hybrid Live / Mock Verification:** Real-time Razorpay checkout via dynamic JavaScript SDK injection.
- **Graceful Developer Fallback:** Automatically switches to seamless developer simulation mode if live gateway keys are not supplied in `application.properties`, ensuring flawless local testing and demo presentations.
- **Payment Verification:** Endpoint `/payment/verify` verifies HMAC signatures and logs transaction statuses.

### 🚚 4. Visual Order Tracking & Email Notifications
- **5-Stage Shipment Stepper:** Visual timeline stepper tracking order lifecycle:
  `Order Placed` ➔ `Packed` ➔ `Shipped` ➔ `Out for Delivery` ➔ `Delivered`.
- **Automated Email Service:** JavaMail sends instant order confirmation emails with itemized pricing, plus automated status update emails whenever an admin progresses order fulfillment.

### ⭐ 5. Product Reviews & Dynamic Star Ratings
- **Customer Feedback Submission:** Verified buyers can submit star ratings (1 to 5 stars) and detailed reviews directly from order history or product pages.
- **Rating Distribution Breakdown:** Calculates average rating and percentage distributions (5★ down to 1★) with zero-division safety protection.

### 🎟️ 6. Promo Code & Coupon Engine
- **Flexible Discount Types:** Supports both percentage discounts (e.g. `15% Off`) and flat-rate deductions (e.g. `₹150 Flat Off`).
- **Minimum Order Validation:** Enforces minimum spend thresholds before applying discounts.
- **Admin Coupon Management:** Dedicated admin dashboard interface (`/admin/coupon`) to create, toggle active status, and delete promo codes in real time.

### 🧾 7. Printable GST Tax Invoice
- **Itemized Invoice Modal:** Formatted modal containing invoice number, buyer & shipping details, itemized table with rates and quantities, CGST (9%) and SGST (9%) tax breakdown, shipping charges, and net grand total.
- **CSS Print Styling:** `@media print` stylesheets designed to print cleanly directly to physical printers or export to PDF without UI clutter.

### 📊 8. Executive Admin Dashboard
- **Real-Time KPI Metric Cards:** Highlights Total Revenue, Total Orders, Active Product Catalog, and Registered Customers.
- **Low-Stock Inventory Alerts:** Proactively surfaces items with low stock quantities.
- **Recent Orders Table:** Displays latest transactions with direct links to view or advance delivery stages.
- **Catalog Management:** Comprehensive CRUD operations for Maincategories, Subcategories, Brands, Products, FAQs, Testimonials, Newsletters, and Customer Queries.

### 🛡️ 9. Robust Global Exception Handling
- **`@RestControllerAdvice` Architecture:** Catches all backend runtime exceptions (`NoSuchElementException`, `BadCredentialsException`, `AccessDeniedException`, `MethodArgumentNotValidException`, etc.) and formats them into consistent, standardized JSON responses.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, Redux Toolkit, Redux-Saga, React Router v7, Bootstrap 5, Bootstrap Icons, Swiper, Vite 7 |
| **Backend** | Java 17, Spring Boot 3.2.5, Spring Security, Spring Data JPA, Hibernate, JJWT 0.11.5 |
| **Database** | MySQL |
| **Integrations** | Razorpay SDK, JavaMailSender |
| **Styling** | Bootstrap 5, Custom Responsive CSS, CSS `@media print` |

---

## 📁 Project Architecture

```
ApniShop/
├── backend/                              # Spring Boot REST API
│   └── src/main/java/com/apnishop/backend/
│       ├── config/                       # CORS & App configurations
│       ├── controller/                   # REST API Controllers (Auth, Product, Checkout, Coupon, etc.)
│       ├── dto/                          # Data Transfer Objects (JwtResponse, LoginRequest, etc.)
│       ├── entity/                       # JPA Entities (User, Product, Checkout, OrderItem, Coupon, Review)
│       ├── exception/                    # Global Exception Handler (@RestControllerAdvice)
│       ├── repository/                   # Spring Data JPA Repositories
│       ├── security/                     # Spring Security & JWT Filters (JwtTokenProvider, SecurityConfig)
│       └── service/                      # Business Logic Services & Implementations
└── ecom/                                 # React Frontend (Vite)
    └── src/
        ├── component/                    # Reusable Components (Navbar, Footer, InvoiceModal, AdminSidebar, etc.)
        ├── pages/                        # View Pages (Home, Shop, Product, Cart, Checkout, Orders, Profile, etc.)
        │   ├── Admin/                    # Admin Panel Pages (Dashboard, Products, Orders, Coupons, etc.)
        │   └── User/                     # User Auth & Account Pages (Login, Signup, ForgotPassword, etc.)
        └── Redux/                        # Redux Store, Action Creators, Reducers & Sagas
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18+) & **npm**
- **Java Development Kit (JDK 17+)**
- **MySQL Database Server**

---

### Backend Setup

1. Open `backend/src/main/resources/application.properties` and configure your MySQL database credentials:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/apnishop?createDatabaseIfNotExist=true&useSSL=false
   spring.datasource.username=root
   spring.datasource.password=your_mysql_password
   spring.jpa.hibernate.ddl-auto=update
   ```

2. *(Optional)* Configure your Razorpay & SMTP mail credentials:
   ```properties
   razorpay.key_id=your_razorpay_key
   razorpay.key_secret=your_razorpay_secret

   spring.mail.host=smtp.gmail.com
   spring.mail.port=587
   spring.mail.username=your_email@gmail.com
   spring.mail.password=your_app_password
   ```
   *(Note: If omitted, ApniShop automatically activates mock simulation fallbacks for payments and logs reset OTPs directly to the terminal).*

3. Run the Spring Boot application:
   ```bash
   cd backend
   ./mvnw spring-boot:run
   ```
   Backend starts on `http://localhost:8000`.

---

### Frontend Setup

1. Navigate to the `ecom` directory and install dependencies:
   ```bash
   cd ecom
   npm install
   ```

2. Verify that `ecom/.env` contains your backend server URL:
   ```env
   VITE_APP_BACKEND_SERVER=http://localhost:8000
   VITE_APP_IMAGE_SERVER=http://localhost:8000/uploads/
   ```

3. Launch the Vite development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. Build for production:
   ```bash
   npm run build
   ```

---

## 🌐 Cloud Deployment Guide

### 1. Cloud MySQL Database (100% Free, No Credit Card)
Create a free MySQL-compatible database on **TiDB Cloud Starter** (`tidbcloud.com`) or **Clever Cloud** (`clever-cloud.com`) and note your JDBC connection string, username, and password.

### 2. Backend Hosting (Render Free Tier via Docker)
- Create a **Web Service** connected to your GitHub repository.
- Set **Root Directory** to `backend` and **Environment** to **Docker** (uses `backend/Dockerfile`).
- Select the **Free ($0/month)** instance type (no credit card needed).
- Add Environment Variables:
  - `DB_URL` = `jdbc:mysql://<HOST>:4000/<DB_NAME>?useSSL=true&requireSSL=true`
  - `DB_USERNAME` = `<your-db-user>`
  - `DB_PASSWORD` = `<your-db-password>`
  - `JWT_SECRET` = `<long-random-64-char-secret>`
  - `CORS_ALLOWED_ORIGINS` = `https://your-frontend.vercel.app,http://localhost:5173`

### 3. Frontend Hosting (Vercel Free Tier)
- Import your GitHub repository in **Vercel** (`vercel.com`, no credit card needed).
- Set **Root Directory** to `ecom`.
- Framework Preset: **Vite** (`npm run build`, Output Directory: `dist`).
- Add Environment Variables:
  - `VITE_APP_BACKEND_SERVER` = `https://your-backend-url.onrender.com`
  - `VITE_APP_IMAGE_SERVER` = `https://your-backend-url.onrender.com/uploads/`

---

## 🔑 Default Seed Data & Demo Accounts

### Pre-Seeded Promo Codes
| Coupon Code | Discount | Minimum Order |
|---|---|---|
| `APNI10` | 10% Off | ₹500 |
| `FLAT150` | ₹150 Flat Off | ₹1,000 |
| `WELCOME20` | 20% Off | ₹2,000 |

### Initial Admin Credentials
- When registering your first administrative account, supply role `admin` or `superadmin` to gain access to the executive dashboard at `/admin`.
