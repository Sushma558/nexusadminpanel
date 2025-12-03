import { useState, useEffect } from 'react'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { ref, getDownloadURL } from 'firebase/storage'
import { db, storage } from '../firebase'
import ImageUploader from '../components/ImageUploader'
import './ContentManager.css'

function KidsRoomContentManager() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const [heroSection, setHeroSection] = useState({
    image: '',
    title: 'Customized Kids Room',
    subtitle: 'Your Little Ones Will Love'
  })

  const [contentSection, setContentSection] = useState({
    title: 'CUSTOM MADE KIDS ROOM',
    description: 'Most important people of any house – kids, deserve the best place to sleep, play, and grow. The Colour scheme of a kid\'s room, furniture, and other provisions make it attractive. Cots, Wardrobe-Cum- Study Unit, Stand-alone Study unit, etc. can be made as per client\'s choice. Wallpapers and decorative paints play a pivotal role in the transformation of the children\'s rooms. As part of home furnishing, the client can just ask the designer to provide the best suitable options. Below are just some samples of children\'s bedroom furniture.'
  })

  const [kidsRoomTypes, setKidsRoomTypes] = useState([
    {
      id: 'bed',
      title: 'Bed',
      description: 'Kid\'s room should be attractive in all aspects. Kids love their bed and its comfort a lot. Make a fabulous cot for the children. Customize it in your desires and make it lovable. Various options of Children\'s Bed Rooms designed with parents in mind are shown here. Choose from Kids Single Beds, Bunk Beds and Storage Beds. With convenience in design and function, these cots provide a relaxing sleep for the kids.',
      image1: '',
      image2: '',
      buttonText: 'View more',
      layout: 'text-left'
    },
    {
      id: 'study',
      title: 'Study Unit',
      description: 'Give the best to your children a peaceful space to study and progress. Let we design the study unit and include it in other home interior furnishing works. More than just a table and chair makes it happily his or her room in matching themes. Book shelves, reading tables and study units can be selected from the wide range of design collections.',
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
      console.log('🔍 Loading Kids Room page content...')
      
      const docRef = doc(db, 'kidsroom', 'content')
      const docSnap = await getDoc(docRef)

      if (docSnap.exists()) {
        const data = docSnap.data()
        console.log('✅ Loaded from Firestore')
        if (data.heroSection) setHeroSection(data.heroSection)
        if (data.contentSection) setContentSection(data.contentSection)
        if (data.kidsRoomTypes) setKidsRoomTypes(data.kidsRoomTypes)
      } else {
        console.log('ℹ️ Loading images from Storage...')
        
        const [heroImg, ki2, ki3, ki4, ki5] = await Promise.all([
          getImageUrl('kidsroom/ki1.png'),
          getImageUrl('kidsroom/ki2.png'),
          getImageUrl('kidsroom/ki3.png'),
          getImageUrl('kidsroom/ki4.png'),
          getImageUrl('kidsroom/ki5.png')
        ])
        
        setHeroSection(prev => ({ ...prev, image: heroImg }))
        
        setKidsRoomTypes([
          { ...kidsRoomTypes[0], image1: ki2, image2: ki3 }, // Bed
          { ...kidsRoomTypes[1], image1: ki4, image2: ki5 }  // Study Unit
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

  const updateKidsRoomType = (index, field, value) => {
    const updated = [...kidsRoomTypes]
    updated[index] = { ...updated[index], [field]: value }
    setKidsRoomTypes(updated)
  }

  const handleSaveAll = async () => {
    try {
      setSaving(true)
      await setDoc(doc(db, 'kidsroom', 'content'), {
        heroSection,
        contentSection,
        kidsRoomTypes,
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
          <h1>Kids Room Page Content</h1>
          <p>Manage kids room designs page content</p>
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
            storagePath="kidsroom/hero" 
            label="Hero Image" 
            aspectRatio="16/9" 
          />
          <div className="form-group">
            <label>Title (Orange Highlighted Text)</label>
            <input 
              type="text" 
              value={heroSection.title} 
              onChange={(e) => setHeroSection({ ...heroSection, title: e.target.value })} 
              placeholder="Customized Kids Room"
            />
          </div>
          <div className="form-group">
            <label>Subtitle (Orange Highlighted Text)</label>
            <input 
              type="text" 
              value={heroSection.subtitle} 
              onChange={(e) => setHeroSection({ ...heroSection, subtitle: e.target.value })} 
              placeholder="Your Little Ones Will Love"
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
              rows="5" 
            />
          </div>
        </div>
      </div>

      {/* Bed Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🛏️ Bed Section</h2>
          <span style={{ fontSize: '13px', color: '#7f8c8d' }}>Text on Left, Images on Right</span>
        </div>
        <div className="content-card">
          <div className="form-group">
            <label>Title</label>
            <input 
              type="text" 
              value={kidsRoomTypes[0].title} 
              onChange={(e) => updateKidsRoomType(0, 'title', e.target.value)} 
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea 
              value={kidsRoomTypes[0].description} 
              onChange={(e) => updateKidsRoomType(0, 'description', e.target.value)} 
              rows="5" 
            />
          </div>
          <div className="grid-2">
            <ImageUploader 
              currentImage={kidsRoomTypes[0].image1} 
              onImageUploaded={(url) => updateKidsRoomType(0, 'image1', url)} 
              storagePath="kidsroom/bed/image1" 
              label="Left Image" 
              aspectRatio="3/4" 
            />
            <ImageUploader 
              currentImage={kidsRoomTypes[0].image2} 
              onImageUploaded={(url) => updateKidsRoomType(0, 'image2', url)} 
              storagePath="kidsroom/bed/image2" 
              label="Right Image" 
              aspectRatio="3/4" 
            />
          </div>
          <div className="form-group">
            <label>Button Text</label>
            <input 
              type="text" 
              value={kidsRoomTypes[0].buttonText} 
              onChange={(e) => updateKidsRoomType(0, 'buttonText', e.target.value)} 
            />
          </div>
        </div>
      </div>

      {/* Study Unit Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">📚 Study Unit Section</h2>
          <span style={{ fontSize: '13px', color: '#7f8c8d' }}>Images on Left, Text on Right</span>
        </div>
        <div className="content-card">
          <div className="form-group">
            <label>Title</label>
            <input 
              type="text" 
              value={kidsRoomTypes[1].title} 
              onChange={(e) => updateKidsRoomType(1, 'title', e.target.value)} 
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea 
              value={kidsRoomTypes[1].description} 
              onChange={(e) => updateKidsRoomType(1, 'description', e.target.value)} 
              rows="4" 
            />
          </div>
          <div className="grid-2">
            <ImageUploader 
              currentImage={kidsRoomTypes[1].image1} 
              onImageUploaded={(url) => updateKidsRoomType(1, 'image1', url)} 
              storagePath="kidsroom/study/image1" 
              label="Left Image" 
              aspectRatio="3/4" 
            />
            <ImageUploader 
              currentImage={kidsRoomTypes[1].image2} 
              onImageUploaded={(url) => updateKidsRoomType(1, 'image2', url)} 
              storagePath="kidsroom/study/image2" 
              label="Right Image" 
              aspectRatio="3/4" 
            />
          </div>
          <div className="form-group">
            <label>Button Text</label>
            <input 
              type="text" 
              value={kidsRoomTypes[1].buttonText} 
              onChange={(e) => updateKidsRoomType(1, 'buttonText', e.target.value)} 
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

export default KidsRoomContentManager
