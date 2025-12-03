import { useState, useEffect } from 'react'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { ref, getDownloadURL } from 'firebase/storage'
import { db, storage } from '../firebase'
import ImageUploader from '../components/ImageUploader'
import './ContentManager.css'

function ServicesContentManager() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const [heroSection, setHeroSection] = useState({
    image: '',
    title: 'OUR COMPREHENSIVE SERVICES',
    description: 'Nirvahanaa Nexus Pro is a one-stop professional hub offering Commercial and Residential Interior Design, Deep Cleaning Services, and Office Space Rental Solutions across Bangalore. We believe every space has a purpose and personality — our mission is to bring that to life with innovation, functionality, and style.'
  })

  const [serviceCards, setServiceCards] = useState([
    {
      id: 'card1',
      image: '',
      title: 'Crafting Your Dream Home',
      features: ['Space planning', 'Lighting design', 'Color & materials', '3D interior views']
    },
    {
      id: 'card2',
      image: '',
      title: 'Designing Productive Workplaces',
      features: ['Efficient space planning', 'Ergonomic layouts', 'Smart lighting & ventilation', 'Collaborative & private zones']
    }
  ])

  const [officeSpaceSection, setOfficeSpaceSection] = useState({
    title: 'Office Space Rental',
    description: 'Experience professional office environments where every detail, from layout to amenities, is crafted to enhance comfort, efficiency, and success.',
    image: '',
    overlayTitle: 'Flexible Office Spaces, Prime Locations',
    icon1: '',
    icon2: '',
    icon3: '',
    buttonText: 'Find Your Perfect Office Space'
  })

  const [deepCleaningSection, setDeepCleaningSection] = useState({
    title: 'Professional Deep Cleaning',
    description: 'Every surface, every corner, cleaned to perfection with professional expertise.'
  })

  const [cleaningCards, setCleaningCards] = useState([
    { id: 'cleaning1', image: '', title: 'Home Deep Cleaning', description: 'Floors, walls, windows, furniture, and appliances are scrubbed, sanitized, and polished.' },
    { id: 'cleaning2', image: '', title: 'Commercial Deep Cleaning', description: 'Free from dirt, dust, stains, germs, and impurities, leaving surfaces and spaces fresh, hygienic, and safe to use.' },
    { id: 'cleaning3', image: '', title: 'Specialized Cleaning & More', description: 'Specialized cleaning for sofas, carpets, mattresses, curtains, and kitchens.' }
  ])

  const [transformSection, setTransformSection] = useState({
    title: 'Ready To Transform Your Space',
    description: 'From planning to execution, we ensure every detail enhances comfort, style, and efficiency. Our designs are tailored to reflect your personality, optimize every inch of space, and create environments that truly inspire.',
    buttonText: 'Schedule Your Free Consultancy'
  })

  useEffect(() => {
    loadContent()
  }, [])

  const getImageUrl = async (storagePath) => {
    try {
      const imageRef = ref(storage, storagePath)
      const url = await getDownloadURL(imageRef)
      console.log(`✅ Loaded: ${storagePath}`)
      return url
    } catch (error) {
      console.warn(`⚠️ Failed to load ${storagePath}:`, error.code)
      return ''
    }
  }

  const loadContent = async () => {
    try {
      setLoading(true)
      console.log('🔍 Loading Services page content...')
      
      const docRef = doc(db, 'services', 'content')
      const docSnap = await getDoc(docRef)

      if (docSnap.exists()) {
        const data = docSnap.data()
        console.log('✅ Loaded from Firestore')
        if (data.heroSection) setHeroSection(data.heroSection)
        if (data.serviceCards) setServiceCards(data.serviceCards)
        if (data.officeSpaceSection) setOfficeSpaceSection(data.officeSpaceSection)
        if (data.deepCleaningSection) setDeepCleaningSection(data.deepCleaningSection)
        if (data.cleaningCards) setCleaningCards(data.cleaningCards)
        if (data.transformSection) setTransformSection(data.transformSection)
      } else {
        console.log('ℹ️ No Firestore content. Starting with empty images and fields.')
      }
    } catch (error) {
      console.error('❌ Error:', error)
      alert('Failed to load: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const updateServiceCard = (index, field, value) => {
    const updated = [...serviceCards]
    updated[index] = { ...updated[index], [field]: value }
    setServiceCards(updated)
  }

  const updateServiceCardFeature = (cardIndex, featureIndex, value) => {
    const updated = [...serviceCards]
    updated[cardIndex].features[featureIndex] = value
    setServiceCards(updated)
  }

  const updateCleaningCard = (index, field, value) => {
    const updated = [...cleaningCards]
    updated[index] = { ...updated[index], [field]: value }
    setCleaningCards(updated)
  }

  const handleReloadFromStorage = async () => {
    if (!window.confirm('This will reload all images from Firebase Storage. Continue?')) {
      return
    }
    
    try {
      setLoading(true)
      console.log('🔄 Reloading images from Storage...')
      
      const [heroImage, card1Image, card2Image, officeImage, icon1, icon2, icon3, cleaning1, cleaning2, cleaning3] = await Promise.all([
        getImageUrl('services/se1.png'),
        getImageUrl('services/se2.png'),
        getImageUrl('services/se3.png'),
        getImageUrl('services/se4.png'),
        getImageUrl('services/iconse1.png'),
        getImageUrl('services/iconse2.png'),
        getImageUrl('services/iconse3.png'),
        getImageUrl('services/se5.png'),
        getImageUrl('services/se6.png'),
        getImageUrl('services/se7.png')
      ])
      
      setHeroSection(prev => ({ ...prev, image: heroImage }))
      setServiceCards([
        { ...serviceCards[0], image: card1Image },
        { ...serviceCards[1], image: card2Image }
      ])
      setOfficeSpaceSection(prev => ({ ...prev, image: officeImage, icon1, icon2, icon3 }))
      setCleaningCards([
        { ...cleaningCards[0], image: cleaning1 },
        { ...cleaningCards[1], image: cleaning2 },
        { ...cleaningCards[2], image: cleaning3 }
      ])
      
      console.log('✅ Images reloaded! Click "Save All Changes" to store in Firestore.')
      alert('✅ Images reloaded from Storage! Click "Save All Changes" to save.')
    } catch (error) {
      console.error('❌ Error:', error)
      alert('Failed to reload: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSaveAll = async () => {
    try {
      setSaving(true)
      await setDoc(doc(db, 'services', 'content'), {
        heroSection,
        serviceCards,
        officeSpaceSection,
        deepCleaningSection,
        cleaningCards,
        transformSection,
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
          <h1>Services Page Content</h1>
          <p>Manage all services page sections</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button 
            onClick={handleReloadFromStorage} 
            className="reload-btn"
            disabled={loading || saving}
            title="Reload all images from Firebase Storage"
          >
            🔄 Reload Images
          </button>
          <button onClick={handleSaveAll} className="save-btn-primary" disabled={saving}>
            {saving ? 'Saving...' : '💾 Save All Changes'}
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🎯 Hero Section</h2>
        </div>
        <div className="content-card">
          <ImageUploader currentImage={heroSection.image} onImageUploaded={(url) => setHeroSection({ ...heroSection, image: url })} storagePath="services/hero" label="Hero Image" aspectRatio="4/3" />
          <div className="form-group">
            <label>Title</label>
            <input type="text" value={heroSection.title} onChange={(e) => setHeroSection({ ...heroSection, title: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea value={heroSection.description} onChange={(e) => setHeroSection({ ...heroSection, description: e.target.value })} rows="4" />
          </div>
        </div>
      </div>

      {/* Service Cards */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🛠️ Service Cards</h2>
        </div>
        <div className="grid-2">
          {serviceCards.map((card, index) => (
            <div key={card.id} className="content-card">
              <h3>Card {index + 1}</h3>
              <ImageUploader currentImage={card.image} onImageUploaded={(url) => updateServiceCard(index, 'image', url)} storagePath={`services/cards/card${index + 1}`} label="Image" aspectRatio="4/3" />
              <div className="form-group">
                <label>Title</label>
                <input type="text" value={card.title} onChange={(e) => updateServiceCard(index, 'title', e.target.value)} />
              </div>
              <div className="form-group">
                <label>Features</label>
                {card.features.map((feature, fIndex) => (
                  <input key={fIndex} type="text" value={feature} onChange={(e) => updateServiceCardFeature(index, fIndex, e.target.value)} style={{ marginBottom: '8px' }} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Office Space */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🏢 Office Space Section</h2>
        </div>
        <div className="content-card">
          <ImageUploader currentImage={officeSpaceSection.image} onImageUploaded={(url) => setOfficeSpaceSection({ ...officeSpaceSection, image: url })} storagePath="services/office" label="Office Image" aspectRatio="16/9" />
          <div className="form-group">
            <label>Title</label>
            <input type="text" value={officeSpaceSection.title} onChange={(e) => setOfficeSpaceSection({ ...officeSpaceSection, title: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea value={officeSpaceSection.description} onChange={(e) => setOfficeSpaceSection({ ...officeSpaceSection, description: e.target.value })} rows="3" />
          </div>
          <div className="form-group">
            <label>Overlay Title</label>
            <input type="text" value={officeSpaceSection.overlayTitle} onChange={(e) => setOfficeSpaceSection({ ...officeSpaceSection, overlayTitle: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Button Text</label>
            <input type="text" value={officeSpaceSection.buttonText} onChange={(e) => setOfficeSpaceSection({ ...officeSpaceSection, buttonText: e.target.value })} />
          </div>
          <h4 style={{ marginTop: '20px', marginBottom: '12px' }}>Icons</h4>
          <div className="grid-3">
            <ImageUploader currentImage={officeSpaceSection.icon1} onImageUploaded={(url) => setOfficeSpaceSection({ ...officeSpaceSection, icon1: url })} storagePath="services/icons/icon1" label="Icon 1" aspectRatio="1/1" />
            <ImageUploader currentImage={officeSpaceSection.icon2} onImageUploaded={(url) => setOfficeSpaceSection({ ...officeSpaceSection, icon2: url })} storagePath="services/icons/icon2" label="Icon 2" aspectRatio="1/1" />
            <ImageUploader currentImage={officeSpaceSection.icon3} onImageUploaded={(url) => setOfficeSpaceSection({ ...officeSpaceSection, icon3: url })} storagePath="services/icons/icon3" label="Icon 3" aspectRatio="1/1" />
          </div>
        </div>
      </div>

      {/* Deep Cleaning */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🧹 Deep Cleaning Section</h2>
        </div>
        <div className="content-card">
          <div className="form-group">
            <label>Title</label>
            <input type="text" value={deepCleaningSection.title} onChange={(e) => setDeepCleaningSection({ ...deepCleaningSection, title: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea value={deepCleaningSection.description} onChange={(e) => setDeepCleaningSection({ ...deepCleaningSection, description: e.target.value })} rows="2" />
          </div>
        </div>
        <div className="grid-3">
          {cleaningCards.map((card, index) => (
            <div key={card.id} className="content-card">
              <h4>Card {index + 1}</h4>
              <ImageUploader currentImage={card.image} onImageUploaded={(url) => updateCleaningCard(index, 'image', url)} storagePath={`services/cleaning/card${index + 1}`} label="Image" aspectRatio="4/3" />
              <div className="form-group">
                <label>Title</label>
                <input type="text" value={card.title} onChange={(e) => updateCleaningCard(index, 'title', e.target.value)} />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea value={card.description} onChange={(e) => updateCleaningCard(index, 'description', e.target.value)} rows="3" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Transform Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">✨ Transform Space Section</h2>
        </div>
        <div className="content-card">
          <div className="form-group">
            <label>Title</label>
            <input type="text" value={transformSection.title} onChange={(e) => setTransformSection({ ...transformSection, title: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea value={transformSection.description} onChange={(e) => setTransformSection({ ...transformSection, description: e.target.value })} rows="3" />
          </div>
          <div className="form-group">
            <label>Button Text</label>
            <input type="text" value={transformSection.buttonText} onChange={(e) => setTransformSection({ ...transformSection, buttonText: e.target.value })} />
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

export default ServicesContentManager
