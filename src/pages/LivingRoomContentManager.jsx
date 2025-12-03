import { useState, useEffect } from 'react'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { ref, getDownloadURL } from 'firebase/storage'
import { db, storage } from '../firebase'
import ImageUploader from '../components/ImageUploader'
import './ContentManager.css'

function LivingRoomContentManager() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const [heroSection, setHeroSection] = useState({
    image: '',
    title: 'Customized Living Room',
    subtitle: 'Your Modern Life Deserves'
  })

  const [contentSection, setContentSection] = useState({
    title: 'Custom made Living Room',
    description: 'A custom-made living room is designed around your lifestyle and home layout.Every detail is tailored—from furniture and finishes to colors and storage. The result is a unique space that feels perfectly yours.'
  })

  const [livingRoomTypes, setLivingRoomTypes] = useState([
    {
      id: 'bookshelves',
      title: 'Bookshelves',
      description: 'Bookshelves are the first love for a bibliophile. With our intelligent designs combined with the best quality materials and finish, your home is sure to be a head-turner. Our bookshelves are not just about storing books, they are designed to enhance the look of your living space and hold a variety of things such as decor items, souvenirs and even photo frames.',
      image1: '',
      image2: '',
      buttonText: 'View more',
      layout: 'text-left'
    },
    {
      id: 'centertable',
      title: 'Center Table',
      description: 'Centre table to be kept near the sofa set for a living room is designed and custom made by interior for flat owners in Bangalore. There are various designs and styles available on our web store to customize and customize it further to match the requirements and space limitations.',
      image1: '',
      image2: '',
      buttonText: 'View more',
      layout: 'text-right'
    },
    {
      id: 'sofas',
      title: 'Sofas',
      description: 'We can either make or buy a suitable sofa set for your living room as part of the interior works contract. Designers will recommend the options that would match the best with other parts of home interiors. Genuine leather, artificial leather and fabric styles of reputed brands are made available in our collection.',
      image1: '',
      image2: '',
      buttonText: 'View more',
      layout: 'text-left'
    },
    {
      id: 'lcd',
      title: 'LCD Display Unit',
      description: 'LCD Display Unit will be a centre of attraction in any living room when it is beautifully designed and made in theme matching the whole interior. It can be further extended as a storage space in addition to display of television, music system, video player etc.',
      image1: '',
      image2: '',
      buttonText: 'View more',
      layout: 'text-right'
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
      console.log('🔍 Loading Living Room page content...')
      
      const docRef = doc(db, 'livingroom', 'content')
      const docSnap = await getDoc(docRef)

      if (docSnap.exists()) {
        const data = docSnap.data()
        console.log('✅ Loaded from Firestore')
        if (data.heroSection) setHeroSection(data.heroSection)
        if (data.contentSection) setContentSection(data.contentSection)
        if (data.livingRoomTypes) setLivingRoomTypes(data.livingRoomTypes)
      } else {
        console.log('ℹ️ Loading images from Storage...')
        
        const [heroImg, li1, li2, li3, li4, li5, li6, li7, li8] = await Promise.all([
          getImageUrl('livingroom/li.png'),
          getImageUrl('livingroom/li1.png'),
          getImageUrl('livingroom/li2.png'),
          getImageUrl('livingroom/li3.png'),
          getImageUrl('livingroom/li4.png'),
          getImageUrl('livingroom/li5.png'),
          getImageUrl('livingroom/li6.png'),
          getImageUrl('livingroom/li7.png'),
          getImageUrl('livingroom/li8.png')
        ])
        
        setHeroSection(prev => ({ ...prev, image: heroImg }))
        
        setLivingRoomTypes([
          { ...livingRoomTypes[0], image1: li1, image2: li2 }, // Bookshelves
          { ...livingRoomTypes[1], image1: li3, image2: li4 }, // Center Table
          { ...livingRoomTypes[2], image1: li5, image2: li6 }, // Sofas
          { ...livingRoomTypes[3], image1: li7, image2: li8 }  // LCD Display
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

  const updateLivingRoomType = (index, field, value) => {
    const updated = [...livingRoomTypes]
    updated[index] = { ...updated[index], [field]: value }
    setLivingRoomTypes(updated)
  }

  const handleSaveAll = async () => {
    try {
      setSaving(true)
      await setDoc(doc(db, 'livingroom', 'content'), {
        heroSection,
        contentSection,
        livingRoomTypes,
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
          <h1>Living Room Page Content</h1>
          <p>Manage living room designs page content</p>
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
            storagePath="livingroom/hero" 
            label="Hero Image" 
            aspectRatio="16/9" 
          />
          <div className="form-group">
            <label>Title (Orange Highlighted Text)</label>
            <input 
              type="text" 
              value={heroSection.title} 
              onChange={(e) => setHeroSection({ ...heroSection, title: e.target.value })} 
              placeholder="Customized Living Room"
            />
          </div>
          <div className="form-group">
            <label>Subtitle (Orange Highlighted Text)</label>
            <input 
              type="text" 
              value={heroSection.subtitle} 
              onChange={(e) => setHeroSection({ ...heroSection, subtitle: e.target.value })} 
              placeholder="Your Modern Life Deserves"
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
              rows="3" 
            />
          </div>
        </div>
      </div>

      {/* Bookshelves */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">📚 Bookshelves</h2>
          <span style={{ fontSize: '13px', color: '#7f8c8d' }}>Text on Left, Images on Right</span>
        </div>
        <div className="content-card">
          <div className="form-group">
            <label>Title</label>
            <input 
              type="text" 
              value={livingRoomTypes[0].title} 
              onChange={(e) => updateLivingRoomType(0, 'title', e.target.value)} 
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea 
              value={livingRoomTypes[0].description} 
              onChange={(e) => updateLivingRoomType(0, 'description', e.target.value)} 
              rows="4" 
            />
          </div>
          <div className="grid-2">
            <ImageUploader 
              currentImage={livingRoomTypes[0].image1} 
              onImageUploaded={(url) => updateLivingRoomType(0, 'image1', url)} 
              storagePath="livingroom/bookshelves/image1" 
              label="Left Image" 
              aspectRatio="3/4" 
            />
            <ImageUploader 
              currentImage={livingRoomTypes[0].image2} 
              onImageUploaded={(url) => updateLivingRoomType(0, 'image2', url)} 
              storagePath="livingroom/bookshelves/image2" 
              label="Right Image" 
              aspectRatio="3/4" 
            />
          </div>
          <div className="form-group">
            <label>Button Text</label>
            <input 
              type="text" 
              value={livingRoomTypes[0].buttonText} 
              onChange={(e) => updateLivingRoomType(0, 'buttonText', e.target.value)} 
            />
          </div>
        </div>
      </div>

      {/* Center Table */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🪑 Center Table</h2>
          <span style={{ fontSize: '13px', color: '#7f8c8d' }}>Images on Left, Text on Right</span>
        </div>
        <div className="content-card">
          <div className="form-group">
            <label>Title</label>
            <input 
              type="text" 
              value={livingRoomTypes[1].title} 
              onChange={(e) => updateLivingRoomType(1, 'title', e.target.value)} 
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea 
              value={livingRoomTypes[1].description} 
              onChange={(e) => updateLivingRoomType(1, 'description', e.target.value)} 
              rows="4" 
            />
          </div>
          <div className="grid-2">
            <ImageUploader 
              currentImage={livingRoomTypes[1].image1} 
              onImageUploaded={(url) => updateLivingRoomType(1, 'image1', url)} 
              storagePath="livingroom/centertable/image1" 
              label="Left Image" 
              aspectRatio="3/4" 
            />
            <ImageUploader 
              currentImage={livingRoomTypes[1].image2} 
              onImageUploaded={(url) => updateLivingRoomType(1, 'image2', url)} 
              storagePath="livingroom/centertable/image2" 
              label="Right Image" 
              aspectRatio="3/4" 
            />
          </div>
          <div className="form-group">
            <label>Button Text</label>
            <input 
              type="text" 
              value={livingRoomTypes[1].buttonText} 
              onChange={(e) => updateLivingRoomType(1, 'buttonText', e.target.value)} 
            />
          </div>
        </div>
      </div>

      {/* Sofas */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🛋️ Sofas</h2>
          <span style={{ fontSize: '13px', color: '#7f8c8d' }}>Text on Left, Images on Right</span>
        </div>
        <div className="content-card">
          <div className="form-group">
            <label>Title</label>
            <input 
              type="text" 
              value={livingRoomTypes[2].title} 
              onChange={(e) => updateLivingRoomType(2, 'title', e.target.value)} 
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea 
              value={livingRoomTypes[2].description} 
              onChange={(e) => updateLivingRoomType(2, 'description', e.target.value)} 
              rows="4" 
            />
          </div>
          <div className="grid-2">
            <ImageUploader 
              currentImage={livingRoomTypes[2].image1} 
              onImageUploaded={(url) => updateLivingRoomType(2, 'image1', url)} 
              storagePath="livingroom/sofas/image1" 
              label="Left Image" 
              aspectRatio="3/4" 
            />
            <ImageUploader 
              currentImage={livingRoomTypes[2].image2} 
              onImageUploaded={(url) => updateLivingRoomType(2, 'image2', url)} 
              storagePath="livingroom/sofas/image2" 
              label="Right Image" 
              aspectRatio="3/4" 
            />
          </div>
          <div className="form-group">
            <label>Button Text</label>
            <input 
              type="text" 
              value={livingRoomTypes[2].buttonText} 
              onChange={(e) => updateLivingRoomType(2, 'buttonText', e.target.value)} 
            />
          </div>
        </div>
      </div>

      {/* LCD Display Unit */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">📺 LCD Display Unit</h2>
          <span style={{ fontSize: '13px', color: '#7f8c8d' }}>Images on Left, Text on Right</span>
        </div>
        <div className="content-card">
          <div className="form-group">
            <label>Title</label>
            <input 
              type="text" 
              value={livingRoomTypes[3].title} 
              onChange={(e) => updateLivingRoomType(3, 'title', e.target.value)} 
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea 
              value={livingRoomTypes[3].description} 
              onChange={(e) => updateLivingRoomType(3, 'description', e.target.value)} 
              rows="4" 
            />
          </div>
          <div className="grid-2">
            <ImageUploader 
              currentImage={livingRoomTypes[3].image1} 
              onImageUploaded={(url) => updateLivingRoomType(3, 'image1', url)} 
              storagePath="livingroom/lcd/image1" 
              label="Left Image" 
              aspectRatio="3/4" 
            />
            <ImageUploader 
              currentImage={livingRoomTypes[3].image2} 
              onImageUploaded={(url) => updateLivingRoomType(3, 'image2', url)} 
              storagePath="livingroom/lcd/image2" 
              label="Right Image" 
              aspectRatio="3/4" 
            />
          </div>
          <div className="form-group">
            <label>Button Text</label>
            <input 
              type="text" 
              value={livingRoomTypes[3].buttonText} 
              onChange={(e) => updateLivingRoomType(3, 'buttonText', e.target.value)} 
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

export default LivingRoomContentManager
