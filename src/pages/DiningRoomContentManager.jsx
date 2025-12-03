import { useState, useEffect } from 'react'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { ref, getDownloadURL } from 'firebase/storage'
import { db, storage } from '../firebase'
import ImageUploader from '../components/ImageUploader'
import './ContentManager.css'

function DiningRoomContentManager() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const [heroSection, setHeroSection] = useState({
    image: '',
    title: 'Customized Dining Room',
    subtitle: 'For Your Modern Lifestyle'
  })

  const [contentSection, setContentSection] = useState({
    title: 'Custom Made Dining Room',
    description: 'A custom-made dining room is thoughtfully designed to match your unique style and daily needs. From handcrafted dining tables to tailored storage and ambient lighting, every detail is personalized for comfort, elegance, and functionality. It creates a warm, inviting space that blends aesthetics with practicality—perfect for both everyday meals and special gatherings.'
  })

  const [diningRoomTypes, setDiningRoomTypes] = useState([
    {
      id: 'barcounter',
      title: 'BAR COUNTER',
      description: 'Bar Counter or Wall Mounted wine storage units are assembled as per the hall and only serves as a bar counter unit, but also acts as a multipurpose decorative unit too. Amid the bar counter units to be assembled anywhere in India from interio home designs.',
      image1: '',
      image2: '',
      buttonText: 'View more',
      layout: 'text-left'
    },
    {
      id: 'crockeryshelf',
      title: 'Crockery Shelf',
      description: 'A crockery shelf enables you to arrange your cooking items in a prestigious way. Dining rooms will be beautified when you have a customized crockery shelf in it. Choose from the wide range of crockery shelf designs from Interio.',
      image1: '',
      image2: '',
      buttonText: 'View more',
      layout: 'text-right'
    },
    {
      id: 'tablestorage',
      title: 'Dining Tables & Storage',
      description: 'Custom dining tables and storage solutions are crafted to perfectly fit your space and style. From elegant table designs to smart storage cabinets, every piece is made to enhance functionality and add a touch of sophistication to your dining area.',
      image1: '',
      image2: '',
      buttonText: 'View more',
      layout: 'text-left'
    },
    {
      id: 'diningtable',
      title: 'Dining Table',
      description: 'As the dining table is a prominent piece of furniture for the daily use of family members, its style and durability is a matter of concern for all. We makes suitable dining tables as part of home interior projects undertaken. Most modern styles can be integrated into the durable materials of laminated hardwood fiber board and glass. Ask for the available types of dining table or let us create something new for your house or flat.',
      image1: '',
      image2: '',
      buttonText: 'View more',
      layout: 'text-right'
    },
    {
      id: 'washcounter',
      title: 'Wash',
      description: 'A wash counter is an inevitable part of a dining room and when you can get it customized as per your needs and requirements it seems to be much more interesting. Make a wash counter unit that fits your space and keep your head straight while the guest arrives.',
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
      console.log('🔍 Loading Dining Room page content...')
      
      const docRef = doc(db, 'diningroom', 'content')
      const docSnap = await getDoc(docRef)

      if (docSnap.exists()) {
        const data = docSnap.data()
        console.log('✅ Loaded from Firestore')
        if (data.heroSection) setHeroSection(data.heroSection)
        if (data.contentSection) setContentSection(data.contentSection)
        if (data.diningRoomTypes) setDiningRoomTypes(data.diningRoomTypes)
      } else {
        console.log('ℹ️ Loading images from Storage...')
        
        const [heroImg, di2, di3, di4, di5, di6, di7, di8, di9, di10, di11] = await Promise.all([
          getImageUrl('diningroom/di1.png'),
          getImageUrl('diningroom/di2.png'),
          getImageUrl('diningroom/di3.png'),
          getImageUrl('diningroom/di4.png'),
          getImageUrl('diningroom/di5.png'),
          getImageUrl('diningroom/di6.png'),
          getImageUrl('diningroom/di7.png'),
          getImageUrl('diningroom/di8.png'),
          getImageUrl('diningroom/di9.png'),
          getImageUrl('diningroom/di10.png'),
          getImageUrl('diningroom/di11.png')
        ])
        
        setHeroSection(prev => ({ ...prev, image: heroImg }))
        
        setDiningRoomTypes([
          { ...diningRoomTypes[0], image1: di2, image2: di3 }, // Bar Counter
          { ...diningRoomTypes[1], image1: di4, image2: di5 }, // Crockery Shelf
          { ...diningRoomTypes[2], image1: di6, image2: di7 }, // Tables & Storage
          { ...diningRoomTypes[3], image1: di8, image2: di9 }, // Dining Table
          { ...diningRoomTypes[4], image1: di10, image2: di11 } // Wash Counter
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

  const updateDiningRoomType = (index, field, value) => {
    const updated = [...diningRoomTypes]
    updated[index] = { ...updated[index], [field]: value }
    setDiningRoomTypes(updated)
  }

  const handleSaveAll = async () => {
    try {
      setSaving(true)
      await setDoc(doc(db, 'diningroom', 'content'), {
        heroSection,
        contentSection,
        diningRoomTypes,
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
          <h1>Dining Room Page Content</h1>
          <p>Manage dining room designs page content</p>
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
            storagePath="diningroom/hero" 
            label="Hero Image" 
            aspectRatio="16/9" 
          />
          <div className="form-group">
            <label>Title (Orange Highlighted Text)</label>
            <input 
              type="text" 
              value={heroSection.title} 
              onChange={(e) => setHeroSection({ ...heroSection, title: e.target.value })} 
              placeholder="Customized Dining Room"
            />
          </div>
          <div className="form-group">
            <label>Subtitle</label>
            <input 
              type="text" 
              value={heroSection.subtitle} 
              onChange={(e) => setHeroSection({ ...heroSection, subtitle: e.target.value })} 
              placeholder="For Your Modern Lifestyle"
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

      {/* Bar Counter */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🍷 Bar Counter</h2>
          <span style={{ fontSize: '13px', color: '#7f8c8d' }}>Text on Left, Images on Right</span>
        </div>
        <div className="content-card">
          <div className="form-group">
            <label>Title</label>
            <input 
              type="text" 
              value={diningRoomTypes[0].title} 
              onChange={(e) => updateDiningRoomType(0, 'title', e.target.value)} 
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea 
              value={diningRoomTypes[0].description} 
              onChange={(e) => updateDiningRoomType(0, 'description', e.target.value)} 
              rows="4" 
            />
          </div>
          <div className="grid-2">
            <ImageUploader 
              currentImage={diningRoomTypes[0].image1} 
              onImageUploaded={(url) => updateDiningRoomType(0, 'image1', url)} 
              storagePath="diningroom/barcounter/image1" 
              label="Left Image" 
              aspectRatio="3/4" 
            />
            <ImageUploader 
              currentImage={diningRoomTypes[0].image2} 
              onImageUploaded={(url) => updateDiningRoomType(0, 'image2', url)} 
              storagePath="diningroom/barcounter/image2" 
              label="Right Image" 
              aspectRatio="3/4" 
            />
          </div>
          <div className="form-group">
            <label>Button Text</label>
            <input 
              type="text" 
              value={diningRoomTypes[0].buttonText} 
              onChange={(e) => updateDiningRoomType(0, 'buttonText', e.target.value)} 
            />
          </div>
        </div>
      </div>

      {/* Crockery Shelf */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🍽️ Crockery Shelf</h2>
          <span style={{ fontSize: '13px', color: '#7f8c8d' }}>Images on Left, Text on Right</span>
        </div>
        <div className="content-card">
          <div className="form-group">
            <label>Title</label>
            <input 
              type="text" 
              value={diningRoomTypes[1].title} 
              onChange={(e) => updateDiningRoomType(1, 'title', e.target.value)} 
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea 
              value={diningRoomTypes[1].description} 
              onChange={(e) => updateDiningRoomType(1, 'description', e.target.value)} 
              rows="4" 
            />
          </div>
          <div className="grid-2">
            <ImageUploader 
              currentImage={diningRoomTypes[1].image1} 
              onImageUploaded={(url) => updateDiningRoomType(1, 'image1', url)} 
              storagePath="diningroom/crockery/image1" 
              label="Left Image" 
              aspectRatio="3/4" 
            />
            <ImageUploader 
              currentImage={diningRoomTypes[1].image2} 
              onImageUploaded={(url) => updateDiningRoomType(1, 'image2', url)} 
              storagePath="diningroom/crockery/image2" 
              label="Right Image" 
              aspectRatio="3/4" 
            />
          </div>
          <div className="form-group">
            <label>Button Text</label>
            <input 
              type="text" 
              value={diningRoomTypes[1].buttonText} 
              onChange={(e) => updateDiningRoomType(1, 'buttonText', e.target.value)} 
            />
          </div>
        </div>
      </div>

      {/* Dining Tables & Storage */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🪑 Dining Tables & Storage</h2>
          <span style={{ fontSize: '13px', color: '#7f8c8d' }}>Text on Left, Images on Right</span>
        </div>
        <div className="content-card">
          <div className="form-group">
            <label>Title</label>
            <input 
              type="text" 
              value={diningRoomTypes[2].title} 
              onChange={(e) => updateDiningRoomType(2, 'title', e.target.value)} 
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea 
              value={diningRoomTypes[2].description} 
              onChange={(e) => updateDiningRoomType(2, 'description', e.target.value)} 
              rows="4" 
            />
          </div>
          <div className="grid-2">
            <ImageUploader 
              currentImage={diningRoomTypes[2].image1} 
              onImageUploaded={(url) => updateDiningRoomType(2, 'image1', url)} 
              storagePath="diningroom/tablestorage/image1" 
              label="Left Image" 
              aspectRatio="3/4" 
            />
            <ImageUploader 
              currentImage={diningRoomTypes[2].image2} 
              onImageUploaded={(url) => updateDiningRoomType(2, 'image2', url)} 
              storagePath="diningroom/tablestorage/image2" 
              label="Right Image" 
              aspectRatio="3/4" 
            />
          </div>
          <div className="form-group">
            <label>Button Text</label>
            <input 
              type="text" 
              value={diningRoomTypes[2].buttonText} 
              onChange={(e) => updateDiningRoomType(2, 'buttonText', e.target.value)} 
            />
          </div>
        </div>
      </div>

      {/* Dining Table */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🍽️ Dining Table</h2>
          <span style={{ fontSize: '13px', color: '#7f8c8d' }}>Images on Left, Text on Right</span>
        </div>
        <div className="content-card">
          <div className="form-group">
            <label>Title</label>
            <input 
              type="text" 
              value={diningRoomTypes[3].title} 
              onChange={(e) => updateDiningRoomType(3, 'title', e.target.value)} 
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea 
              value={diningRoomTypes[3].description} 
              onChange={(e) => updateDiningRoomType(3, 'description', e.target.value)} 
              rows="5" 
            />
          </div>
          <div className="grid-2">
            <ImageUploader 
              currentImage={diningRoomTypes[3].image1} 
              onImageUploaded={(url) => updateDiningRoomType(3, 'image1', url)} 
              storagePath="diningroom/diningtable/image1" 
              label="Left Image" 
              aspectRatio="3/4" 
            />
            <ImageUploader 
              currentImage={diningRoomTypes[3].image2} 
              onImageUploaded={(url) => updateDiningRoomType(3, 'image2', url)} 
              storagePath="diningroom/diningtable/image2" 
              label="Right Image" 
              aspectRatio="3/4" 
            />
          </div>
          <div className="form-group">
            <label>Button Text</label>
            <input 
              type="text" 
              value={diningRoomTypes[3].buttonText} 
              onChange={(e) => updateDiningRoomType(3, 'buttonText', e.target.value)} 
            />
          </div>
        </div>
      </div>

      {/* Wash Counter */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🚰 Wash Counter</h2>
          <span style={{ fontSize: '13px', color: '#7f8c8d' }}>Text on Left, Images on Right</span>
        </div>
        <div className="content-card">
          <div className="form-group">
            <label>Title</label>
            <input 
              type="text" 
              value={diningRoomTypes[4].title} 
              onChange={(e) => updateDiningRoomType(4, 'title', e.target.value)} 
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea 
              value={diningRoomTypes[4].description} 
              onChange={(e) => updateDiningRoomType(4, 'description', e.target.value)} 
              rows="4" 
            />
          </div>
          <div className="grid-2">
            <ImageUploader 
              currentImage={diningRoomTypes[4].image1} 
              onImageUploaded={(url) => updateDiningRoomType(4, 'image1', url)} 
              storagePath="diningroom/washcounter/image1" 
              label="Left Image" 
              aspectRatio="3/4" 
            />
            <ImageUploader 
              currentImage={diningRoomTypes[4].image2} 
              onImageUploaded={(url) => updateDiningRoomType(4, 'image2', url)} 
              storagePath="diningroom/washcounter/image2" 
              label="Right Image" 
              aspectRatio="3/4" 
            />
          </div>
          <div className="form-group">
            <label>Button Text</label>
            <input 
              type="text" 
              value={diningRoomTypes[4].buttonText} 
              onChange={(e) => updateDiningRoomType(4, 'buttonText', e.target.value)} 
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

export default DiningRoomContentManager
