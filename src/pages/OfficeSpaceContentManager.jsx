import { useState, useEffect } from 'react'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { ref, getDownloadURL } from 'firebase/storage'
import { db, storage } from '../firebase'
import ImageUploader from '../components/ImageUploader'
import './ContentManager.css'

function OfficeSpaceContentManager() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const [heroSection, setHeroSection] = useState({
    image: '',
    title: 'Office Space Rental',
    description: 'Build the perfect home for your business with our office space rentals. At Nirvahanaa Nexus Pro, we provide fully serviced offices equipped with high-speed WiFi and essential amenities. With flexible rental options—from hourly to long-term—you get the freedom to focus on growing your business while we take care of the workspace.',
    featuresTitle: 'How can we support you:',
    features: [
      'Private offices for any team size',
      'Custom office setups as needed',
      'Flexible day-office options',
      'Co-working spaces for shared working',
      'Ready-to-use workspaces for everyone'
    ]
  })

  const [officeSpaces, setOfficeSpaces] = useState([
    {
      id: 'office1',
      image: '',
      title: 'Private offices',
      subtitle: 'Private Cabins Designed for Your focus.',
      description: 'Fully furnished, secure, and ready to work from day one.'
    },
    {
      id: 'office2',
      image: '',
      title: 'Custom Office',
      subtitle: 'Custom Offices Tailored to You.',
      description: 'Flexible layouts, personalized setups, and everything you need to thrive.'
    },
    {
      id: 'office3',
      image: '',
      title: 'Dedicated offices',
      subtitle: 'Focus. Privacy. Consistency.',
      description: 'Dedicated offices designed for uninterrupted work and productivity.'
    }
  ])

  const [coworkingSpaces, setCoworkingSpaces] = useState([
    {
      id: 'coworking1',
      image: '',
      title: 'Dedicated Desk',
      subtitle: 'A Desk That\'s Yours Alone.',
      description: 'Secure, private, and equipped for your daily workflow.'
    },
    {
      id: 'coworking2',
      image: '',
      title: 'Coworking Space',
      subtitle: 'Day coworking spaces designed for productivity and flexibility.',
      description: 'Flexible layouts, personalized setups, and everything you need to thrive.'
    },
    {
      id: 'coworking3',
      image: '',
      title: 'Boardrooms',
      subtitle: 'Boardrooms ready for discussions, presentations, and strategy sessions.',
      description: 'Professional meeting spaces with all the amenities you need.'
    }
  ])

  const [meetingRooms, setMeetingRooms] = useState([
    {
      id: 'meeting1',
      image: '',
      title: 'Meeting Room',
      subtitle: 'Modern meeting rooms with all amenities for seamless collaboration.',
      description: 'Professional spaces equipped with latest technology for productive meetings.'
    },
    {
      id: 'meeting2',
      image: '',
      title: 'Interview Room',
      subtitle: 'Comfortable interview rooms with privacy and all necessary amenities.',
      description: 'Private and professional spaces for conducting interviews.'
    },
    {
      id: 'meeting3',
      image: '',
      title: 'Training Room',
      subtitle: 'Well-equipped spaces for interactive and effective training sessions.',
      description: 'Spacious rooms with modern facilities for training and workshops.'
    }
  ])

  const [testimonialSection, setTestimonialSection] = useState({
    title: 'Our Happy Clients',
    description: 'Here\'s what our clients say about their experience with us.',
    videoThumbnail: ''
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
      console.log('🔍 Loading Office Space page content...')
      
      const docRef = doc(db, 'officespace', 'content')
      const docSnap = await getDoc(docRef)

      if (docSnap.exists()) {
        const data = docSnap.data()
        console.log('✅ Loaded from Firestore')
        if (data.heroSection) setHeroSection(data.heroSection)
        if (data.officeSpaces) setOfficeSpaces(data.officeSpaces)
        if (data.coworkingSpaces) setCoworkingSpaces(data.coworkingSpaces)
        if (data.meetingRooms) setMeetingRooms(data.meetingRooms)
        if (data.testimonialSection) setTestimonialSection(data.testimonialSection)
      } else {
        console.log('ℹ️ Loading images from Storage...')
        
        const [heroImg, os2, os3, os4, co1, co2, co3, me1, me2, me3, os5] = await Promise.all([
          getImageUrl('officespace/os1.png'),
          getImageUrl('officespace/os2.png'),
          getImageUrl('officespace/os3.png'),
          getImageUrl('officespace/os4.png'),
          getImageUrl('officespace/co1.png'),
          getImageUrl('officespace/co2.png'),
          getImageUrl('officespace/co3.png'),
          getImageUrl('officespace/me1.png'),
          getImageUrl('officespace/me2.png'),
          getImageUrl('officespace/me3.png'),
          getImageUrl('officespace/os5.png')
        ])
        
        setHeroSection(prev => ({ ...prev, image: heroImg }))
        setOfficeSpaces([
          { ...officeSpaces[0], image: os2 },
          { ...officeSpaces[1], image: os3 },
          { ...officeSpaces[2], image: os4 }
        ])
        setCoworkingSpaces([
          { ...coworkingSpaces[0], image: co1 },
          { ...coworkingSpaces[1], image: co2 },
          { ...coworkingSpaces[2], image: co3 }
        ])
        setMeetingRooms([
          { ...meetingRooms[0], image: me1 },
          { ...meetingRooms[1], image: me2 },
          { ...meetingRooms[2], image: me3 }
        ])
        setTestimonialSection(prev => ({ ...prev, videoThumbnail: os5 }))
        
        console.log('✅ Images loaded! Click Save to store in Firestore.')
      }
    } catch (error) {
      console.error('❌ Error:', error)
      alert('Failed to load: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const updateOfficeSpace = (index, field, value) => {
    const updated = [...officeSpaces]
    updated[index] = { ...updated[index], [field]: value }
    setOfficeSpaces(updated)
  }

  const updateCoworkingSpace = (index, field, value) => {
    const updated = [...coworkingSpaces]
    updated[index] = { ...updated[index], [field]: value }
    setCoworkingSpaces(updated)
  }

  const updateMeetingRoom = (index, field, value) => {
    const updated = [...meetingRooms]
    updated[index] = { ...updated[index], [field]: value }
    setMeetingRooms(updated)
  }

  const updateFeature = (index, value) => {
    const updated = [...heroSection.features]
    updated[index] = value
    setHeroSection({ ...heroSection, features: updated })
  }

  const handleSaveAll = async () => {
    try {
      setSaving(true)
      await setDoc(doc(db, 'officespace', 'content'), {
        heroSection,
        officeSpaces,
        coworkingSpaces,
        meetingRooms,
        testimonialSection,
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
          <h1>Office Space Page Content</h1>
          <p>Manage office space rental page content</p>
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
          <ImageUploader currentImage={heroSection.image} onImageUploaded={(url) => setHeroSection({ ...heroSection, image: url })} storagePath="officespace/hero" label="Hero Image" aspectRatio="4/3" />
          <div className="form-group">
            <label>Title</label>
            <input type="text" value={heroSection.title} onChange={(e) => setHeroSection({ ...heroSection, title: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea value={heroSection.description} onChange={(e) => setHeroSection({ ...heroSection, description: e.target.value })} rows="5" />
          </div>
          <div className="form-group">
            <label>Features Title</label>
            <input type="text" value={heroSection.featuresTitle} onChange={(e) => setHeroSection({ ...heroSection, featuresTitle: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Features List</label>
            {heroSection.features.map((feature, index) => (
              <input key={index} type="text" value={feature} onChange={(e) => updateFeature(index, e.target.value)} style={{ marginBottom: '8px' }} placeholder={`Feature ${index + 1}`} />
            ))}
          </div>
        </div>
      </div>

      {/* Office Spaces */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🏢 Office Spaces</h2>
        </div>
        <div className="grid-3">
          {officeSpaces.map((space, index) => (
            <div key={space.id} className="content-card">
              <h3>Office {index + 1}</h3>
              <ImageUploader currentImage={space.image} onImageUploaded={(url) => updateOfficeSpace(index, 'image', url)} storagePath={`officespace/offices/office${index + 1}`} label="Image" aspectRatio="4/3" />
              <div className="form-group">
                <label>Title</label>
                <input type="text" value={space.title} onChange={(e) => updateOfficeSpace(index, 'title', e.target.value)} />
              </div>
              <div className="form-group">
                <label>Subtitle</label>
                <input type="text" value={space.subtitle} onChange={(e) => updateOfficeSpace(index, 'subtitle', e.target.value)} />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea value={space.description} onChange={(e) => updateOfficeSpace(index, 'description', e.target.value)} rows="2" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Coworking Spaces */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">👥 Coworking Spaces</h2>
        </div>
        <div className="grid-3">
          {coworkingSpaces.map((space, index) => (
            <div key={space.id} className="content-card">
              <h3>Coworking {index + 1}</h3>
              <ImageUploader currentImage={space.image} onImageUploaded={(url) => updateCoworkingSpace(index, 'image', url)} storagePath={`officespace/coworking/coworking${index + 1}`} label="Image" aspectRatio="4/3" />
              <div className="form-group">
                <label>Title</label>
                <input type="text" value={space.title} onChange={(e) => updateCoworkingSpace(index, 'title', e.target.value)} />
              </div>
              <div className="form-group">
                <label>Subtitle</label>
                <input type="text" value={space.subtitle} onChange={(e) => updateCoworkingSpace(index, 'subtitle', e.target.value)} />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea value={space.description} onChange={(e) => updateCoworkingSpace(index, 'description', e.target.value)} rows="2" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Meeting Rooms */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">📊 Meeting Rooms</h2>
        </div>
        <div className="grid-3">
          {meetingRooms.map((room, index) => (
            <div key={room.id} className="content-card">
              <h3>Meeting Room {index + 1}</h3>
              <ImageUploader currentImage={room.image} onImageUploaded={(url) => updateMeetingRoom(index, 'image', url)} storagePath={`officespace/meeting/room${index + 1}`} label="Image" aspectRatio="4/3" />
              <div className="form-group">
                <label>Title</label>
                <input type="text" value={room.title} onChange={(e) => updateMeetingRoom(index, 'title', e.target.value)} />
              </div>
              <div className="form-group">
                <label>Subtitle</label>
                <input type="text" value={room.subtitle} onChange={(e) => updateMeetingRoom(index, 'subtitle', e.target.value)} />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea value={room.description} onChange={(e) => updateMeetingRoom(index, 'description', e.target.value)} rows="2" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">⭐ Testimonials Section</h2>
        </div>
        <div className="content-card">
          <div className="form-group">
            <label>Title</label>
            <input type="text" value={testimonialSection.title} onChange={(e) => setTestimonialSection({ ...testimonialSection, title: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea value={testimonialSection.description} onChange={(e) => setTestimonialSection({ ...testimonialSection, description: e.target.value })} rows="2" />
          </div>
          <ImageUploader currentImage={testimonialSection.videoThumbnail} onImageUploaded={(url) => setTestimonialSection({ ...testimonialSection, videoThumbnail: url })} storagePath="officespace/testimonials" label="Video Thumbnail" aspectRatio="16/9" />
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

export default OfficeSpaceContentManager
