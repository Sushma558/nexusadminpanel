import { useState, useEffect } from 'react'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { ref, getDownloadURL } from 'firebase/storage'
import { db, storage } from '../firebase'
import ImageUploader from '../components/ImageUploader'
import './ContentManager.css'

function ProductsContentManager() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const [heroSection, setHeroSection] = useState({
    image: '',
    title: 'Customized Modular Kitchen',
    subtitle: 'Your Dream Home Deserves'
  })

  const [contentSection, setContentSection] = useState({
    title: 'Custom made Modular Kitchen',
    description: 'Our custom modular kitchens are designed with precision, passion, and purpose. Tailored to fit perfectly into your lifestyle, they turn everyday cooking into a luxury. Crafted to match your taste, style, and space—because your kitchen deserves to shine. Smart design, sleek finishes, and endless possibilities, all made just for you.'
  })

  const [kitchenTypes, setKitchenTypes] = useState([
    {
      id: 'island',
      title: 'Island Kitchen',
      description: 'Kitchens should be elegant looking as well as serve our purpose of storage, convenient cooking, and a part of comfortable living. Island kitchen series of modern designs from interio offers you a wide range of selections to help the customer get the best idea. These are different from the traditional style and towards the new trends. Some of these models are displayed in our showrooms. Sandy, orchid, mauve, ivory, Negara, eCollegi etc are some of the samples under island kitchens.',
      image1: '',
      image2: '',
      buttonText: 'View more',
      layout: 'text-left' // text-left or text-right
    },
    {
      id: 'lshape',
      title: 'L shape Kitchen',
      description: 'Kitchen of a house should be made and maintained in proper shape, design and color. Everything should be arranged perfectly to match the requirement of house. Kitchens from interio are 100% customized to fit the space. Various options are given below which can further be modified and made as per a design finalized. These L shape kitchen models are available to visit and view in our showrooms across India.',
      image1: '',
      image2: '',
      buttonText: 'View more',
      layout: 'text-right'
    },
    {
      id: 'parallel',
      title: 'Parallel Kitchen',
      description: 'A parallel kitchen features two facing counters, creating a streamlined and efficient workspace. Ideal for compact or spacious homes, this layout offers a clear separation between cooking and cleaning zones. We provide custom cabinets, ergonomic layouts, premium finishes, built-in appliances, and smart lighting — all designed to maximize space and style.',
      image1: '',
      image2: '',
      buttonText: 'View more',
      layout: 'text-left'
    },
    {
      id: 'straight',
      title: 'Straight Kitchen',
      description: 'A big space can accommodate a straight kitchen with differences from commonly used styles. Best of the efforts are made by our team of interior designers to provide unique ideas and concepts in making modular kitchens to suit the space and match with the house. Glossy, mystic, black currant, siam, moroccan, tanned etc are some of the sample designs under a straight kitchen that can be made and installed across India.',
      image1: '',
      image2: '',
      buttonText: 'View more',
      layout: 'text-right'
    },
    {
      id: 'ushape',
      title: 'U Shape Kitchen',
      description: 'A U-shaped kitchen is a kitchen design with work-spaces on three sides with cabinets. It\'s an efficient design that provides plenty of work space and allows for ample storage. Designed to be user-friendly and clutter-free, this kitchen design keeps all your appliances or cooking essentials perfectly in place.',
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
      console.log('🔍 Loading Products page content...')
      
      const docRef = doc(db, 'products', 'content')
      const docSnap = await getDoc(docRef)

      if (docSnap.exists()) {
        const data = docSnap.data()
        console.log('✅ Loaded from Firestore')
        if (data.heroSection) setHeroSection(data.heroSection)
        if (data.contentSection) setContentSection(data.contentSection)
        if (data.kitchenTypes) setKitchenTypes(data.kitchenTypes)
      } else {
        console.log('ℹ️ Loading images from Storage...')
        
        const [heroImg, p2, p3, p4, p5, p6, pa1, p8, p9, p10, p11] = await Promise.all([
          getImageUrl('products/p1.png'),
          getImageUrl('products/p2.png'),
          getImageUrl('products/p3.png'),
          getImageUrl('products/p4.png'),
          getImageUrl('products/p5.png'),
          getImageUrl('products/p6.png'),
          getImageUrl('products/pa1.png'),
          getImageUrl('products/p8.png'),
          getImageUrl('products/p9.png'),
          getImageUrl('products/p10.png'),
          getImageUrl('products/p11.png')
        ])
        
        setHeroSection(prev => ({ ...prev, image: heroImg }))
        
        setKitchenTypes([
          { ...kitchenTypes[0], image1: p2, image2: p3 }, // Island
          { ...kitchenTypes[1], image1: p4, image2: p5 }, // L shape
          { ...kitchenTypes[2], image1: p6, image2: pa1 }, // Parallel
          { ...kitchenTypes[3], image1: p8, image2: p9 }, // Straight
          { ...kitchenTypes[4], image1: p10, image2: p11 } // U shape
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

  const updateKitchenType = (index, field, value) => {
    const updated = [...kitchenTypes]
    updated[index] = { ...updated[index], [field]: value }
    setKitchenTypes(updated)
  }

  const handleSaveAll = async () => {
    try {
      setSaving(true)
      await setDoc(doc(db, 'products', 'content'), {
        heroSection,
        contentSection,
        kitchenTypes,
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
          <h1>Products Page Content</h1>
          <p>Manage modular kitchen products page content</p>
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
            storagePath="products/hero" 
            label="Hero Image" 
            aspectRatio="16/9" 
          />
          <div className="form-group">
            <label>Title (Orange Highlighted Text)</label>
            <input 
              type="text" 
              value={heroSection.title} 
              onChange={(e) => setHeroSection({ ...heroSection, title: e.target.value })} 
              placeholder="Customized Modular Kitchen"
            />
          </div>
          <div className="form-group">
            <label>Subtitle (Orange Highlighted Text)</label>
            <input 
              type="text" 
              value={heroSection.subtitle} 
              onChange={(e) => setHeroSection({ ...heroSection, subtitle: e.target.value })} 
              placeholder="Your Dream Home Deserves"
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

      {/* Island Kitchen */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🏝️ Island Kitchen</h2>
          <span style={{ fontSize: '13px', color: '#7f8c8d' }}>Text on Left, Images on Right</span>
        </div>
        <div className="content-card">
          <div className="form-group">
            <label>Title</label>
            <input 
              type="text" 
              value={kitchenTypes[0].title} 
              onChange={(e) => updateKitchenType(0, 'title', e.target.value)} 
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea 
              value={kitchenTypes[0].description} 
              onChange={(e) => updateKitchenType(0, 'description', e.target.value)} 
              rows="5" 
            />
          </div>
          <div className="grid-2">
            <ImageUploader 
              currentImage={kitchenTypes[0].image1} 
              onImageUploaded={(url) => updateKitchenType(0, 'image1', url)} 
              storagePath="products/island/image1" 
              label="Left Image" 
              aspectRatio="3/4" 
            />
            <ImageUploader 
              currentImage={kitchenTypes[0].image2} 
              onImageUploaded={(url) => updateKitchenType(0, 'image2', url)} 
              storagePath="products/island/image2" 
              label="Right Image" 
              aspectRatio="3/4" 
            />
          </div>
          <div className="form-group">
            <label>Button Text</label>
            <input 
              type="text" 
              value={kitchenTypes[0].buttonText} 
              onChange={(e) => updateKitchenType(0, 'buttonText', e.target.value)} 
            />
          </div>
        </div>
      </div>

      {/* L Shape Kitchen */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">📐 L Shape Kitchen</h2>
          <span style={{ fontSize: '13px', color: '#7f8c8d' }}>Images on Left, Text on Right</span>
        </div>
        <div className="content-card">
          <div className="form-group">
            <label>Title</label>
            <input 
              type="text" 
              value={kitchenTypes[1].title} 
              onChange={(e) => updateKitchenType(1, 'title', e.target.value)} 
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea 
              value={kitchenTypes[1].description} 
              onChange={(e) => updateKitchenType(1, 'description', e.target.value)} 
              rows="5" 
            />
          </div>
          <div className="grid-2">
            <ImageUploader 
              currentImage={kitchenTypes[1].image1} 
              onImageUploaded={(url) => updateKitchenType(1, 'image1', url)} 
              storagePath="products/lshape/image1" 
              label="Left Image" 
              aspectRatio="3/4" 
            />
            <ImageUploader 
              currentImage={kitchenTypes[1].image2} 
              onImageUploaded={(url) => updateKitchenType(1, 'image2', url)} 
              storagePath="products/lshape/image2" 
              label="Right Image" 
              aspectRatio="3/4" 
            />
          </div>
          <div className="form-group">
            <label>Button Text</label>
            <input 
              type="text" 
              value={kitchenTypes[1].buttonText} 
              onChange={(e) => updateKitchenType(1, 'buttonText', e.target.value)} 
            />
          </div>
        </div>
      </div>

      {/* Parallel Kitchen */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">⚖️ Parallel Kitchen</h2>
          <span style={{ fontSize: '13px', color: '#7f8c8d' }}>Text on Left, Images on Right</span>
        </div>
        <div className="content-card">
          <div className="form-group">
            <label>Title</label>
            <input 
              type="text" 
              value={kitchenTypes[2].title} 
              onChange={(e) => updateKitchenType(2, 'title', e.target.value)} 
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea 
              value={kitchenTypes[2].description} 
              onChange={(e) => updateKitchenType(2, 'description', e.target.value)} 
              rows="5" 
            />
          </div>
          <div className="grid-2">
            <ImageUploader 
              currentImage={kitchenTypes[2].image1} 
              onImageUploaded={(url) => updateKitchenType(2, 'image1', url)} 
              storagePath="products/parallel/image1" 
              label="Left Image" 
              aspectRatio="3/4" 
            />
            <ImageUploader 
              currentImage={kitchenTypes[2].image2} 
              onImageUploaded={(url) => updateKitchenType(2, 'image2', url)} 
              storagePath="products/parallel/image2" 
              label="Right Image" 
              aspectRatio="3/4" 
            />
          </div>
          <div className="form-group">
            <label>Button Text</label>
            <input 
              type="text" 
              value={kitchenTypes[2].buttonText} 
              onChange={(e) => updateKitchenType(2, 'buttonText', e.target.value)} 
            />
          </div>
        </div>
      </div>

      {/* Straight Kitchen */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">➡️ Straight Kitchen</h2>
          <span style={{ fontSize: '13px', color: '#7f8c8d' }}>Images on Left, Text on Right</span>
        </div>
        <div className="content-card">
          <div className="form-group">
            <label>Title</label>
            <input 
              type="text" 
              value={kitchenTypes[3].title} 
              onChange={(e) => updateKitchenType(3, 'title', e.target.value)} 
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea 
              value={kitchenTypes[3].description} 
              onChange={(e) => updateKitchenType(3, 'description', e.target.value)} 
              rows="5" 
            />
          </div>
          <div className="grid-2">
            <ImageUploader 
              currentImage={kitchenTypes[3].image1} 
              onImageUploaded={(url) => updateKitchenType(3, 'image1', url)} 
              storagePath="products/straight/image1" 
              label="Left Image" 
              aspectRatio="3/4" 
            />
            <ImageUploader 
              currentImage={kitchenTypes[3].image2} 
              onImageUploaded={(url) => updateKitchenType(3, 'image2', url)} 
              storagePath="products/straight/image2" 
              label="Right Image" 
              aspectRatio="3/4" 
            />
          </div>
          <div className="form-group">
            <label>Button Text</label>
            <input 
              type="text" 
              value={kitchenTypes[3].buttonText} 
              onChange={(e) => updateKitchenType(3, 'buttonText', e.target.value)} 
            />
          </div>
        </div>
      </div>

      {/* U Shape Kitchen */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🔄 U Shape Kitchen</h2>
          <span style={{ fontSize: '13px', color: '#7f8c8d' }}>Text on Left, Images on Right</span>
        </div>
        <div className="content-card">
          <div className="form-group">
            <label>Title</label>
            <input 
              type="text" 
              value={kitchenTypes[4].title} 
              onChange={(e) => updateKitchenType(4, 'title', e.target.value)} 
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea 
              value={kitchenTypes[4].description} 
              onChange={(e) => updateKitchenType(4, 'description', e.target.value)} 
              rows="5" 
            />
          </div>
          <div className="grid-2">
            <ImageUploader 
              currentImage={kitchenTypes[4].image1} 
              onImageUploaded={(url) => updateKitchenType(4, 'image1', url)} 
              storagePath="products/ushape/image1" 
              label="Left Image" 
              aspectRatio="3/4" 
            />
            <ImageUploader 
              currentImage={kitchenTypes[4].image2} 
              onImageUploaded={(url) => updateKitchenType(4, 'image2', url)} 
              storagePath="products/ushape/image2" 
              label="Right Image" 
              aspectRatio="3/4" 
            />
          </div>
          <div className="form-group">
            <label>Button Text</label>
            <input 
              type="text" 
              value={kitchenTypes[4].buttonText} 
              onChange={(e) => updateKitchenType(4, 'buttonText', e.target.value)} 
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

export default ProductsContentManager
