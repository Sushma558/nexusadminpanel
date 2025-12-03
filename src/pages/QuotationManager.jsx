import { useState, useEffect } from 'react'
import { collection, getDocs, doc, updateDoc, deleteDoc } from 'firebase/firestore'
import { db } from '../firebase'
import './ContentManager.css'
import './ContactManager.css'

function QuotationManager() {
  const [loading, setLoading] = useState(true)
  const [quotations, setQuotations] = useState([])
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    loadQuotations()
  }, [])

  const loadQuotations = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'quotationRequests'))
      const data = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      setQuotations(data.sort((a, b) => {
        const timeA = a.createdAt ? new Date(a.createdAt) : new Date(0)
        const timeB = b.createdAt ? new Date(b.createdAt) : new Date(0)
        return timeB - timeA
      }))
    } catch (error) {
      console.error('Error loading quotations:', error)
    } finally {
      setLoading(false)
    }
  }

  const markAsRead = async (id) => {
    try {
      await updateDoc(doc(db, 'quotationRequests', id), {
        status: 'read',
        read: true
      })
      setQuotations(quotations.map(quot => 
        quot.id === id ? {...quot, status: 'read', read: true} : quot
      ))
    } catch (error) {
      console.error('Error updating:', error)
    }
  }

  const deleteQuotation = async (id) => {
    if (!window.confirm('Are you sure you want to delete this quotation request?')) return
    
    try {
      await deleteDoc(doc(db, 'quotationRequests', id))
      setQuotations(quotations.filter(quot => quot.id !== id))
    } catch (error) {
      console.error('Error deleting:', error)
    }
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading quotation requests...</p>
      </div>
    )
  }

  const filteredQuotations = quotations
    .filter(quot => {
      if (filter === 'new') return !quot.read && quot.status !== 'read'
      if (filter === 'read') return quot.read || quot.status === 'read'
      return true
    })
    .filter(quot => {
      if (!searchTerm) return true
      const search = searchTerm.toLowerCase()
      return (
        quot.customerDetails?.name?.toLowerCase().includes(search) ||
        quot.customerDetails?.email?.toLowerCase().includes(search) ||
        quot.customerDetails?.phone?.toLowerCase().includes(search) ||
        quot.customerDetails?.address?.toLowerCase().includes(search) ||
        quot.bhkType?.toLowerCase().includes(search)
      )
    })

  const newCount = quotations.filter(q => !q.read && q.status !== 'read').length
  const readCount = quotations.filter(q => q.read || q.status === 'read').length

  return (
    <div className="content-manager">
      <div className="manager-header">
        <div>
          <h1>Quotation Requests</h1>
          <p>Manage and respond to customer quotation requests</p>
        </div>
        <button onClick={loadQuotations} className="refresh-btn">
          🔄 Refresh
        </button>
      </div>

      {/* Search and Filter Bar */}
      <div className="quotation-controls">
        <div className="search-bar-container">
          <input
            type="text"
            placeholder="Search by name, email, phone, address, or BHK type..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          {searchTerm && (
            <button onClick={() => setSearchTerm('')} className="clear-search">
              ✕
            </button>
          )}
        </div>
        <div className="filter-buttons">
          <button 
            className={filter === 'all' ? 'active' : ''} 
            onClick={() => setFilter('all')}
          >
            All ({quotations.length})
          </button>
          <button 
            className={filter === 'new' ? 'active' : ''} 
            onClick={() => setFilter('new')}
          >
            New ({newCount})
          </button>
          <button 
            className={filter === 'read' ? 'active' : ''} 
            onClick={() => setFilter('read')}
          >
            Read ({readCount})
          </button>
        </div>
      </div>

      {filteredQuotations.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📋</div>
          <h3>{searchTerm ? 'No matching quotations found' : 'No quotation requests'}</h3>
          <p>{searchTerm ? 'Try adjusting your search terms' : 'Customer quotation requests will appear here'}</p>
        </div>
      ) : (
        <div className="quotations-grid">
          {filteredQuotations.map(quotation => (
            <div key={quotation.id} className={`quotation-card ${quotation.read || quotation.status === 'read' ? 'read' : 'unread'}`}>
              <div className="quotation-header">
                <div>
                  <h3>{quotation.customerDetails?.name || 'Unknown Customer'}</h3>
                  <span className="quotation-bhk">{quotation.bhkType || 'N/A'}</span>
                </div>
                {!quotation.read && quotation.status !== 'read' && (
                  <span className="badge-unread">New</span>
                )}
              </div>

              <div className="quotation-body">
                <div className="quotation-section">
                  <h4>📞 Contact Information</h4>
                  <p><strong>Email:</strong> <a href={`mailto:${quotation.customerDetails?.email}`}>{quotation.customerDetails?.email}</a></p>
                  <p><strong>Phone:</strong> <a href={`tel:${quotation.customerDetails?.phone}`}>{quotation.customerDetails?.phone}</a></p>
                  <p><strong>Address:</strong> {quotation.customerDetails?.address}</p>
                </div>

                {quotation.roomsToDesign && quotation.roomsToDesign.length > 0 && (
                  <div className="quotation-section">
                    <h4>🏠 Rooms to Design ({quotation.roomsToDesign.length})</h4>
                    <div className="rooms-list">
                      {quotation.roomsToDesign.map((room, idx) => (
                        <div key={idx} className="room-item">
                          <span className="room-name">{room.room}</span>
                          <span className="room-count">×{room.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="quotation-footer">
                  <p className="timestamp">
                    <strong>🕒 Submitted:</strong> {
                      quotation.createdAt 
                        ? new Date(quotation.createdAt).toLocaleString()
                        : 'Unknown'
                    }
                  </p>
                </div>
              </div>

              <div className="quotation-actions">
                {!quotation.read && quotation.status !== 'read' && (
                  <button onClick={() => markAsRead(quotation.id)} className="mark-read-btn">
                    ✓ Mark as Read
                  </button>
                )}
                <button onClick={() => deleteQuotation(quotation.id)} className="btn-delete">
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default QuotationManager
