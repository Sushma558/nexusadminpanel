import { useState, useEffect } from 'react'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { ref, getDownloadURL } from 'firebase/storage'
import { db, storage } from '../firebase'
import ImageUploader from '../components/ImageUploader'
import './ContentManager.css'

function AboutContentManager() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const [heroSection, setHeroSection] = useState({
    backgroundImage: '',
    title: 'About Us – Your One Stop Solution for Interiors, Deep Cleaning & Office Spaces',
    description: 'With 7 years of proven experience, we bring quality interiors, spotless cleaning, and modern office spaces under one roof.'
  })

  const [whoWeAre, setWhoWeAre] = useState({
    title: 'Who We Are',
    description: 'We are Nirvahanaa Nexus Pro, a company with 7 years of expertise, delivering excellence across four key sectors — office spaces, deep cleaning services, home interiors, and commercial interiors. With a strong commitment to quality and client satisfaction, we focus on understanding each client\'s unique requirements and offering tailored solutions that blend functionality, aesthetics, and efficiency. Our team strives to ensure seamless execution, timely delivery, and long-term value in every project we undertake',
    image: ''
  })

  const [ourVision, setOurVision] = useState({
    title: 'Our Vision',
    description: 'To elevate how people live and work through innovative interior design, professional deep cleaning, and modern office space solutions.We create spaces that inspire, function smoothly, and meet real-world needs.Our focus spans beautiful interiors for homes and businesses, spotless environments, and productive workspaces.We aim to deliver quality, comfort, and creativity in every project.Our goal is to make every space a place people truly enjoy living, working, and growing in.',
    image: ''
  })

  const [ourMission, setOurMission] = useState({
    title: 'Our Mission',
    description: 'To provide high-quality interior design, deep cleaning, and office space solutions that enhance everyday living and working.We aim to deliver reliable, professional services tailored to our clients\' needs.Our mission is to create clean, functional, and beautifully designed environments for homes and businesses.We focus on customer satisfaction through consistent excellence and attention to detail.Every project we take on is driven by passion, innovation, and a commitment to improving our clients\' spaces.',
    image: ''
  })

  const [projectImages, setProjectImages] = useState([
    { id: 'project1', image: '', title: '' },
    { id: 'project2', image: '', title: '' },
    { id: 'project3', image: '', title: '' },
    { id: 'project4', image: '', title: '' },
    { id: 'project5', image: '', title: '' },
    { id: 'project6', image: '', title: '' },
    { id: 'project7', image: '', title: '' },
    { id: 'project8', image: '', title: '' },
    { id: 'project9', image: '', title: '' }
  ])

  const [processTimeline, setProcessTimeline] = useState({
    buttonText: 'Book now'
  })

  useEffect(() => {
    loadContent()
  }, [])

  const getImageUrl = async (storagePath) => {
    try {
      const imageRef = ref(storage, storagePath)
      const url = await getDownloadURL(imageRef)
      return url
    } catch (error) {
      console.log(`Image not found: ${storagePath}`)
      return ''
    }
  }

  const loadContent = async () => {
    try {
      setLoading(true)
      console.log('🔍 Loading About page content...')
      
      const docRef = doc(db, 'about', 'content')
      const docSnap = await getDoc(docRef)

      if (docSnap.exists()) {
        const data = docSnap.data()
        console.log('✅ Loaded about data from Firestore:', data)
        
        if (data.heroSection) setHeroSection(data.heroSection)
        if (data.whoWeAre) setWhoWeAre(data.whoWeAre)
        if (data.ourVision) setOurVision(data.ourVision)
        if (data.ourMission) setOurMission(data.ourMission)
        if (data.projectImages) setProjectImages(data.projectImages)
        if (data.processTimeline) setProcessTimeline(data.processTimeline)
      } else {
        console.log('ℹ️ No Firestore data found - Loading images directly from Storage')
        console.log('📥 Fetching images from Firebase Storage...')
        
        // Load images directly from Firebase Storage
        const heroImage = await getImageUrl('about/ab1.png')
        const whoWeAreImage = await getImageUrl('about/ab2.png')
        const visionImage = await getImageUrl('about/ab3.png')
        const missionImage = await getImageUrl('about/ab13.png')
        
        console.log('Hero Image URL:', heroImage)
        console.log('Who We Are Image URL:', whoWeAreImage)
        console.log('Vision Image URL:', visionImage)
        console.log('Mission Image URL:', missionImage)
        
        setHeroSection(prev => ({ ...prev, backgroundImage: heroImage }))
        setWhoWeAre(prev => ({ ...prev, image: whoWeAreImage }))
        setOurVision(prev => ({ ...prev, image: visionImage }))
        setOurMission(prev => ({ ...prev, image: missionImage }))
        
        // Load project images
        console.log('📥 Loading project images...')
        const loadedProjects = []
        for (let i = 4; i <= 12; i++) {
          const url = await getImageUrl(`about/projects/ab${i}.png`)
          loadedProjects.push({ id: `project${i - 3}`, image: url, title: '' })
          console.log(`Project ${i - 3}:`, url ? '✓' : '✗')
        }
        setProjectImages(loadedProjects)
        
        console.log('✅ All images loaded from Firebase Storage!')
        console.log('💡 Click "Save All Changes" to save these to Firestore')
      }
    } catch (error) {
      console.error('❌ Error loading content:', error)
      alert('Failed to load content: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const updateProjectImage = (index, url) => {
    const updated = [...projectImages]
    updated[index] = { ...updated[index], image: url }
    setProjectImages(updated)
  }

  const updateProjectTitle = (index, title) => {
    const updated = [...projectImages]
    updated[index] = { ...updated[index], title: title }
    setProjectImages(updated)
  }

  const handleSaveAll = async () => {
    try {
      setSaving(true)
      const docRef = doc(db, 'about', 'content')
      
      await setDoc(docRef, {
        heroSection,
        whoWeAre,
        ourVision,
        ourMission,
        projectImages,
        processTimeline,
        updatedAt: new Date().toISOString()
      })

      alert('✅ All changes saved successfully!')
    } catch (error) {
      console.error('Error saving:', error)
      alert('❌ Failed to save changes. Please try again.')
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
          <h1>About Page Content</h1>
          <p>Manage about page sections, images, and content</p>
        </div>
        <button onClick={handleSaveAll} className="save-btn-primary" disabled={saving}>
          {saving ? 'Saving...' : '💾 Save All Changes'}
        </button>
      </div>

      {/* Hero Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🎯 Hero Section</h2>
          <p className="section-description">Main banner at the top of the page</p>
        </div>

        <div className="content-card">
          <ImageUploader
            currentImage={heroSection.backgroundImage}
            onImageUploaded={(url) => setHeroSection({ ...heroSection, backgroundImage: url })}
            storagePath="about/hero-background"
            label="Hero Background Image"
            aspectRatio="2/1"
          />

          <div className="form-group">
            <label>Hero Title</label>
            <textarea
              value={heroSection.title}
              onChange={(e) => setHeroSection({ ...heroSection, title: e.target.value })}
              placeholder="About Us – Your One Stop Solution..."
              rows="2"
            />
          </div>

          <div className="form-group">
            <label>Hero Description</label>
            <textarea
              value={heroSection.description}
              onChange={(e) => setHeroSection({ ...heroSection, description: e.target.value })}
              placeholder="With 7 years of proven experience..."
              rows="2"
            />
          </div>
        </div>
      </div>

      {/* Who We Are Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">👥 Who We Are Section</h2>
          <p className="section-description">Company introduction with image</p>
        </div>

        <div className="content-card">
          <ImageUploader
            currentImage={whoWeAre.image}
            onImageUploaded={(url) => setWhoWeAre({ ...whoWeAre, image: url })}
            storagePath="about/who-we-are"
            label="Who We Are Image"
            aspectRatio="4/3"
          />

          <div className="form-group">
            <label>Section Title</label>
            <input
              type="text"
              value={whoWeAre.title}
              onChange={(e) => setWhoWeAre({ ...whoWeAre, title: e.target.value })}
              placeholder="Who We Are"
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              value={whoWeAre.description}
              onChange={(e) => setWhoWeAre({ ...whoWeAre, description: e.target.value })}
              placeholder="We are Nirvahanaa Nexus Pro..."
              rows="5"
            />
          </div>
        </div>
      </div>

      {/* Our Vision Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🔭 Our Vision Section</h2>
          <p className="section-description">Vision statement with image</p>
        </div>

        <div className="content-card">
          <ImageUploader
            currentImage={ourVision.image}
            onImageUploaded={(url) => setOurVision({ ...ourVision, image: url })}
            storagePath="about/our-vision"
            label="Our Vision Image"
            aspectRatio="4/3"
          />

          <div className="form-group">
            <label>Section Title</label>
            <input
              type="text"
              value={ourVision.title}
              onChange={(e) => setOurVision({ ...ourVision, title: e.target.value })}
              placeholder="Our Vision"
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              value={ourVision.description}
              onChange={(e) => setOurVision({ ...ourVision, description: e.target.value })}
              placeholder="To elevate how people live and work..."
              rows="5"
            />
          </div>
        </div>
      </div>

      {/* Our Mission Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🎯 Our Mission Section</h2>
          <p className="section-description">Mission statement with image</p>
        </div>

        <div className="content-card">
          <ImageUploader
            currentImage={ourMission.image}
            onImageUploaded={(url) => setOurMission({ ...ourMission, image: url })}
            storagePath="about/our-mission"
            label="Our Mission Image"
            aspectRatio="4/3"
          />

          <div className="form-group">
            <label>Section Title</label>
            <input
              type="text"
              value={ourMission.title}
              onChange={(e) => setOurMission({ ...ourMission, title: e.target.value })}
              placeholder="Our Mission"
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              value={ourMission.description}
              onChange={(e) => setOurMission({ ...ourMission, description: e.target.value })}
              placeholder="To provide high-quality interior design..."
              rows="5"
            />
          </div>
        </div>
      </div>

      {/* Process Timeline Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">⏱️ Process Timeline Section</h2>
          <p className="section-description">Timeline shows: Concept → Plan → Design → Build → Handover</p>
        </div>

        <div className="content-card">
          <div className="form-group">
            <label>Button Text</label>
            <input
              type="text"
              value={processTimeline.buttonText}
              onChange={(e) => setProcessTimeline({ ...processTimeline, buttonText: e.target.value })}
              placeholder="Book now"
            />
          </div>
          <div className="alert alert-info">
            <span>ℹ️ The timeline steps (Concept, Plan, Design, Build, Handover) are fixed in the design.</span>
          </div>
        </div>
      </div>

      {/* Recent Projects Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🏗️ Recent Completed Projects</h2>
          <p className="section-description">Gallery of 9 project images</p>
        </div>

        <div className="grid-3">
          {projectImages.map((project, index) => (
            <div key={project.id} className="content-card">
              <h3>Project {index + 1}</h3>
              
              <div className="form-group">
                <label>Project Title (Optional)</label>
                <input
                  type="text"
                  value={project.title || ''}
                  onChange={(e) => updateProjectTitle(index, e.target.value)}
                  placeholder={`Project ${index + 1}`}
                />
              </div>

              <ImageUploader
                currentImage={project.image}
                onImageUploaded={(url) => updateProjectImage(index, url)}
                storagePath={`about/projects/project${index + 1}`}
                label={`Project Image ${index + 1}`}
                aspectRatio="4/3"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Floating Save Button */}
      <div className="floating-save">
        <button onClick={handleSaveAll} className="save-btn-float" disabled={saving}>
          💾 {saving ? 'Saving...' : 'Save All Changes'}
        </button>
      </div>
    </div>
  )
}

export default AboutContentManager
