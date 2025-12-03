import { useState, useEffect } from 'react'
import { collection, getDocs, query, where, orderBy, limit, onSnapshot } from 'firebase/firestore'
import { db } from '../firebase'
import { FaSearch, FaFileAlt, FaQuestionCircle, FaBell, FaUser } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import './AdminDashboard.css'

function AdminDashboard() {
  const navigate = useNavigate()
  const [stats, setStats] = useState({
    contactSubmissions: 0,
    quotationRequests: 0,
    quotations: 0,
    contacts: 0
  })
  
  const [contentData, setContentData] = useState([])
  const [questionData, setQuestionData] = useState([])
  const [recentActivities, setRecentActivities] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [notifications, setNotifications] = useState([])
  const [showNotifications, setShowNotifications] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)
  const [searchResults, setSearchResults] = useState([])
  const [showSearchResults, setShowSearchResults] = useState(false)

  // Available sections for search
  const searchableItems = [
    { name: 'Dashboard', path: '/', keywords: ['dashboard', 'home', 'overview', 'stats', 'analytics'] },
    { name: 'Home Page', path: '/home', keywords: ['home', 'homepage', 'main page'] },
    { name: 'About', path: '/about', keywords: ['about', 'about us', 'company'] },
    { name: 'Services', path: '/services', keywords: ['services', 'what we do'] },
    { name: 'Office Space', path: '/office-space', keywords: ['office', 'workspace', 'commercial'] },
    { name: 'Deep Cleaning', path: '/deep-cleaning', keywords: ['deep cleaning', 'cleaning', 'sanitize'] },
    { name: 'Products', path: '/products', keywords: ['products', 'items', 'catalog'] },
    { name: 'Bedroom', path: '/bedroom', keywords: ['bedroom', 'bed room', 'sleeping'] },
    { name: 'Living Room', path: '/living-room', keywords: ['living room', 'lounge', 'sitting'] },
    { name: 'Dining Room', path: '/dining-room', keywords: ['dining room', 'dining', 'eating'] },
    { name: 'Kids Room', path: '/kids-room', keywords: ['kids room', 'children', 'kids'] },
    { name: 'Decorative Units', path: '/decorative-units', keywords: ['decorative', 'decor', 'units'] },
    { name: 'Gallery', path: '/gallery', keywords: ['gallery', 'images', 'photos'] },
    { name: 'Quotations', path: '/quotations', keywords: ['quotations', 'quotes', 'requests', 'submissions'] },
    { name: 'Contact', path: '/contact', keywords: ['contact', 'messages', 'inquiries'] },
  ]

  useEffect(() => {
    fetchDashboardData()
    const unsubscribe = setupNotificationListeners()
    
    // Setup real-time listeners for stats
    const quotationsUnsubscribe = onSnapshot(collection(db, 'quotationRequests'), (snapshot) => {
      updateDashboardData()
    })
    
    const contactsUnsubscribe = onSnapshot(collection(db, 'contactSubmissions'), (snapshot) => {
      updateDashboardData()
    })
    
    return () => {
      if (unsubscribe) unsubscribe()
      quotationsUnsubscribe()
      contactsUnsubscribe()
    }
  }, [])

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSearchResults([])
      setShowSearchResults(false)
      return
    }

    const query = searchQuery.toLowerCase()
    const results = searchableItems.filter(item => 
      item.name.toLowerCase().includes(query) ||
      item.keywords.some(keyword => keyword.includes(query))
    )

    setSearchResults(results)
    setShowSearchResults(results.length > 0)
  }, [searchQuery])

  const setupNotificationListeners = () => {
    // Listen to quotation requests
    const quotationsQuery = query(
      collection(db, 'quotationRequests'),
      where('status', '==', 'new')
    )
    
    const unsubscribeQuotations = onSnapshot(quotationsQuery, (snapshot) => {
      const quotationNotifications = snapshot.docs.map(doc => ({
        id: doc.id,
        type: 'quotation',
        title: 'New Quotation Request',
        message: `${doc.data().customerDetails?.name || 'Customer'} - ${doc.data().bhkType || 'N/A'}`,
        timestamp: doc.data().createdAt,
        link: '/quotations'
      }))
      
      updateNotifications(quotationNotifications, 'quotation')
    })

    // Listen to contact submissions
    const contactQuery = query(
      collection(db, 'contactSubmissions'),
      where('status', '==', 'new')
    )
    
    const unsubscribeContact = onSnapshot(contactQuery, (snapshot) => {
      const contactNotifications = snapshot.docs.map(doc => ({
        id: doc.id,
        type: 'contact',
        title: 'New Contact Submission',
        message: `${doc.data().name || 'Someone'} sent a message`,
        timestamp: doc.data().createdAt,
        link: '/contact'
      }))
      
      updateNotifications(contactNotifications, 'contact')
    })

    return () => {
      unsubscribeQuotations()
      unsubscribeContact()
    }
  }

  const updateNotifications = (newNotifs, type) => {
    setNotifications(prev => {
      const filtered = prev.filter(n => n.type !== type)
      const combined = [...filtered, ...newNotifs]
      setUnreadCount(combined.length)
      return combined.sort((a, b) => {
        const timeA = a.timestamp ? new Date(a.timestamp) : new Date(0)
        const timeB = b.timestamp ? new Date(b.timestamp) : new Date(0)
        return timeB - timeA
      })
    })
  }

  const handleNotificationClick = (notification) => {
    navigate(notification.link)
    setShowNotifications(false)
  }

  const handleSearchResultClick = (path) => {
    setShowSearchResults(false)
    setSearchQuery('')
    navigate(path)
  }

  const handleSearchFocus = () => {
    if (searchQuery.trim() !== '' && searchResults.length > 0) {
      setShowSearchResults(true)
    }
  }

  const handleSearchBlur = () => {
    // Delay hiding to allow clicking on results
    setTimeout(() => {
      setShowSearchResults(false)
    }, 300)
  }

  const updateDashboardData = async () => {
    try {
      // Fetch quotation requests
      const quotationsSnapshot = await getDocs(collection(db, 'quotationRequests'))
      const quotations = quotationsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        type: 'quotation'
      }))
      
      // Fetch contact submissions
      const contactsSnapshot = await getDocs(collection(db, 'contactSubmissions'))
      const contacts = contactsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        type: 'contact'
      }))
      
      // Calculate stats - count each separately
      const contactSubmissions = contacts.length
      const quotationRequests = quotations.length
      
      setStats({
        contactSubmissions,
        quotationRequests,
        quotations: quotations.length,
        contacts: contacts.length
      })
      
      // Generate real graph data based on actual timestamps
      const allData = [...quotations, ...contacts]
      const contentGraphData = generateRealGraphData(allData, 'total')
      const questionGraphData = generateRealGraphData(allData.filter(item => 
        (item.type === 'quotation' && item.status === 'new') || 
        (item.type === 'contact' && item.status === 'new')
      ), 'new')
      
      setContentData(contentGraphData)
      setQuestionData(questionGraphData)
      
      // Get recent activities
      const activities = allData
        .sort((a, b) => {
          const dateA = a.createdAt ? new Date(a.createdAt) : new Date(0)
          const dateB = b.createdAt ? new Date(b.createdAt) : new Date(0)
          return dateB - dateA
        })
        .slice(0, 10)
      
      setRecentActivities(activities)
      
    } catch (error) {
      console.error('Error updating dashboard data:', error)
    }
  }

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      
      // Fetch quotation requests
      const quotationsSnapshot = await getDocs(collection(db, 'quotationRequests'))
      const quotations = quotationsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        type: 'quotation'
      }))
      
      // Fetch contact submissions
      const contactsSnapshot = await getDocs(collection(db, 'contactSubmissions'))
      const contacts = contactsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        type: 'contact'
      }))
      
      // Calculate stats - count each separately
      const contactSubmissions = contacts.length
      const quotationRequests = quotations.length
      
      setStats({
        contactSubmissions,
        quotationRequests,
        quotations: quotations.length,
        contacts: contacts.length
      })
      
      // Generate real graph data based on actual timestamps
      const allData = [...quotations, ...contacts]
      const contentGraphData = generateRealGraphData(allData, 'total')
      const questionGraphData = generateRealGraphData(allData.filter(item => 
        (item.type === 'quotation' && item.status === 'new') || 
        (item.type === 'contact' && item.status === 'new')
      ), 'new')
      
      setContentData(contentGraphData)
      setQuestionData(questionGraphData)
      
      // Get recent activities
      const activities = [...quotations, ...contacts]
        .sort((a, b) => {
          const dateA = a.createdAt ? new Date(a.createdAt) : new Date(0)
          const dateB = b.createdAt ? new Date(b.createdAt) : new Date(0)
          return dateB - dateA
        })
        .slice(0, 10)
      
      setRecentActivities(activities)
      
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const generateGraphData = (data, type) => {
    // Generate data points for the last 7 time periods
    const periods = 7
    const result = []
    
    for (let i = periods - 1; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const count = Math.floor(Math.random() * 15) + 5 // Simulated data
      result.push(count)
    }
    
    return result
  }

  const generateRealGraphData = (data, type) => {
    // Generate data points for the last 7 days based on actual data
    const periods = 7
    const result = []
    const now = new Date()
    
    for (let i = periods - 1; i >= 0; i--) {
      const targetDate = new Date()
      targetDate.setDate(targetDate.getDate() - i)
      targetDate.setHours(0, 0, 0, 0)
      
      const nextDate = new Date(targetDate)
      nextDate.setDate(nextDate.getDate() + 1)
      
      // Count items created on this day
      const count = data.filter(item => {
        if (!item.createdAt) return false
        const itemDate = new Date(item.createdAt)
        return itemDate >= targetDate && itemDate < nextDate
      }).length
      
      result.push(count)
    }
    
    return result
  }

  const getActivityMessage = (activity) => {
    if (activity.type === 'quotation') {
      return `New quotation request from ${activity.customerDetails?.name || 'Customer'} for ${activity.bhkType || 'N/A'}`
    } else {
      return `New contact message from ${activity.name || 'Someone'}`
    }
  }

  const formatDate = (timestamp) => {
    if (!timestamp) return 'Just now'
    const date = new Date(timestamp)
    const now = new Date()
    const diffMs = now - date
    const diffMins = Math.floor(diffMs / 60000)
    
    if (diffMins < 1) return 'Just now'
    if (diffMins < 60) return `${diffMins} minutes ago`
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)} hours ago`
    return date.toLocaleDateString()
  }

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    )
  }

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div className="search-container">
          <FaSearch className="search-icon" />
          <input 
            type="text" 
            placeholder="Search analytics" 
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={handleSearchFocus}
            onBlur={handleSearchBlur}
          />
          
          {/* Search Results Dropdown */}
          {showSearchResults && searchResults.length > 0 && (
            <div className="search-results-dropdown">
              <div className="search-results-header">
                <span className="results-count">{searchResults.length} result{searchResults.length !== 1 ? 's' : ''} found</span>
              </div>
              <div className="search-results-list">
                {searchResults.map((result, index) => (
                  <div 
                    key={index} 
                    className="search-result-item"
                    onMouseDown={(e) => {
                      e.preventDefault()
                      handleSearchResultClick(result.path)
                    }}
                  >
                    <FaSearch className="result-icon" />
                    <div className="result-content">
                      <span className="result-name">{result.name}</span>
                      <span className="result-path">{result.path}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        
        <div className="header-actions">
          <div className="notification-bell-container">
            <button 
              className="icon-button bell-button" 
              onClick={() => setShowNotifications(!showNotifications)}
            >
              <FaBell />
              {unreadCount > 0 && (
                <span className="notification-badge">{unreadCount}</span>
              )}
            </button>
            
            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="notifications-dropdown">
                <div className="notifications-header">
                  <h3>Notifications</h3>
                  <span className="close-notifications" onClick={() => setShowNotifications(false)}>✕</span>
                </div>
                <div className="notifications-list">
                  {notifications.length === 0 ? (
                    <div className="no-notifications">
                      <p>No new notifications</p>
                    </div>
                  ) : (
                    notifications.map(notification => (
                      <div 
                        key={notification.id} 
                        className="notification-item"
                        onClick={() => handleNotificationClick(notification)}
                      >
                        <div className="notification-content">
                          <strong>{notification.title}</strong>
                          <p>{notification.message}</p>
                          <span className="notification-time">
                            {notification.timestamp ? new Date(notification.timestamp).toLocaleString() : 'Just now'}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
          
          <button className="icon-button user-button">
            <FaUser />
            <span className="user-label">Admin</span>
          </button>
        </div>
      </div>

      {/* Platform Overview */}
      <div className="platform-overview">
        <h1 className="overview-title">Platform overview</h1>
        
        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <h3 className="stat-label">Contact submissions</h3>
            <p className="stat-value">{stats.contactSubmissions}</p>
          </div>
          
          <div className="stat-card">
            <h3 className="stat-label">Quotation requests</h3>
            <p className="stat-value">{stats.quotationRequests}</p>
          </div>
        </div>
        
        {/* Graphs */}
        <div className="graphs-grid">
          <div className="graph-card">
            <h3 className="graph-title">Graph of Content</h3>
            <div className="graph-container">
              <svg viewBox="0 0 600 200" className="line-graph">
                <defs>
                  <linearGradient id="contentGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="rgba(100, 120, 180, 0.3)" />
                    <stop offset="100%" stopColor="rgba(100, 120, 180, 0)" />
                  </linearGradient>
                </defs>
                
                {/* Grid lines */}
                {[0, 50, 100, 150].map(y => (
                  <line 
                    key={y} 
                    x1="0" 
                    y1={y} 
                    x2="600" 
                    y2={y} 
                    stroke="#e0e0e0" 
                    strokeWidth="1"
                  />
                ))}
                
                {/* Area under curve */}
                <path
                  d={generatePath(contentData, true)}
                  fill="url(#contentGradient)"
                />
                
                {/* Line */}
                <path
                  d={generatePath(contentData, false)}
                  fill="none"
                  stroke="#6478b4"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
          
          <div className="graph-card">
            <h3 className="graph-title">Graph of Question</h3>
            <div className="graph-container">
              <svg viewBox="0 0 600 200" className="line-graph">
                <defs>
                  <linearGradient id="questionGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="rgba(100, 120, 180, 0.3)" />
                    <stop offset="100%" stopColor="rgba(100, 120, 180, 0)" />
                  </linearGradient>
                </defs>
                
                {/* Grid lines */}
                {[0, 50, 100, 150].map(y => (
                  <line 
                    key={y} 
                    x1="0" 
                    y1={y} 
                    x2="600" 
                    y2={y} 
                    stroke="#e0e0e0" 
                    strokeWidth="1"
                  />
                ))}
                
                {/* Area under curve */}
                <path
                  d={generatePath(questionData, true)}
                  fill="url(#questionGradient)"
                />
                
                {/* Line */}
                <path
                  d={generatePath(questionData, false)}
                  fill="none"
                  stroke="#6478b4"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="recent-activities">
        <div className="activities-header">
          <h2 className="activities-title">Recent activities</h2>
          <button className="view-all-button">Display all notifications</button>
        </div>
        
        <div className="activities-list">
          {recentActivities.length === 0 ? (
            <div className="no-activities">
              <p>No recent activities</p>
            </div>
          ) : (
            recentActivities.map((activity, index) => (
              <div key={activity.id} className="activity-item">
                <div className="activity-icon">
                  {activity.type === 'quotation' ? <FaFileAlt /> : <FaQuestionCircle />}
                </div>
                <div className="activity-content">
                  <p className="activity-message">{getActivityMessage(activity)}</p>
                  <span className="activity-time">{formatDate(activity.createdAt)}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

// Helper function to generate SVG path
function generatePath(data, fillArea = false) {
  if (!data || data.length === 0) return ''
  
  const width = 600
  const height = 200
  const padding = 20
  const maxValue = Math.max(...data, 1)
  const stepX = (width - padding * 2) / (data.length - 1)
  
  let path = ''
  
  data.forEach((value, index) => {
    const x = padding + index * stepX
    const y = height - padding - ((value / maxValue) * (height - padding * 2))
    
    if (index === 0) {
      path += `M ${x} ${y}`
    } else {
      // Create smooth curve using quadratic bezier
      const prevX = padding + (index - 1) * stepX
      const prevY = height - padding - ((data[index - 1] / maxValue) * (height - padding * 2))
      const cpX = (prevX + x) / 2
      path += ` Q ${cpX} ${prevY}, ${x} ${y}`
    }
  })
  
  // Close path for filled area
  if (fillArea) {
    const lastX = padding + (data.length - 1) * stepX
    path += ` L ${lastX} ${height} L ${padding} ${height} Z`
  }
  
  return path
}

export default AdminDashboard
