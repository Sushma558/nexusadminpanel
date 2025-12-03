import { useState, useEffect } from 'react'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { ref, getDownloadURL } from 'firebase/storage'
import { db, storage } from '../firebase'
import ImageUploader from '../components/ImageUploader'
import './ContentManager.css'

function BedroomContentManager() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const [heroSection, setHeroSection] = useState({
    image: '',
    title: 'Customized Bedroom',
    subtitle: 'For Your Dream Home'
  })

  const [contentSection, setContentSection] = useState({
    title: 'Custom made Bedroom',
    description: 'A custom-made bedroom is tailored to your personal taste, lifestyle, and space requirements. From bespoke wardrobes and uniquely designed beds to personalized lighting and decor, every element is crafted to reflect your individuality. It combines functionality with style, offering a one-of-a-kind sanctuary that perfectly suits your needs and enhances comfort and elegance.'
  })

  const [bedroomTypes, setBedroomTypes] = useState([
    {
      id: 'bed',
      title: 'Bed',
      description: 'Relax with custom-made ideas of cots from interio. Bedroom beauty depends mainly on how the cot is built and arranged, supported by frames, and side tables. Choose from the wide range of styles and colour options available in your desired design. A neat storage, peace of mind style and comfort can be expected when it designed as required. Cot, grey, unider, milky, cloe, giraffen, Eorzea vic are some of the cot samples to select the model that we can follow either in king or Queen Sizes.',
      image1: '',
      image2: '',
      buttonText: 'View more',
      layout: 'text-left'
    },
    {
      id: 'dressing',
      title: 'Dressing Units',
      description: 'Dressing units are an essential part of the bedroom interior, it often comes integrated into the wardrobes. Interio offers you the choice to build as per your requirements in custom style and measurements. Customers can get the dressing table as per your requirements anywhere in India as part of your bedroom interior.',
      image1: '',
      image2: '',
      buttonText: 'View more',
      layout: 'text-right'
    },
    {
      id: 'wardrobe',
      title: 'Wardrobe',
      description: 'Classy and trendy wardrobes transform a bedroom in addition to give ample storage facilities. Where it fits better and what should be the size is often a matter to be discussed with a designer and decide. Next is the choice of color and finish to match with the theme of the bedroom. Below are some of the samples of wardrobes we have done.',
      image1: '',
      image2: '',
      buttonText: 'View more',
      layout: 'text-left'
    }
  ])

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
      console.log('🔍 Loading Bedroom page content...')
      
      const docRef = doc(db, 'bedroom', 'content')
      const docSnap = await getDoc(docRef)

      if (docSnap.exists()) {
        const data = docSnap.data()
        console.log('✅ Loaded from Firestore')
        if (data.heroSection) setHeroSection(data.heroSection)
        if (data.contentSection) setContentSection(data.contentSection)
        if (data.bedroomTypes) setBedroomTypes(data.bedroomTypes)
      } else {
        console.log('ℹ️ Loading images from Storage...')
        
        const [heroImg, b2, b3, b4, b5, b6, b7] = await Promise.all([
          getImageUrl('bedroom/b1.png'),
          getImageUrl('bedroom/b2.png'),
          getImageUrl('bedroom/b3.png'),
          getImageUrl('bedroom/b4.png'),
          getImageUrl('bedroom/b5.png'),
          getImageUrl('bedroom/b6.png'),
          getImageUrl('bedroom/b7.png')
        ])
        
        setHeroSection(prev => ({ ...prev, image: heroImg }))
        
        setBedroomTypes([
          { ...bedroomTypes[0], image1: b2, image2: b3 }, // Bed
          { ...bedroomTypes[1], image1: b4, image2: b5 }, // Dressing Units
          { ...bedroomTypes[2], image1: b6, image2: b7 }  // Wardrobe
        ])
        
        console.log('✅ Images loaded! Click Save to store in Firestore.')
      }
    } catch (error) {
      console.error('❌ Error:', error)
      alert('Failed to load: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const updateBedroomType = (index, field, value) => {
    const updated = [...bedroomTypes]
    updated[index] = { ...updated[index], [field]: value }
    setBedroomTypes(updated)
  }

  const handleSaveAll = async () => {
    try {
      setSaving(true)
      await setDoc(doc(db, 'bedroom', 'content'), {
        heroSection,
        contentSection,
        bedroomTypes,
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
          <h1>Bedroom Page Content</h1>
          <p>Manage bedroom designs page content</p>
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
            storagePath="bedroom/hero" 
            label="Hero Image" 
            aspectRatio="16/9" 
          />
          <div className="form-group">
            <label>Title (Orange Highlighted Text)</label>
            <input 
              type="text" 
              value={heroSection.title} 
              onChange={(e) => setHeroSection({ ...heroSection, title: e.target.value })} 
              placeholder="Customized Bedroom"
            />
          </div>
          <div className="form-group">
            <label>Subtitle</label>
            <input 
              type="text" 
              value={heroSection.subtitle} 
              onChange={(e) => setHeroSection({ ...heroSection, subtitle: e.target.value })} 
              placeholder="For Your Dream Home"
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
              rows="4" 
            />
          </div>
        </div>
      </div>

      {/* Bed Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🛏️ Bed</h2>
          <span style={{ fontSize: '13px', color: '#7f8c8d' }}>Text on Left, Images on Right</span>
        </div>
        <div className="content-card">
          <div className="form-group">
            <label>Title</label>
            <input 
              type="text" 
              value={bedroomTypes[0].title} 
              onChange={(e) => updateBedroomType(0, 'title', e.target.value)} 
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea 
              value={bedroomTypes[0].description} 
              onChange={(e) => updateBedroomType(0, 'description', e.target.value)} 
              rows="5" 
            />
          </div>
          <div className="grid-2">
            <ImageUploader 
              currentImage={bedroomTypes[0].image1} 
              onImageUploaded={(url) => updateBedroomType(0, 'image1', url)} 
              storagePath="bedroom/bed/image1" 
              label="Left Image" 
              aspectRatio="3/4" 
            />
            <ImageUploader 
              currentImage={bedroomTypes[0].image2} 
              onImageUploaded={(url) => updateBedroomType(0, 'image2', url)} 
              storagePath="bedroom/bed/image2" 
              label="Right Image" 
              aspectRatio="3/4" 
            />
          </div>
          <div className="form-group">
            <label>Button Text</label>
            <input 
              type="text" 
              value={bedroomTypes[0].buttonText} 
              onChange={(e) => updateBedroomType(0, 'buttonText', e.target.value)} 
            />
          </div>
        </div>
      </div>

      {/* Dressing Units Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">💄 Dressing Units</h2>
          <span style={{ fontSize: '13px', color: '#7f8c8d' }}>Images on Left, Text on Right</span>
        </div>
        <div className="content-card">
          <div className="form-group">
            <label>Title</label>
            <input 
              type="text" 
              value={bedroomTypes[1].title} 
              onChange={(e) => updateBedroomType(1, 'title', e.target.value)} 
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea 
              value={bedroomTypes[1].description} 
              onChange={(e) => updateBedroomType(1, 'description', e.target.value)} 
              rows="4" 
            />
          </div>
          <div className="grid-2">
            <ImageUploader 
              currentImage={bedroomTypes[1].image1} 
              onImageUploaded={(url) => updateBedroomType(1, 'image1', url)} 
              storagePath="bedroom/dressing/image1" 
              label="Left Image" 
              aspectRatio="3/4" 
            />
            <ImageUploader 
              currentImage={bedroomTypes[1].image2} 
              onImageUploaded={(url) => updateBedroomType(1, 'image2', url)} 
              storagePath="bedroom/dressing/image2" 
              label="Right Image" 
              aspectRatio="3/4" 
            />
          </div>
          <div className="form-group">
            <label>Button Text</label>
            <input 
              type="text" 
              value={bedroomTypes[1].buttonText} 
              onChange={(e) => updateBedroomType(1, 'buttonText', e.target.value)} 
            />
          </div>
        </div>
      </div>

      {/* Wardrobe Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🚪 Wardrobe</h2>
          <span style={{ fontSize: '13px', color: '#7f8c8d' }}>Text on Left, Images on Right</span>
        </div>
        <div className="content-card">
          <div className="form-group">
            <label>Title</label>
            <input 
              type="text" 
              value={bedroomTypes[2].title} 
              onChange={(e) => updateBedroomType(2, 'title', e.target.value)} 
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea 
              value={bedroomTypes[2].description} 
              onChange={(e) => updateBedroomType(2, 'description', e.target.value)} 
              rows="4" 
            />
          </div>
          <div className="grid-2">
            <ImageUploader 
              currentImage={bedroomTypes[2].image1} 
              onImageUploaded={(url) => updateBedroomType(2, 'image1', url)} 
              storagePath="bedroom/wardrobe/image1" 
              label="Left Image" 
              aspectRatio="3/4" 
            />
            <ImageUploader 
              currentImage={bedroomTypes[2].image2} 
              onImageUploaded={(url) => updateBedroomType(2, 'image2', url)} 
              storagePath="bedroom/wardrobe/image2" 
              label="Right Image" 
              aspectRatio="3/4" 
            />
          </div>
          <div className="form-group">
            <label>Button Text</label>
            <input 
              type="text" 
              value={bedroomTypes[2].buttonText} 
              onChange={(e) => updateBedroomType(2, 'buttonText', e.target.value)} 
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

export default BedroomContentManager
