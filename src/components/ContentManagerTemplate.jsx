import { useState, useEffect } from 'react'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { db } from '../firebase'
import ImageUploader from './ImageUploader'
import './ContentManager.css'

function ContentManagerTemplate({ collection: collectionName, title, description, sections }) {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [content, setContent] = useState({
    heroImage: '',
    heroTitle: '',
    mainContent: {
      title: '',
      description: '',
      image1: '',
      image2: ''
    }
  })

  useEffect(() => {
    loadContent()
  }, [])

  const loadContent = async () => {
    try {
      const docRef = doc(db, collectionName, 'content')
      const docSnap = await getDoc(docRef)

      if (docSnap.exists()) {
        setContent({ ...content, ...docSnap.data() })
      }
    } catch (error) {
      console.error('Error loading content:', error)
      setMessage({ text: 'Error loading content', type: 'error' })
      setTimeout(() => setMessage(''), 3000)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const docRef = doc(db, collectionName, 'content')
      await setDoc(docRef, {
        ...content,
        updatedAt: new Date().toISOString()
      })
      setMessage({ text: 'Content saved successfully!', type: 'success' })
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      console.error('Error saving content:', error)
      setMessage({ text: 'Failed to save content', type: 'error' })
      setTimeout(() => setMessage(''), 3000)
    } finally {
      setSaving(false)
    }
  }

  const updateField = (field, value) => {
    setContent({ ...content, [field]: value })
  }

  const updateMainContent = (field, value) => {
    setContent({
      ...content,
      mainContent: { ...content.mainContent, [field]: value }
    })
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading content...</p>
      </div>
    )
  }

  return (
    <div className="content-manager">
      <div className="manager-header">
        <div>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        <button onClick={handleSave} disabled={saving} className="save-btn">
          {saving ? 'Saving...' : '💾 Save Changes'}
        </button>
      </div>

      {message && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      {/* Hero Section */}
      <div className="content-section">
        <h2 className="section-heading">🖼️ Hero Section</h2>
        
        <ImageUploader
          currentImage={content.heroImage}
          onImageUploaded={(url) => updateField('heroImage', url)}
          storagePath={`${collectionName}/hero`}
          label="Hero Image"
          aspectRatio="16/9"
        />

        <div className="form-group">
          <label>Hero Title</label>
          <input
            type="text"
            value={content.heroTitle}
            onChange={(e) => updateField('heroTitle', e.target.value)}
            placeholder="Enter hero title"
          />
        </div>
      </div>

      {/* Main Content Section */}
      <div className="content-section">
        <h2 className="section-heading">📝 Main Content</h2>
        
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            value={content.mainContent.title}
            onChange={(e) => updateMainContent('title', e.target.value)}
            placeholder="Enter section title"
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            value={content.mainContent.description}
            onChange={(e) => updateMainContent('description', e.target.value)}
            placeholder="Enter description"
            rows="5"
          />
        </div>

        <div className="items-grid">
          <div>
            <ImageUploader
              currentImage={content.mainContent.image1}
              onImageUploaded={(url) => updateMainContent('image1', url)}
              storagePath={`${collectionName}/content`}
              label="Image 1"
              aspectRatio="4/3"
            />
          </div>
          <div>
            <ImageUploader
              currentImage={content.mainContent.image2}
              onImageUploaded={(url) => updateMainContent('image2', url)}
              storagePath={`${collectionName}/content`}
              label="Image 2"
              aspectRatio="4/3"
            />
          </div>
        </div>
      </div>

      <div className="floating-save">
        <button onClick={handleSave} disabled={saving} className="save-btn-floating">
          {saving ? '⏳ Saving...' : '💾 Save All Changes'}
        </button>
      </div>
    </div>
  )
}

export default ContentManagerTemplate
