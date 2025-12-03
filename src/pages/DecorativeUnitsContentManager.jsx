import { useState, useEffect } from 'react'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { ref, getDownloadURL } from 'firebase/storage'
import { db, storage } from '../firebase'
import ImageUploader from '../components/ImageUploader'
import './ContentManager.css'

function DecorativeUnitsContentManager() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const [heroSection, setHeroSection] = useState({
    image: '',
    title: 'Customized Decorative Units',
    subtitle: 'Every Modern Home Deserves'
  })

  const [contentSection, setContentSection] = useState({
    title: 'Decorative Units',
    description: 'Decorative units play a vital role in making every room special. A well-arranged room with a cluster of units attracts everyone\'s eyes. D\'LIFE brings an option to transform your thoughts into exquisite designs and units. From classy display units to modern cabinet spaces and open shelves of your choice, now refresh your home with custom-made decorative units. We use premium quality hardwood fiber board as material for our products. As a result, our products are strong and long-durable even in extreme conditions. We offer a wide range of products specially designed to fit in the space. Visit our nearest showroom for unique and customized products.'
  })

  const [detailsSection, setDetailsSection] = useState({
    title: 'Decorative Units',
    description: 'Decorative units play a vital role in making every room special. A well-arranged room with a cluster of units attracts everyone\'s eyes. We brings an option to transform your thoughts into exquisite designs and units. From classy display units to modern cabinet spaces and open shelves of your choice, now refresh your home with custom-made decorative units.',
    image1: '',
    image2: '',
    buttonText: 'View more'
  })

  useEffect(() => {
    loadContent()
  }, [])

  const getImageUrl = async (storagePath) => {
    try {
      const imageRef = ref(storage, storagePath)
      return await getDownloadURL(imageRef)
    } catch (error) {
      console.log(`Image not found: ${storagePath}`)
      return ''
    }
  }

  const loadContent = async () => {
    try {
      setLoading(true)
      console.log('🔍 Loading Decorative Units page content...')
      
      const docRef = doc(db, 'decorativeunits', 'content')
      const docSnap = await getDoc(docRef)

      if (docSnap.exists()) {
        const data = docSnap.data()
        console.log('✅ Loaded from Firestore')
        if (data.heroSection) setHeroSection(data.heroSection)
        if (data.contentSection) setContentSection(data.contentSection)
        if (data.detailsSection) setDetailsSection(data.detailsSection)
      } else {
        console.log('ℹ️ Loading images from Storage...')
        
        const [heroImg, de2, de3] = await Promise.all([
          getImageUrl('decorativeunits/de1.png'),
          getImageUrl('decorativeunits/de2.png'),
          getImageUrl('decorativeunits/de3.png')
        ])
        
        setHeroSection(prev => ({ ...prev, image: heroImg }))
        setDetailsSection(prev => ({ ...prev, image1: de2, image2: de3 }))
        
        console.log('✅ Images loaded! Click Save to store in Firestore.')
      }
    } catch (error) {
      console.error('❌ Error:', error)
      alert('Failed to load: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSaveAll = async () => {
    try {
      setSaving(true)
      await setDoc(doc(db, 'decorativeunits', 'content'), {
        heroSection,
        contentSection,
        detailsSection,
        updatedAt: new Date().toISOString()
      })
      alert('✅ Saved successfully!')
    } catch (error) {
      console.error('Error:', error)
      alert('❌ Failed to save')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="content-manager">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading content...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="content-manager">
      <div className="manager-header">
        <div>
          <h1>Decorative Units Page Content</h1>
          <p>Manage decorative units page content</p>
        </div>
        <button onClick={handleSaveAll} className="save-btn-primary" disabled={saving}>
          {saving ? 'Saving...' : '💾 Save All Changes'}
        </button>
      </div>

      {/* Hero Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🎯 Hero Section</h2>
        </div>
        <div className="content-card">
          <ImageUploader 
            currentImage={heroSection.image} 
            onImageUploaded={(url) => setHeroSection({ ...heroSection, image: url })} 
            storagePath="decorativeunits/hero" 
            label="Hero Image" 
            aspectRatio="16/9" 
          />
          <div className="form-group">
            <label>Title (Orange Highlighted Text)</label>
            <input 
              type="text" 
              value={heroSection.title} 
              onChange={(e) => setHeroSection({ ...heroSection, title: e.target.value })} 
              placeholder="Customized Decorative Units"
            />
          </div>
          <div className="form-group">
            <label>Subtitle</label>
            <input 
              type="text" 
              value={heroSection.subtitle} 
              onChange={(e) => setHeroSection({ ...heroSection, subtitle: e.target.value })} 
              placeholder="Every Modern Home Deserves"
            />
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">📝 Main Content Section</h2>
        </div>
        <div className="content-card">
          <div className="form-group">
            <label>Title</label>
            <input 
              type="text" 
              value={contentSection.title} 
              onChange={(e) => setContentSection({ ...contentSection, title: e.target.value })} 
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea 
              value={contentSection.description} 
              onChange={(e) => setContentSection({ ...contentSection, description: e.target.value })} 
              rows="6" 
            />
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">✨ Decorative Units Details Section</h2>
          <span style={{ fontSize: '13px', color: '#7f8c8d' }}>Text on Left, Images on Right</span>
        </div>
        <div className="content-card">
          <div className="form-group">
            <label>Title</label>
            <input 
              type="text" 
              value={detailsSection.title} 
              onChange={(e) => setDetailsSection({ ...detailsSection, title: e.target.value })} 
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea 
              value={detailsSection.description} 
              onChange={(e) => setDetailsSection({ ...detailsSection, description: e.target.value })} 
              rows="5" 
            />
          </div>
          <div className="grid-2">
            <ImageUploader 
              currentImage={detailsSection.image1} 
              onImageUploaded={(url) => setDetailsSection({ ...detailsSection, image1: url })} 
              storagePath="decorativeunits/details/image1" 
              label="Left Image" 
              aspectRatio="3/4" 
            />
            <ImageUploader 
              currentImage={detailsSection.image2} 
              onImageUploaded={(url) => setDetailsSection({ ...detailsSection, image2: url })} 
              storagePath="decorativeunits/details/image2" 
              label="Right Image" 
              aspectRatio="3/4" 
            />
          </div>
          <div className="form-group">
            <label>Button Text</label>
            <input 
              type="text" 
              value={detailsSection.buttonText} 
              onChange={(e) => setDetailsSection({ ...detailsSection, buttonText: e.target.value })} 
            />
          </div>
        </div>
      </div>

      <div className="floating-save">
        <button onClick={handleSaveAll} className="save-btn-float" disabled={saving}>
          💾 {saving ? 'Saving...' : 'Save All Changes'}
        </button>
      </div>
    </div>
  )
}

export default DecorativeUnitsContentManager
