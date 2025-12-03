import { useState, useEffect } from 'react'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { ref, getDownloadURL } from 'firebase/storage'
import { db, storage } from '../firebase'
import ImageUploader from '../components/ImageUploader'
import './ContentManager.css'

function GalleryContentManager() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  // Main Gallery Page Content
  const [mainGalleryHero, setMainGalleryHero] = useState({
    image: '',
    title: 'Your Home, Our Designs',
    subtitle: 'Expertly Crafted Interiors by Professionals'
  })

  const [galleryTypes, setGalleryTypes] = useState([
    {
      id: 1,
      name: 'Interior',
      heading: 'Gallary',
      description: 'Our finished interior projects tell a story of craftsmanship. Each space thoughtfully designed and expertly delivered.',
      image: ''
    },
    {
      id: 2,
      name: 'Rental Office',
      heading: 'Space Gallery',
      description: 'Showcasing the office spaces we\'ve successfully brought to life. Completed projects that reflect quality, comfort, and vision.',
      image: ''
    }
  ])

  // Interior Gallery Content
  const [interiorGalleryHero, setInteriorGalleryHero] = useState({
    image: '',
    title: 'Interior Design Gallery'
  })

  const [interiorTitle, setInteriorTitle] = useState('Completed Interior Projects')

  const [interiorImages, setInteriorImages] = useState(
    Array.from({ length: 18 }, (_, i) => ({
      id: i + 1,
      image: '',
      alt: `Interior Project ${i + 1}`
    }))
  )

  // Project-Wise Gallery Content
  const [projectGalleryHero, setProjectGalleryHero] = useState({
    image: '',
    title: 'Timely Project Completion Ensuring Satisfaction'
  })

  const [projectTitle, setProjectTitle] = useState('Completed Rental Office Spaces Projects')

  const [projectImages, setProjectImages] = useState(
    Array.from({ length: 23 }, (_, i) => ({
      id: i + 1,
      image: '',
      alt: `Office Space Project ${i + 1}`
    }))
  )

  useEffect(() => {
    loadContent()
  }, [])

  const getImageUrl = async (path) => {
    try {
      const imageRef = ref(storage, path)
      const url = await getDownloadURL(imageRef)
      return url
    } catch (error) {
      console.error(`Error loading image from ${path}:`, error)
      return ''
    }
  }

  const loadContent = async () => {
    try {
      const docRef = doc(db, 'gallery', 'content')
      const docSnap = await getDoc(docRef)

      if (docSnap.exists()) {
        const data = docSnap.data()
        if (data.mainGalleryHero) setMainGalleryHero(data.mainGalleryHero)
        if (data.galleryTypes) setGalleryTypes(data.galleryTypes)
        if (data.interiorGalleryHero) setInteriorGalleryHero(data.interiorGalleryHero)
        if (data.interiorTitle) setInteriorTitle(data.interiorTitle)
        if (data.interiorImages) setInteriorImages(data.interiorImages)
        if (data.projectGalleryHero) setProjectGalleryHero(data.projectGalleryHero)
        if (data.projectTitle) setProjectTitle(data.projectTitle)
        if (data.projectImages) setProjectImages(data.projectImages)
      } else {
        // Auto-load from storage if Firestore is empty
        console.log('No Firestore data found, loading from Storage...')

        // Load main gallery images
        const mainHeroUrl = await getImageUrl('gallery/g1.png')
        setMainGalleryHero(prev => ({ ...prev, image: mainHeroUrl }))

        const g2Url = await getImageUrl('gallery/g2.png')
        const reUrl = await getImageUrl('gallery/re.png')
        setGalleryTypes(prev => [
          { ...prev[0], image: g2Url },
          { ...prev[1], image: reUrl }
        ])

        // Load interior gallery images
        const interiorHeroUrl = await getImageUrl('gallery/pw1.png')
        setInteriorGalleryHero(prev => ({ ...prev, image: interiorHeroUrl }))

        const interiorUrls = await Promise.all(
          Array.from({ length: 18 }, (_, i) => getImageUrl(`gallery/dg${i + 1}.png`))
        )
        setInteriorImages(prev => prev.map((item, i) => ({ ...item, image: interiorUrls[i] })))

        // Load project gallery images
        const projectHeroUrl = await getImageUrl('gallery/os4.png')
        setProjectGalleryHero(prev => ({ ...prev, image: projectHeroUrl }))

        const projectUrls = await Promise.all(
          Array.from({ length: 23 }, (_, i) => getImageUrl(`gallery/pc${i + 1}.png`))
        )
        setProjectImages(prev => prev.map((item, i) => ({ ...item, image: projectUrls[i] })))
      }
    } catch (error) {
      console.error('Error loading content:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      await setDoc(doc(db, 'gallery', 'content'), {
        mainGalleryHero,
        galleryTypes,
        interiorGalleryHero,
        interiorTitle,
        interiorImages,
        projectGalleryHero,
        projectTitle,
        projectImages,
        updatedAt: new Date().toISOString()
      })
      setMessage({ text: 'Gallery content saved successfully!', type: 'success' })
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      console.error('Error saving:', error)
      setMessage({ text: 'Failed to save gallery content', type: 'error' })
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading gallery content...</p>
      </div>
    )
  }

  return (
    <div className="content-manager">
      <div className="manager-header">
        <div>
          <h1>Gallery Content Manager</h1>
          <p>Manage main gallery page, interior gallery, and office space gallery</p>
        </div>
        <button onClick={handleSave} disabled={saving} className="save-btn">
          {saving ? 'Saving...' : '💾 Save Changes'}
        </button>
      </div>

      {message && <div className={`message ${message.type}`}>{message.text}</div>}

      {/* Main Gallery Page Section */}
      <div className="content-section">
        <h2 className="section-heading">🎨 Main Gallery Page</h2>

        {/* Hero Section */}
        <div className="content-card">
          <h3>Hero Section</h3>
          <ImageUploader
            currentImage={mainGalleryHero.image}
            onImageUploaded={(url) => setMainGalleryHero({ ...mainGalleryHero, image: url })}
            storagePath="gallery"
            label="Hero Image"
            aspectRatio="16/9"
          />
          <div className="form-group">
            <label>Hero Title</label>
            <input
              type="text"
              value={mainGalleryHero.title}
              onChange={(e) => setMainGalleryHero({ ...mainGalleryHero, title: e.target.value })}
              placeholder="Your Home, Our Designs"
            />
          </div>
          <div className="form-group">
            <label>Hero Subtitle</label>
            <input
              type="text"
              value={mainGalleryHero.subtitle}
              onChange={(e) => setMainGalleryHero({ ...mainGalleryHero, subtitle: e.target.value })}
              placeholder="Expertly Crafted Interiors by Professionals"
            />
          </div>
        </div>

        {/* Gallery Type Cards */}
        <h3 className="subsection-title">Gallery Type Cards</h3>
        <div className="grid-2">
          {galleryTypes.map((type, index) => (
            <div key={type.id} className="content-card">
              <h4>{type.name} Gallery</h4>
              <ImageUploader
                currentImage={type.image}
                onImageUploaded={(url) => {
                  const updated = [...galleryTypes]
                  updated[index].image = url
                  setGalleryTypes(updated)
                }}
                storagePath="gallery"
                label="Gallery Type Image"
                aspectRatio="3/4"
              />
              <div className="form-group">
                <label>Gallery Name</label>
                <input
                  type="text"
                  value={type.name}
                  onChange={(e) => {
                    const updated = [...galleryTypes]
                    updated[index].name = e.target.value
                    setGalleryTypes(updated)
                  }}
                />
              </div>
              <div className="form-group">
                <label>Heading</label>
                <input
                  type="text"
                  value={type.heading}
                  onChange={(e) => {
                    const updated = [...galleryTypes]
                    updated[index].heading = e.target.value
                    setGalleryTypes(updated)
                  }}
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={type.description}
                  onChange={(e) => {
                    const updated = [...galleryTypes]
                    updated[index].description = e.target.value
                    setGalleryTypes(updated)
                  }}
                  rows="3"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interior Gallery Section */}
      <div className="content-section">
        <h2 className="section-heading">🏠 Interior Gallery Page</h2>

        {/* Hero Section */}
        <div className="content-card">
          <h3>Hero Section</h3>
          <ImageUploader
            currentImage={interiorGalleryHero.image}
            onImageUploaded={(url) => setInteriorGalleryHero({ ...interiorGalleryHero, image: url })}
            storagePath="gallery"
            label="Interior Gallery Hero Image"
            aspectRatio="16/9"
          />
          <div className="form-group">
            <label>Hero Title</label>
            <input
              type="text"
              value={interiorGalleryHero.title}
              onChange={(e) => setInteriorGalleryHero({ ...interiorGalleryHero, title: e.target.value })}
              placeholder="Interior Design Gallery"
            />
          </div>
        </div>

        {/* Title Section */}
        <div className="content-card">
          <h3>Page Title</h3>
          <div className="form-group">
            <label>Main Title</label>
            <input
              type="text"
              value={interiorTitle}
              onChange={(e) => setInteriorTitle(e.target.value)}
              placeholder="Completed Interior Projects"
            />
          </div>
        </div>

        {/* Interior Images Grid */}
        <h3 className="subsection-title">Interior Project Images (18 Images)</h3>
        <div className="grid-3">
          {interiorImages.map((img, index) => (
            <div key={img.id} className="content-card">
              <h4>Image {img.id}</h4>
              <ImageUploader
                currentImage={img.image}
                onImageUploaded={(url) => {
                  const updated = [...interiorImages]
                  updated[index].image = url
                  setInteriorImages(updated)
                }}
                storagePath="gallery"
                label={`Interior Image ${img.id}`}
                aspectRatio="4/3"
              />
              <div className="form-group">
                <label>Alt Text</label>
                <input
                  type="text"
                  value={img.alt}
                  onChange={(e) => {
                    const updated = [...interiorImages]
                    updated[index].alt = e.target.value
                    setInteriorImages(updated)
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project-Wise Gallery Section */}
      <div className="content-section">
        <h2 className="section-heading">🏢 Rental Office Space Gallery Page</h2>

        {/* Hero Section */}
        <div className="content-card">
          <h3>Hero Section</h3>
          <ImageUploader
            currentImage={projectGalleryHero.image}
            onImageUploaded={(url) => setProjectGalleryHero({ ...projectGalleryHero, image: url })}
            storagePath="gallery"
            label="Project Gallery Hero Image"
            aspectRatio="16/9"
          />
          <div className="form-group">
            <label>Hero Title</label>
            <input
              type="text"
              value={projectGalleryHero.title}
              onChange={(e) => setProjectGalleryHero({ ...projectGalleryHero, title: e.target.value })}
              placeholder="Timely Project Completion Ensuring Satisfaction"
            />
          </div>
        </div>

        {/* Title Section */}
        <div className="content-card">
          <h3>Page Title</h3>
          <div className="form-group">
            <label>Main Title</label>
            <input
              type="text"
              value={projectTitle}
              onChange={(e) => setProjectTitle(e.target.value)}
              placeholder="Completed Rental Office Spaces Projects"
            />
          </div>
        </div>

        {/* Project Images Grid */}
        <h3 className="subsection-title">Office Space Project Images (23 Images)</h3>
        <div className="grid-3">
          {projectImages.map((img, index) => (
            <div key={img.id} className="content-card">
              <h4>Image {img.id}</h4>
              <ImageUploader
                currentImage={img.image}
                onImageUploaded={(url) => {
                  const updated = [...projectImages]
                  updated[index].image = url
                  setProjectImages(updated)
                }}
                storagePath="gallery"
                label={`Office Space Image ${img.id}`}
                aspectRatio="4/3"
              />
              <div className="form-group">
                <label>Alt Text</label>
                <input
                  type="text"
                  value={img.alt}
                  onChange={(e) => {
                    const updated = [...projectImages]
                    updated[index].alt = e.target.value
                    setProjectImages(updated)
                  }}
                />
              </div>
            </div>
          ))}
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

export default GalleryContentManager
