import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { signOut } from 'firebase/auth'
import { auth } from '../firebase'
import { 
  FaHome, FaBed, FaCouch, FaUtensils, FaChild, 
  FaDoorClosed, FaImages, FaCog, FaInfoCircle, 
  FaSignOutAlt, FaTachometerAlt, FaBroom, FaBuilding,
  FaEnvelope, FaBoxes, FaFileInvoice, FaLink
} from 'react-icons/fa'
import './AdminLayout.css'

function AdminLayout({ user }) {
  const navigate = useNavigate()

  const handleLogout = async () => {
    if (window.confirm('Are you sure you want to logout?')) {
      try {
        await signOut(auth)
        navigate('/login')
      } catch (error) {
        console.error('Error logging out:', error)
        alert('Failed to logout. Please try again.')
      }
    }
  }

  const menuItems = [
    { path: '/', icon: <FaTachometerAlt />, label: 'Dashboard', exact: true },
    { path: '/home', icon: <FaHome />, label: 'Home Page' },
    { path: '/about', icon: <FaInfoCircle />, label: 'About' },
    { path: '/services', icon: <FaCog />, label: 'Services' },
    { path: '/office-space', icon: <FaBuilding />, label: 'Office Space' },
    { path: '/deep-cleaning', icon: <FaBroom />, label: 'Deep Cleaning' },
    { path: '/products', icon: <FaBoxes />, label: 'Products' },
    { path: '/bedroom', icon: <FaBed />, label: 'Bedroom' },
    { path: '/living-room', icon: <FaCouch />, label: 'Living Room' },
    { path: '/dining-room', icon: <FaUtensils />, label: 'Dining Room' },
    { path: '/kids-room', icon: <FaChild />, label: 'Kids Room' },
    { path: '/decorative-units', icon: <FaCog />, label: 'Decorative Units' },
    { path: '/gallery', icon: <FaImages />, label: 'Gallery' },
    { path: '/quotations', icon: <FaFileInvoice />, label: 'Quotations' },
    { path: '/contact', icon: <FaEnvelope />, label: 'Contact' },
    { path: '/footer', icon: <FaLink />, label: 'Footer' },
  ]

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <h2>NexusPro Admin</h2>
          
          <div className="admin-info">
            <p className="admin-email">{user?.email}</p>
            <span className="admin-badge">Administrator</span>
          </div>
        </div>
        
        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.exact}
              className={({ isActive }) => 
                `nav-item ${isActive ? 'active' : ''}`
              }
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button onClick={handleLogout} className="logout-btn">
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <div className="admin-content">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default AdminLayout
