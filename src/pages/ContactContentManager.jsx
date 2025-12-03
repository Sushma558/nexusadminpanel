import { useState, useEffect } from 'react'
import { collection, getDocs, doc, updateDoc, getDoc, setDoc } from 'firebase/firestore'
import { db } from '../firebase'
import './ContentManager.css'
import './ContactManager.css'

function ContactContentManager() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [activeTab, setActiveTab] = useState('content') // 'content' or 'submissions'
  
  // Contact Page Content
  const [contactInfo, setContactInfo] = useState({
    email: 'interiodesign@gmail.com',
    location: {
      line1: '55 Studio, Mangammal Salai',
      line2: 'Mugambigai Nagar, KTC Nagar',
      line3: 'tiruppattur, 635601',
      line4: 'Karnataka, India'
    },
    phones: ['+9345483879', '+9876854230']
  })

  const [formSection, setFormSection] = useState({
    title: 'Get in touch',
    subtitle: 'We\'re here to answer your questions, offer personalized solutions, and guide your journey.\nReach out today—your perfect space starts with a simple conversation.'
  })

  // Contact Submissions
  const [submissions, setSubmissions] = useState([])
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    loadContent()
    loadSubmissions()
  }, [])

  const loadContent = async () => {
    try {
      const docRef = doc(db, 'contact', 'content')
      const docSnap = await getDoc(docRef)

      if (docSnap.exists()) {
        const data = docSnap.data()
        if (data.contactInfo) setContactInfo(data.contactInfo)
        if (data.formSection) setFormSection(data.formSection)
      }
    } catch (error) {
      console.error('Error loading content:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadSubmissions = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'contactSubmissions'))
      const data = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      setSubmissions(data.sort((a, b) => {
        const timeA = a.timestamp?.toDate?.() || new Date(a.createdAt || 0)
        const timeB = b.timestamp?.toDate?.() || new Date(b.createdAt || 0)
        return timeB - timeA
      }))
    } catch (error) {
      console.error('Error loading submissions:', error)
    }
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      await setDoc(doc(db, 'contact', 'content'), {
        contactInfo,
        formSection,
        updatedAt: new Date().toISOString()
      })
      setMessage({ text: 'Contact page content saved successfully!', type: 'success' })
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      console.error('Error saving:', error)
      setMessage({ text: 'Failed to save contact content', type: 'error' })
    } finally {
      setSaving(false)
    }
  }

  const markAsRead = async (id) => {
    try {
      await updateDoc(doc(db, 'contactSubmissions', id), {
        status: 'read',
        read: true
      })
      setSubmissions(submissions.map(sub => 
        sub.id === id ? {...sub, status: 'read', read: true} : sub
      ))
    } catch (error) {
      console.error('Error updating:', error)
    }
  }

  const deleteSubmission = async (id) => {
    if (!window.confirm('Are you sure you want to delete this submission?')) return
    
    try {
      await updateDoc(doc(db, 'contactSubmissions', id), {
        status: 'deleted'
      })
      setSubmissions(submissions.filter(sub => sub.id !== id))
    } catch (error) {
      console.error('Error deleting:', error)
    }
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading contact content...</p>
      </div>
    )
  }

  const filteredSubmissions = filter === 'all' 
    ? submissions 
    : submissions.filter(sub => filter === 'unread' ? !sub.read && sub.status !== 'read' : sub.read || sub.status === 'read')

  return (
    <div className="content-manager">
      <div className="manager-header">
        <div>
          <h1>Contact Page Manager</h1>
          <p>Manage contact information and view submissions</p>
        </div>
        <div className="header-actions">
          <div className="tab-buttons">
            <button 
              className={activeTab === 'content' ? 'active' : ''} 
              onClick={() => setActiveTab('content')}
            >
              📝 Page Content
            </button>
            <button 
              className={activeTab === 'submissions' ? 'active' : ''} 
              onClick={() => setActiveTab('submissions')}
            >
              📬 Submissions ({submissions.filter(s => !s.read && s.status !== 'read').length})
            </button>
          </div>
          {activeTab === 'content' && (
            <button onClick={handleSave} disabled={saving} className="save-btn">
              {saving ? 'Saving...' : '💾 Save Changes'}
            </button>
          )}
        </div>
      </div>

      {message && <div className={`message ${message.type}`}>{message.text}</div>}

      {/* Contact Page Content Tab */}
      {activeTab === 'content' && (
        <>
          {/* Contact Info Cards */}
          <div className="content-section">
            <h2 className="section-heading">📞 Contact Information Cards</h2>

            <div className="grid-3">
              {/* Email Card */}
              <div className="content-card">
                <h3>Email Us</h3>
                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    value={contactInfo.email}
                    onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
                    placeholder="interiodesign@gmail.com"
                  />
                </div>
              </div>

              {/* Location Card */}
              <div className="content-card">
                <h3>Our Location</h3>
                <div className="form-group">
                  <label>Address Line 1</label>
                  <input
                    type="text"
                    value={contactInfo.location.line1}
                    onChange={(e) => setContactInfo({
                      ...contactInfo,
                      location: { ...contactInfo.location, line1: e.target.value }
                    })}
                    placeholder="55 Studio, Mangammal Salai"
                  />
                </div>
                <div className="form-group">
                  <label>Address Line 2</label>
                  <input
                    type="text"
                    value={contactInfo.location.line2}
                    onChange={(e) => setContactInfo({
                      ...contactInfo,
                      location: { ...contactInfo.location, line2: e.target.value }
                    })}
                    placeholder="Mugambigai Nagar, KTC Nagar"
                  />
                </div>
                <div className="form-group">
                  <label>Address Line 3</label>
                  <input
                    type="text"
                    value={contactInfo.location.line3}
                    onChange={(e) => setContactInfo({
                      ...contactInfo,
                      location: { ...contactInfo.location, line3: e.target.value }
                    })}
                    placeholder="tiruppattur, 635601"
                  />
                </div>
                <div className="form-group">
                  <label>Address Line 4</label>
                  <input
                    type="text"
                    value={contactInfo.location.line4}
                    onChange={(e) => setContactInfo({
                      ...contactInfo,
                      location: { ...contactInfo.location, line4: e.target.value }
                    })}
                    placeholder="Karnataka, India"
                  />
                </div>
              </div>

              {/* Phone Card */}
              <div className="content-card">
                <h3>Call Us</h3>
                <div className="form-group">
                  <label>Phone Number 1</label>
                  <input
                    type="tel"
                    value={contactInfo.phones[0]}
                    onChange={(e) => {
                      const updated = [...contactInfo.phones]
                      updated[0] = e.target.value
                      setContactInfo({ ...contactInfo, phones: updated })
                    }}
                    placeholder="+9345483879"
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number 2</label>
                  <input
                    type="tel"
                    value={contactInfo.phones[1]}
                    onChange={(e) => {
                      const updated = [...contactInfo.phones]
                      updated[1] = e.target.value
                      setContactInfo({ ...contactInfo, phones: updated })
                    }}
                    placeholder="+9876854230"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Form Section Content */}
          <div className="content-section">
            <h2 className="section-heading">📝 Contact Form Section</h2>

            <div className="content-card">
              <h3>Form Header</h3>
              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  value={formSection.title}
                  onChange={(e) => setFormSection({ ...formSection, title: e.target.value })}
                  placeholder="Get in touch"
                />
              </div>
              <div className="form-group">
                <label>Subtitle</label>
                <textarea
                  value={formSection.subtitle}
                  onChange={(e) => setFormSection({ ...formSection, subtitle: e.target.value })}
                  rows="3"
                  placeholder="We're here to answer your questions..."
                />
              </div>
            </div>
          </div>

          <div className="floating-save">
            <button onClick={handleSave} disabled={saving} className="save-btn-floating">
              {saving ? '⏳ Saving...' : '💾 Save All Changes'}
            </button>
          </div>
        </>
      )}

      {/* Contact Submissions Tab */}
      {activeTab === 'submissions' && (
        <>
          <div className="submissions-header">
            <div className="filter-buttons">
              <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>
                All ({submissions.length})
              </button>
              <button className={filter === 'unread' ? 'active' : ''} onClick={() => setFilter('unread')}>
                Unread ({submissions.filter(s => !s.read && s.status !== 'read').length})
              </button>
              <button className={filter === 'read' ? 'active' : ''} onClick={() => setFilter('read')}>
                Read ({submissions.filter(s => s.read || s.status === 'read').length})
              </button>
            </div>
          </div>

          {filteredSubmissions.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📭</div>
              <h3>No submissions found</h3>
              <p>Contact form submissions will appear here</p>
            </div>
          ) : (
            <div className="submissions-list">
              {filteredSubmissions.map(submission => (
                <div key={submission.id} className={`submission-card ${submission.read || submission.status === 'read' ? 'read' : 'unread'}`}>
                  <div className="submission-header">
                    <h3>{submission.name}</h3>
                    {!submission.read && submission.status !== 'read' && (
                      <span className="badge-unread">New</span>
                    )}
                  </div>
                  <div className="submission-details">
                    <p><strong>📧 Email:</strong> <a href={`mailto:${submission.email}`}>{submission.email}</a></p>
                    <p><strong>📱 Mobile:</strong> <a href={`tel:${submission.mobile}`}>{submission.mobile}</a></p>
                    <p><strong>💬 Message:</strong> {submission.message}</p>
                    <p className="timestamp">
                      <strong>🕒 Submitted:</strong> {
                        submission.timestamp 
                          ? new Date(submission.timestamp.toDate()).toLocaleString() 
                          : submission.createdAt 
                            ? new Date(submission.createdAt).toLocaleString()
                            : 'Unknown'
                      }
                    </p>
                  </div>
                  <div className="submission-actions">
                    {!submission.read && submission.status !== 'read' && (
                      <button onClick={() => markAsRead(submission.id)} className="mark-read-btn">
                        ✓ Mark as Read
                      </button>
                    )}
                    <button onClick={() => deleteSubmission(submission.id)} className="btn-delete">
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default ContactContentManager
