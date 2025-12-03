import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase'
import './App.css'

// Components
import AdminLogin from './pages/AdminLogin'
import AdminLayout from './components/AdminLayout'
import AdminDashboard from './pages/AdminDashboard'

// Content Management Pages
import HomeContentManager from './pages/HomeContentManager'
import BedroomContentManager from './pages/BedroomContentManager'
import LivingRoomContentManager from './pages/LivingRoomContentManager'
import DiningRoomContentManager from './pages/DiningRoomContentManager'
import KidsRoomContentManager from './pages/KidsRoomContentManager'
import DecorativeUnitsContentManager from './pages/DecorativeUnitsContentManager'
import OfficeSpaceContentManager from './pages/OfficeSpaceContentManager'
import DeepCleaningContentManager from './pages/DeepCleaningContentManager'
import ProductsContentManager from './pages/ProductsContentManager'
import GalleryContentManager from './pages/GalleryContentManager'
import ServicesContentManager from './pages/ServicesContentManager'
import AboutContentManager from './pages/AboutContentManager'
import ContactContentManager from './pages/ContactContentManager'
import FooterContentManager from './pages/FooterContentManager'
import QuotationManager from './pages/QuotationManager'

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading Admin Panel...</p>
      </div>
    )
  }

  return (
    <Router>
      <Routes>
        {/* Public Route - Login */}
        <Route 
          path="/login" 
          element={user ? <Navigate to="/" replace /> : <AdminLogin />} 
        />

        {/* Protected Routes - Require Authentication */}
        <Route 
          path="/" 
          element={user ? <AdminLayout user={user} /> : <Navigate to="/login" replace />}
        >
          <Route index element={<AdminDashboard />} />
          <Route path="home" element={<HomeContentManager />} />
          <Route path="about" element={<AboutContentManager />} />
          <Route path="services" element={<ServicesContentManager />} />
          <Route path="office-space" element={<OfficeSpaceContentManager />} />
          <Route path="deep-cleaning" element={<DeepCleaningContentManager />} />
          <Route path="products" element={<ProductsContentManager />} />
          <Route path="bedroom" element={<BedroomContentManager />} />
          <Route path="living-room" element={<LivingRoomContentManager />} />
          <Route path="dining-room" element={<DiningRoomContentManager />} />
          <Route path="kids-room" element={<KidsRoomContentManager />} />
          <Route path="decorative-units" element={<DecorativeUnitsContentManager />} />
          <Route path="gallery" element={<GalleryContentManager />} />
          <Route path="quotations" element={<QuotationManager />} />
          <Route path="contact" element={<ContactContentManager />} />
          <Route path="footer" element={<FooterContentManager />} />
        </Route>

        {/* Catch all - redirect to dashboard or login */}
        <Route path="*" element={<Navigate to={user ? "/" : "/login"} replace />} />
      </Routes>
    </Router>
  )
}

export default App
