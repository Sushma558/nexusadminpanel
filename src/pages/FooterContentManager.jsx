import { useState, useEffect } from 'react'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { db } from '../firebase'
import './ContentManager.css'

function FooterContentManager() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  // Footer Content
  const [footerContent, setFooterContent] = useState({
    contactInfo: {
      phone: '+918951821537',
      email: 'nexusproconnect@gmail.com',
      address: 'NexusPro Corporate Office,#370,25th A Main Road,22nd cross,Sector-2,Hsr Layout,Bengaluru,Karnataka',
      workingDays: 'Monday to Sunday'
    },
    socialLinks: {
      facebook: 'https://www.facebook.com/share/1613Tk7A7y/',
      instagram: 'https://www.instagram.com/nexuspro_official?igsh=MTViMmFtcGw3azBzNw==',
      youtube: 'https://youtube.com/@nirvahananexuspro?si=ijp1CMtsh3DQz9pW',
      twitter: '#'
    },
    services: [
      'Residential Interior Design',
      'Commercial Interior Design',
      'Modular Kitchen Design',
      'Office Space',
      'Deep Cleaning Services'
    ]
  })

  useEffect(() => {
    loadContent()
  }, [])

  const loadContent = async () => {
    try {
      setLoading(true)
      const docRef = doc(db, 'footer', 'content')
      const docSnap = await getDoc(docRef)

      if (docSnap.exists()) {
        const data = docSnap.data()
        console.log('✅ Loaded footer data from Firestore:', data)
        if (data.contactInfo) {
          setFooterContent(prev => ({ ...prev, contactInfo: data.contactInfo }))
        }
        if (data.socialLinks) {
          setFooterContent(prev => ({ ...prev, socialLinks: data.socialLinks }))
        }
        if (data.services) {
          setFooterContent(prev => ({ ...prev, services: data.services }))
        }
      } else {
        console.log('ℹ️ No footer data found, using defaults')
      }
    } catch (error) {
      console.error('Error loading footer content:', error)
      alert('Failed to load footer content: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    try {
      setSaving(true)
      const docRef = doc(db, 'footer', 'content')
      
      await setDoc(docRef, {
        contactInfo: footerContent.contactInfo,
        socialLinks: footerContent.socialLinks,
        services: footerContent.services,
        updatedAt: new Date().toISOString()
      })

      alert('✅ Footer content saved successfully!')
    } catch (error) {
      console.error('Error saving:', error)
      alert('❌ Failed to save footer content. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const addService = () => {
    setFooterContent({
      ...footerContent,
      services: [...footerContent.services, '']
    })
  }

  const removeService = (index) => {
    if (footerContent.services.length <= 1) {
      alert('Footer must have at least one service')
      return
    }
    const updated = footerContent.services.filter((_, i) => i !== index)
    setFooterContent({ ...footerContent, services: updated })
  }

  const updateService = (index, value) => {
    const updated = [...footerContent.services]
    updated[index] = value
    setFooterContent({ ...footerContent, services: updated })
  }

  if (loading) {
    return (
      <div className="content-manager">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading footer content...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="content-manager">
      <div className="manager-header">
        <div>
          <h1>🔗 Footer Content Manager</h1>
          <p>Manage footer information displayed across all pages</p>
        </div>
        <button onClick={handleSave} className="save-btn-primary" disabled={saving}>
          {saving ? 'Saving...' : '💾 Save All Changes'}
        </button>
      </div>

      {/* Footer Contact Information */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">📞 Footer Contact Information</h2>
          <p className="section-description">Contact details displayed in the footer</p>
        </div>

        <div className="content-card">
          <div className="form-group">
            <label>📞 Phone Number</label>
            <input
              type="tel"
              value={footerContent.contactInfo.phone}
              onChange={(e) => setFooterContent({
                ...footerContent,
                contactInfo: { ...footerContent.contactInfo, phone: e.target.value }
              })}
              placeholder="+918951821537"
            />
            <small>Main contact phone number for footer</small>
          </div>

          <div className="form-group">
            <label>✉️ Email Address</label>
            <input
              type="email"
              value={footerContent.contactInfo.email}
              onChange={(e) => setFooterContent({
                ...footerContent,
                contactInfo: { ...footerContent.contactInfo, email: e.target.value }
              })}
              placeholder="nexusproconnect@gmail.com"
            />
            <small>Contact email address</small>
          </div>

          <div className="form-group">
            <label>📍 Office Address</label>
            <textarea
              value={footerContent.contactInfo.address}
              onChange={(e) => setFooterContent({
                ...footerContent,
                contactInfo: { ...footerContent.contactInfo, address: e.target.value }
              })}
              rows="3"
              placeholder="NexusPro Corporate Office, #370, 25th A Main Road..."
            />
            <small>Complete office address</small>
          </div>

          <div className="form-group">
            <label>📅 Working Days</label>
            <input
              type="text"
              value={footerContent.contactInfo.workingDays}
              onChange={(e) => setFooterContent({
                ...footerContent,
                contactInfo: { ...footerContent.contactInfo, workingDays: e.target.value }
              })}
              placeholder="Monday to Sunday"
            />
            <small>Business working days</small>
          </div>
        </div>
      </div>

      {/* Social Media Links */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🌐 Social Media Links</h2>
          <p className="section-description">Social media profile URLs</p>
        </div>

        <div className="grid-2">
          <div className="content-card">
            <h3>Facebook</h3>
            <div className="form-group">
              <label>Facebook Page URL</label>
              <input
                type="url"
                value={footerContent.socialLinks.facebook}
                onChange={(e) => setFooterContent({
                  ...footerContent,
                  socialLinks: { ...footerContent.socialLinks, facebook: e.target.value }
                })}
                placeholder="https://www.facebook.com/..."
              />
              <small>Your Facebook business page link</small>
            </div>
          </div>

          <div className="content-card">
            <h3>Instagram</h3>
            <div className="form-group">
              <label>Instagram Profile URL</label>
              <input
                type="url"
                value={footerContent.socialLinks.instagram}
                onChange={(e) => setFooterContent({
                  ...footerContent,
                  socialLinks: { ...footerContent.socialLinks, instagram: e.target.value }
                })}
                placeholder="https://www.instagram.com/..."
              />
              <small>Your Instagram profile link</small>
            </div>
          </div>

          <div className="content-card">
            <h3>YouTube</h3>
            <div className="form-group">
              <label>YouTube Channel URL</label>
              <input
                type="url"
                value={footerContent.socialLinks.youtube}
                onChange={(e) => setFooterContent({
                  ...footerContent,
                  socialLinks: { ...footerContent.socialLinks, youtube: e.target.value }
                })}
                placeholder="https://youtube.com/..."
              />
              <small>Your YouTube channel link</small>
            </div>
          </div>

          <div className="content-card">
            <h3>Twitter</h3>
            <div className="form-group">
              <label>Twitter Profile URL</label>
              <input
                type="url"
                value={footerContent.socialLinks.twitter}
                onChange={(e) => setFooterContent({
                  ...footerContent,
                  socialLinks: { ...footerContent.socialLinks, twitter: e.target.value }
                })}
                placeholder="https://twitter.com/..."
              />
              <small>Your Twitter profile link (or # to disable)</small>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Services List */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🛠️ Footer Services List</h2>
          <p className="section-description">Services displayed in footer menu</p>
        </div>

        <div className="content-card">
          <div className="services-list">
            {footerContent.services.map((service, index) => (
              <div key={index} className="service-item">
                <div className="form-group" style={{ marginBottom: '0', flex: '1' }}>
                  <label>Service {index + 1}</label>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                    <input
                      type="text"
                      value={service}
                      onChange={(e) => updateService(index, e.target.value)}
                      placeholder={`Service ${index + 1}`}
                      style={{ flex: '1' }}
                    />
                    <button
                      type="button"
                      onClick={() => removeService(index)}
                      className="btn-delete"
                      style={{ padding: '10px 14px', minHeight: '42px' }}
                      disabled={footerContent.services.length <= 1}
                      title="Remove service"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <button
            type="button"
            onClick={addService}
            className="btn-secondary"
            style={{ marginTop: '16px', width: '100%' }}
          >
            ➕ Add Service
          </button>
          
          <div className="alert alert-info" style={{ marginTop: '16px' }}>
            <span>💡 These services will appear in the footer's "SERVICES" section across all pages.</span>
          </div>
        </div>
      </div>

      {/* Preview Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">👁️ Footer Preview</h2>
          <p className="section-description">Preview of how your footer will look</p>
        </div>

        <div className="content-card">
          <div style={{ 
            padding: '24px', 
            backgroundColor: '#1a1a1a', 
            color: '#fff', 
            borderRadius: '8px',
            fontFamily: 'Arial, sans-serif'
          }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px' }}>
              {/* Contact Info Preview */}
              <div>
                <h4 style={{ color: '#ff6b35', marginBottom: '16px', fontSize: '14px', fontWeight: 'bold' }}>CONTACT US</h4>
                <div style={{ fontSize: '13px', lineHeight: '1.8' }}>
                  <p>📞 {footerContent.contactInfo.phone}</p>
                  <p>✉️ {footerContent.contactInfo.email}</p>
                  <p>📍 {footerContent.contactInfo.address}</p>
                  <p>📅 {footerContent.contactInfo.workingDays}</p>
                </div>
              </div>

              {/* Services Preview */}
              <div>
                <h4 style={{ color: '#ff6b35', marginBottom: '16px', fontSize: '14px', fontWeight: 'bold' }}>SERVICES</h4>
                <div style={{ fontSize: '13px', lineHeight: '1.8' }}>
                  {footerContent.services.map((service, index) => (
                    <p key={index}>{service || `Service ${index + 1}`}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Save Button */}
      <div className="floating-save">
        <button onClick={handleSave} className="save-btn-float" disabled={saving}>
          💾 {saving ? 'Saving...' : 'Save All Changes'}
        </button>
      </div>
    </div>
  )
}

export default FooterContentManager
