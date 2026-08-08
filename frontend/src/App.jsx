import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Login from './pages/Login'
import OTPVerification from './pages/OTPVerification'
import ProfileCompletion from './pages/ProfileCompletion'

import RetailerHome from './pages/RetailerHome'
import RetailerProducts from './pages/RetailerProducts'
import RetailerOrders from './pages/RetailerOrders'
import RetailerOrderHistory from './pages/RetailerOrderHistory'
import RetailerLayout from './components/RetailerLayout'

import CustomerHome from './pages/CustomerHome'
import CustomerBrowse from './pages/CustomerBrowse'
import CustomerCart from './pages/CustomerCart'
import CustomerOrders from './pages/CustomerOrders'
import CustomerProfile from './pages/CustomerProfile'
import CustomerLayout from './components/CustomerLayout'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Authentication */}
        <Route path="/" element={<Login />} />

        <Route
          path="/otp-verification"
          element={<OTPVerification />}
        />

        <Route
          path="/profile-completion"
          element={<ProfileCompletion />}
        />

        {/* ==================== RETAILER ==================== */}

        <Route path="/retailer" element={<RetailerLayout />}>

          <Route index element={<RetailerHome />} />

          <Route
            path="products"
            element={<RetailerProducts />}
          />

          <Route
            path="orders"
            element={<RetailerOrders />}
          />

          <Route
            path="order-history"
            element={<RetailerOrderHistory />}
          />

        </Route>

        {/* ==================== CUSTOMER ==================== */}

        <Route path="/customer" element={<CustomerLayout />}>

          <Route index element={<CustomerHome />} />

          <Route
            path="browse"
            element={<CustomerBrowse />}
          />

          <Route
            path="cart"
            element={<CustomerCart />}
          />

          <Route
            path="orders"
            element={<CustomerOrders />}
          />

          <Route
            path="profile"
            element={<CustomerProfile />}
          />

        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App