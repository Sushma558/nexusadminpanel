import { useState, useEffect } from 'react'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { ref, getDownloadURL } from 'firebase/storage'
import { db, storage } from '../firebase'
import ImageUploader from '../components/ImageUploader'
import './ContentManager.css'

function DeepCleaningContentManager() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const [heroSection, setHeroSection] = useState({
    image: '',
    title: 'Experience True Cleanliness\nProfessional Deep Cleaning\nServices',
    description: 'We make every corner truly clean, removing dust, dirt, and germs so you can enjoy a healthier, fresher space.'
  })

  const [servicesSection, setServicesSection] = useState({
    title: 'Trusted Cleaning Service On Your Door',
    subtitle: 'Nirvahanaa Nexus Pro brings professional, reliable, and eco-friendly cleaning to your home or office—hassle-free and convenient.'
  })

  const [cleaningServices, setCleaningServices] = useState([
    { id: 'service1', image: '', title: 'Home Cleaning' },
    { id: 'service2', image: '', title: 'Commercial cleaning Services' },
    { id: 'service3', image: '', title: 'Office Space Cleaning' },
    { id: 'service4', image: '', title: 'Carpet Cleaning' },
    { id: 'service5', image: '', title: 'Tank Cleaning' },
    { id: 'service6', image: '', title: 'Floor Cleaning' },
    { id: 'service7', image: '', title: 'Bathroom Cleaning' },
    { id: 'service8', image: '', title: 'Sofa Cleaning' },
    { id: 'service9', image: '', title: 'Empty Home Cleaning Services' },
    { id: 'service10', image: '', title: 'Balconey Cleaning services' },
    { id: 'service11', image: '', title: 'Window and Door Cleaning Services' },
    { id: 'service12', image: '', title: 'Best Refrigerator Cleaning' },
    { id: 'service13', image: '', title: 'Kitchen Cleaning' },
    { id: 'service14', image: '', title: 'Hotel Interior Cleaning' }
  ])

  const [ctaSection, setCtaSection] = useState({
    title: 'Ready For a Spotless Space?',
    description: 'Let us bring shine, freshness, and peace back into your environment.',
    buttonText: 'Book Now'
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
      console.log('🔍 Loading Deep Cleaning page content...')
      
      const docRef = doc(db, 'deepcleaning', 'content')
      const docSnap = await getDoc(docRef)

      if (docSnap.exists()) {
        const data = docSnap.data()
        console.log('✅ Loaded from Firestore')
        if (data.heroSection) setHeroSection(data.heroSection)
        if (data.servicesSection) setServicesSection(data.servicesSection)
        if (data.cleaningServices) setCleaningServices(data.cleaningServices)
        if (data.ctaSection) setCtaSection(data.ctaSection)
      } else {
        console.log('ℹ️ Loading images from Storage...')
        
        // Load all 15 images (dep1.png to dep15.png)
        const imagePromises = Array.from({ length: 15 }, (_, i) => 
          getImageUrl(`deepcleaning/dep${i + 1}.png`)
        )
        
        const images = await Promise.all(imagePromises)
        
        // Hero image is dep1
        setHeroSection(prev => ({ ...prev, image: images[0] }))
        
        // Service images are dep2 to dep15 (14 services)
        const updatedServices = cleaningServices.map((service, index) => ({
          ...service,
          image: images[index + 1] // dep2 to dep15
        }))
        setCleaningServices(updatedServices)
        
        console.log('✅ Images loaded! Click Save to store in Firestore.')
      }
    } catch (error) {
      console.error('❌ Error:', error)
      alert('Failed to load: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const updateService = (index, field, value) => {
    const updated = [...cleaningServices]
    updated[index] = { ...updated[index], [field]: value }
    setCleaningServices(updated)
  }

  const handleSaveAll = async () => {
    try {
      setSaving(true)
      await setDoc(doc(db, 'deepcleaning', 'content'), {
        heroSection,
        servicesSection,
        cleaningServices,
        ctaSection,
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
          <h1>Deep Cleaning Page Content</h1>
          <p>Manage deep cleaning services page content</p>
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
            storagePath="deepcleaning/hero" 
            label="Hero Background Image" 
            aspectRatio="16/9" 
          />
          <div className="form-group">
            <label>Title (use \n for line breaks)</label>
            <textarea 
              value={heroSection.title} 
              onChange={(e) => setHeroSection({ ...heroSection, title: e.target.value })} 
              rows="3"
              placeholder="Experience True Cleanliness\nProfessional Deep Cleaning\nServices"
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea 
              value={heroSection.description} 
              onChange={(e) => setHeroSection({ ...heroSection, description: e.target.value })} 
              rows="3" 
            />
          </div>
        </div>
      </div>

      {/* Services Header Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">📋 Services Section Header</h2>
        </div>
        <div className="content-card">
          <div className="form-group">
            <label>Main Title</label>
            <input 
              type="text" 
              value={servicesSection.title} 
              onChange={(e) => setServicesSection({ ...servicesSection, title: e.target.value })} 
            />
          </div>
          <div className="form-group">
            <label>Subtitle</label>
            <textarea 
              value={servicesSection.subtitle} 
              onChange={(e) => setServicesSection({ ...servicesSection, subtitle: e.target.value })} 
              rows="2" 
            />
          </div>
        </div>
      </div>

      {/* Cleaning Services - First Row (4 services) */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🧹 Cleaning Services - Row 1</h2>
        </div>
        <div className="grid-4">
          {cleaningServices.slice(0, 4).map((service, index) => (
            <div key={service.id} className="content-card">
              <h3>{service.title}</h3>
              <ImageUploader 
                currentImage={service.image} 
                onImageUploaded={(url) => updateService(index, 'image', url)} 
                storagePath={`deepcleaning/services/service${index + 1}`} 
                label="Service Image" 
                aspectRatio="1/1" 
              />
              <div className="form-group">
                <label>Title</label>
                <input 
                  type="text" 
                  value={service.title} 
                  onChange={(e) => updateService(index, 'title', e.target.value)} 
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cleaning Services - Second Row (4 services) */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🧹 Cleaning Services - Row 2</h2>
        </div>
        <div className="grid-4">
          {cleaningServices.slice(4, 8).map((service, index) => (
            <div key={service.id} className="content-card">
              <h3>{service.title}</h3>
              <ImageUploader 
                currentImage={service.image} 
                onImageUploaded={(url) => updateService(index + 4, 'image', url)} 
                storagePath={`deepcleaning/services/service${index + 5}`} 
                label="Service Image" 
                aspectRatio="1/1" 
              />
              <div className="form-group">
                <label>Title</label>
                <input 
                  type="text" 
                  value={service.title} 
                  onChange={(e) => updateService(index + 4, 'title', e.target.value)} 
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cleaning Services - Third Row (4 services) */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🧹 Cleaning Services - Row 3</h2>
        </div>
        <div className="grid-4">
          {cleaningServices.slice(8, 12).map((service, index) => (
            <div key={service.id} className="content-card">
              <h3>{service.title}</h3>
              <ImageUploader 
                currentImage={service.image} 
                onImageUploaded={(url) => updateService(index + 8, 'image', url)} 
                storagePath={`deepcleaning/services/service${index + 9}`} 
                label="Service Image" 
                aspectRatio="1/1" 
              />
              <div className="form-group">
                <label>Title</label>
                <input 
                  type="text" 
                  value={service.title} 
                  onChange={(e) => updateService(index + 8, 'title', e.target.value)} 
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cleaning Services - Fourth Row (2 services) */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🧹 Cleaning Services - Row 4</h2>
        </div>
        <div className="grid-4">
          {cleaningServices.slice(12, 14).map((service, index) => (
            <div key={service.id} className="content-card">
              <h3>{service.title}</h3>
              <ImageUploader 
                currentImage={service.image} 
                onImageUploaded={(url) => updateService(index + 12, 'image', url)} 
                storagePath={`deepcleaning/services/service${index + 13}`} 
                label="Service Image" 
                aspectRatio="1/1" 
              />
              <div className="form-group">
                <label>Title</label>
                <input 
                  type="text" 
                  value={service.title} 
                  onChange={(e) => updateService(index + 12, 'title', e.target.value)} 
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">📢 Call to Action Section</h2>
        </div>
        <div className="content-card">
          <div className="form-group">
            <label>Title</label>
            <input 
              type="text" 
              value={ctaSection.title} 
              onChange={(e) => setCtaSection({ ...ctaSection, title: e.target.value })} 
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea 
              value={ctaSection.description} 
              onChange={(e) => setCtaSection({ ...ctaSection, description: e.target.value })} 
              rows="2" 
            />
          </div>
          <div className="form-group">
            <label>Button Text</label>
            <input 
              type="text" 
              value={ctaSection.buttonText} 
              onChange={(e) => setCtaSection({ ...ctaSection, buttonText: e.target.value })} 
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

export default DeepCleaningContentManager
