import { useState, useEffect } from 'react'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { db } from '../firebase'
import ImageUploader from '../components/ImageUploader'
import '../pages/ContentManager.css'

function HomeContentManager() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  // Initialize with empty state - will load from Firestore
  const [heroSlides, setHeroSlides] = useState([
    { id: 'slide1', image: '', title: '', subtitle: '' },
    { id: 'slide2', image: '', title: '', subtitle: '' },
    { id: 'slide3', image: '', title: '', subtitle: '' },
    { id: 'slide4', image: '', title: '', subtitle: '' },
  ])

  const [serviceCards, setServiceCards] = useState([
    { id: 'service1', image: '', icon: '', title: '' },
    { id: 'service2', image: '', icon: '', title: '' },
    { id: 'service3', image: '', icon: '', title: '' },
    { id: 'service4', image: '', icon: '', title: '' },
  ])

  const [inspirationGallery, setInspirationGallery] = useState([
    { id: 'design1', image: '', label: '' },
    { id: 'design2', image: '', label: '' },
    { id: 'design3', image: '', label: '' },
    { id: 'design4', image: '', label: '' },
    { id: 'design5', image: '', label: '' },
    { id: 'design6', image: '', label: '' },
  ])

  const [testimonials, setTestimonials] = useState([
    { id: 'test1', author: '', text: '', rating: 5, time: '' },
    { id: 'test2', author: '', text: '', rating: 5, time: '' },
    { id: 'test3', author: '', text: '', rating: 5, time: '' },
  ])

  const [stats, setStats] = useState({
    projects: { count: 500, label: 'Projects Completed' },
    customers: { count: 200, label: 'Happy Customers' },
    awards: { count: 15, label: 'Awards Won' }
  })

  const [estimateSection, setEstimateSection] = useState({
    title: 'Get the estimate for your Full Home',
    subtitle: 'Calculate the approximate cost of doing up your home interiors',
    cardTitle: 'Full Home Interior',
    cardSubtitle: 'Give your home a new look with these interior design ideas curated for you',
    backgroundImage: ''
  })

  const [numbersStats, setNumbersStats] = useState([
    { id: 'stat1', count: '400+', label: 'Project Completed' },
    { id: 'stat2', count: '600+', label: 'Satisfied Clients' },
    { id: 'stat3', count: '100+', label: 'Unique Styles' }
  ])

  const [statCards, setStatCards] = useState([
    { id: 'card1', icon: '', count: '500+', label: 'Projects Completed' },
    { id: 'card2', icon: '', count: '300+', label: 'Happy Customers' },
    { id: 'card3', icon: '⭐', count: '4.9/5', label: 'Customer Rating' },
    { id: 'card4', icon: '🏆', count: '50+', label: 'Awards Won' }
  ])

  const [testimonialsSection, setTestimonialsSection] = useState({
    title: 'What Our Customers Say About Us',
    testimonialImage: ''
  })

  const [ctaSection, setCtaSection] = useState({
    title: 'Come, see endless designs at our Experience Centre',
    subtitle: 'Walk into any of our centres cities.',
    backgroundImage: '',
    buttonText: 'Contact Us'
  })

  const [sectionTitles, setSectionTitles] = useState({
    servicesTitle: 'One-stop shop for all services',
    processTitle: 'PROJECT COMPLETION IN 40 WORKING DAYS',
    inspirationTitle: 'Inspiration for home interior designs',
    inspirationSubtitle: 'Give your home a new look with these interior design ideas curated for you'
  })

  // Load data from Firestore on mount
  useEffect(() => {
    loadContent()
  }, [])

  const loadContent = async () => {
    try {
      setLoading(true)
      const docRef = doc(db, 'homepage', 'content')
      const docSnap = await getDoc(docRef)

      if (docSnap.exists()) {
        const data = docSnap.data()
        console.log('✅ Loaded homepage data:', data)
        
        if (data.heroSlides) setHeroSlides(data.heroSlides)
        if (data.serviceCards) setServiceCards(data.serviceCards)
        if (data.inspirationGallery) setInspirationGallery(data.inspirationGallery)
        if (data.testimonials) setTestimonials(data.testimonials)
        if (data.stats) setStats(data.stats)
        if (data.estimateSection) setEstimateSection(data.estimateSection)
        if (data.numbersStats) setNumbersStats(data.numbersStats)
        if (data.statCards) setStatCards(data.statCards)
        if (data.testimonialsSection) setTestimonialsSection(data.testimonialsSection)
        if (data.ctaSection) setCtaSection(data.ctaSection)
        if (data.sectionTitles) setSectionTitles(data.sectionTitles)
      } else {
        console.log('ℹ️ No existing homepage data found - using defaults')
      }
    } catch (error) {
      console.error('❌ Error loading content:', error)
      alert('Failed to load content from database')
    } finally {
      setLoading(false)
    }
  }

  const updateHeroSlide = (index, field, value) => {
    const updated = [...heroSlides]
    updated[index] = { ...updated[index], [field]: value }
    setHeroSlides(updated)
  }

  const updateServiceCard = (index, field, value) => {
    const updated = [...serviceCards]
    updated[index] = { ...updated[index], [field]: value }
    setServiceCards(updated)
  }

  const updateInspirationGallery = (index, field, value) => {
    const updated = [...inspirationGallery]
    updated[index] = { ...updated[index], [field]: value }
    setInspirationGallery(updated)
  }

  const updateTestimonial = (index, field, value) => {
    const updated = [...testimonials]
    updated[index] = { ...updated[index], [field]: value }
    setTestimonials(updated)
  }

  const handleSaveAll = async () => {
    try {
      setSaving(true)
      const docRef = doc(db, 'homepage', 'content')
      
      await setDoc(docRef, {
        heroSlides,
        serviceCards,
        inspirationGallery,
        testimonials,
        stats,
        estimateSection,
        numbersStats,
        statCards,
        testimonialsSection,
        ctaSection,
        sectionTitles,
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
          <h1>Home Page Content</h1>
          <p>Manage hero slides, services, gallery, and testimonials</p>
        </div>
        <button onClick={handleSaveAll} className="save-btn-primary" disabled={saving}>
          {saving ? 'Saving...' : '💾 Save All Changes'}
        </button>
      </div>

      {/* Hero Slides Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🎯 Hero Slides</h2>
          <p className="section-description">Main carousel images and content</p>
        </div>

        <div className="grid-2">
          {heroSlides.map((slide, index) => (
            <div key={slide.id} className="content-card">
              <h3>Slide {index + 1}</h3>
              
              <ImageUploader
                currentImage={slide.image}
                onImageUploaded={(url) => updateHeroSlide(index, 'image', url)}
                storagePath={`homepage/hero/slide${index + 1}`}
                label="Hero Image"
                aspectRatio="2/1"
              />

              <div className="form-group">
                <label>Title (HTML allowed)</label>
                <input
                  type="text"
                  value={slide.title}
                  onChange={(e) => updateHeroSlide(index, 'title', e.target.value)}
                  placeholder="Enter slide title..."
                />
              </div>

              <div className="form-group">
                <label>Subtitle</label>
                <input
                  type="text"
                  value={slide.subtitle}
                  onChange={(e) => updateHeroSlide(index, 'subtitle', e.target.value)}
                  placeholder="Enter subtitle..."
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Service Cards Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🛠️ Service Cards</h2>
          <p className="section-description">Four main service offerings</p>
        </div>

        <div className="grid-2">
          {serviceCards.map((service, index) => (
            <div key={service.id} className="content-card">
              <h3>Service {index + 1}</h3>
              
              <ImageUploader
                currentImage={service.image}
                onImageUploaded={(url) => updateServiceCard(index, 'image', url)}
                storagePath={`homepage/services/service${index + 1}`}
                label="Service Image"
                aspectRatio="3/2"
              />

              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  value={service.title}
                  onChange={(e) => updateServiceCard(index, 'title', e.target.value)}
                  placeholder="Enter service title..."
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Inspiration Gallery Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🎨 Inspiration Gallery</h2>
          <p className="section-description">Six design inspiration images</p>
        </div>

        <div className="grid-3">
          {inspirationGallery.map((design, index) => (
            <div key={design.id} className="content-card">
              <h3>Design {index + 1}</h3>
              
              <ImageUploader
                currentImage={design.image}
                onImageUploaded={(url) => updateInspirationGallery(index, 'image', url)}
                storagePath={`homepage/inspiration/design${index + 1}`}
                label="Design Image"
                aspectRatio="4/5"
              />

              <div className="form-group">
                <label>Label</label>
                <input
                  type="text"
                  value={design.label}
                  onChange={(e) => updateInspirationGallery(index, 'label', e.target.value)}
                  placeholder="e.g., Living Room"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">⭐ Testimonials</h2>
          <p className="section-description">Customer reviews and feedback</p>
        </div>

        <div className="grid-1">
          {testimonials.map((testimonial, index) => (
            <div key={testimonial.id} className="content-card">
              <h3>Testimonial {index + 1}</h3>
              
              <div className="form-grid-2">
                <div className="form-group">
                  <label>Author Name</label>
                  <input
                    type="text"
                    value={testimonial.author}
                    onChange={(e) => updateTestimonial(index, 'author', e.target.value)}
                    placeholder="Customer name..."
                  />
                </div>

                <div className="form-group">
                  <label>Time</label>
                  <input
                    type="text"
                    value={testimonial.time}
                    onChange={(e) => updateTestimonial(index, 'time', e.target.value)}
                    placeholder="e.g., 1 month ago"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Review Text</label>
                <textarea
                  value={testimonial.text}
                  onChange={(e) => updateTestimonial(index, 'text', e.target.value)}
                  placeholder="Enter customer review..."
                  rows="3"
                />
              </div>

              <div className="form-group">
                <label>Rating</label>
                <select
                  value={testimonial.rating}
                  onChange={(e) => updateTestimonial(index, 'rating', parseInt(e.target.value))}
                >
                  <option value={5}>5 Stars</option>
                  <option value={4}>4 Stars</option>
                  <option value={3}>3 Stars</option>
                  <option value={2}>2 Stars</option>
                  <option value={1}>1 Star</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">📊 Statistics</h2>
          <p className="section-description">Key numbers to showcase</p>
        </div>

        <div className="grid-3">
          <div className="content-card">
            <h3>Projects</h3>
            <div className="form-group">
              <label>Count</label>
              <input
                type="number"
                value={stats.projects.count}
                onChange={(e) => setStats({
                  ...stats,
                  projects: { ...stats.projects, count: parseInt(e.target.value) || 0 }
                })}
              />
            </div>
            <div className="form-group">
              <label>Label</label>
              <input
                type="text"
                value={stats.projects.label}
                onChange={(e) => setStats({
                  ...stats,
                  projects: { ...stats.projects, label: e.target.value }
                })}
              />
            </div>
          </div>

          <div className="content-card">
            <h3>Customers</h3>
            <div className="form-group">
              <label>Count</label>
              <input
                type="number"
                value={stats.customers.count}
                onChange={(e) => setStats({
                  ...stats,
                  customers: { ...stats.customers, count: parseInt(e.target.value) || 0 }
                })}
              />
            </div>
            <div className="form-group">
              <label>Label</label>
              <input
                type="text"
                value={stats.customers.label}
                onChange={(e) => setStats({
                  ...stats,
                  customers: { ...stats.customers, label: e.target.value }
                })}
              />
            </div>
          </div>

          <div className="content-card">
            <h3>Awards</h3>
            <div className="form-group">
              <label>Count</label>
              <input
                type="number"
                value={stats.awards.count}
                onChange={(e) => setStats({
                  ...stats,
                  awards: { ...stats.awards, count: parseInt(e.target.value) || 0 }
                })}
              />
            </div>
            <div className="form-group">
              <label>Label</label>
              <input
                type="text"
                value={stats.awards.label}
                onChange={(e) => setStats({
                  ...stats,
                  awards: { ...stats.awards, label: e.target.value }
                })}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Section Titles */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">📋 Section Titles & Text</h2>
          <p className="section-description">Manage titles and subtitles for various sections</p>
        </div>

        <div className="content-card">
          <div className="form-group">
            <label>Services Section Title</label>
            <input
              type="text"
              value={sectionTitles.servicesTitle}
              onChange={(e) => setSectionTitles({ ...sectionTitles, servicesTitle: e.target.value })}
              placeholder="e.g., One-stop shop for all services"
            />
          </div>

          <div className="form-group">
            <label>Process Section Title</label>
            <input
              type="text"
              value={sectionTitles.processTitle}
              onChange={(e) => setSectionTitles({ ...sectionTitles, processTitle: e.target.value })}
              placeholder="e.g., PROJECT COMPLETION IN 40 WORKING DAYS"
            />
          </div>

          <div className="form-group">
            <label>Inspiration Section Title</label>
            <input
              type="text"
              value={sectionTitles.inspirationTitle}
              onChange={(e) => setSectionTitles({ ...sectionTitles, inspirationTitle: e.target.value })}
              placeholder="e.g., Inspiration for home interior designs"
            />
          </div>

          <div className="form-group">
            <label>Inspiration Section Subtitle</label>
            <textarea
              value={sectionTitles.inspirationSubtitle}
              onChange={(e) => setSectionTitles({ ...sectionTitles, inspirationSubtitle: e.target.value })}
              placeholder="Give your home a new look..."
              rows="2"
            />
          </div>
        </div>
      </div>

      {/* Estimate Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">💰 Full Home Estimate Section</h2>
          <p className="section-description">Manage the estimate calculator section</p>
        </div>

        <div className="content-card">
          <ImageUploader
            currentImage={estimateSection.backgroundImage}
            onImageUploaded={(url) => setEstimateSection({ ...estimateSection, backgroundImage: url })}
            storagePath="homepage/estimate-background"
            label="Background Image"
            aspectRatio="2/1"
          />

          <div className="form-group">
            <label>Section Title</label>
            <input
              type="text"
              value={estimateSection.title}
              onChange={(e) => setEstimateSection({ ...estimateSection, title: e.target.value })}
              placeholder="Get the estimate for your Full Home"
            />
          </div>

          <div className="form-group">
            <label>Section Subtitle</label>
            <input
              type="text"
              value={estimateSection.subtitle}
              onChange={(e) => setEstimateSection({ ...estimateSection, subtitle: e.target.value })}
              placeholder="Calculate the approximate cost..."
            />
          </div>

          <div className="form-group">
            <label>Card Title</label>
            <input
              type="text"
              value={estimateSection.cardTitle}
              onChange={(e) => setEstimateSection({ ...estimateSection, cardTitle: e.target.value })}
              placeholder="Full Home Interior"
            />
          </div>

          <div className="form-group">
            <label>Card Subtitle</label>
            <textarea
              value={estimateSection.cardSubtitle}
              onChange={(e) => setEstimateSection({ ...estimateSection, cardSubtitle: e.target.value })}
              placeholder="Give your home a new look..."
              rows="2"
            />
          </div>
        </div>
      </div>

      {/* Numbers Stats Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🔢 Numbers Stats Banner</h2>
          <p className="section-description">Three stats displayed after estimate section</p>
        </div>

        <div className="grid-3">
          {numbersStats.map((stat, index) => (
            <div key={stat.id} className="content-card">
              <h3>Stat {index + 1}</h3>
              
              <div className="form-group">
                <label>Count Display</label>
                <input
                  type="text"
                  value={stat.count}
                  onChange={(e) => {
                    const updated = [...numbersStats]
                    updated[index] = { ...updated[index], count: e.target.value }
                    setNumbersStats(updated)
                  }}
                  placeholder="e.g., 400+"
                />
              </div>

              <div className="form-group">
                <label>Label</label>
                <input
                  type="text"
                  value={stat.label}
                  onChange={(e) => {
                    const updated = [...numbersStats]
                    updated[index] = { ...updated[index], label: e.target.value }
                    setNumbersStats(updated)
                  }}
                  placeholder="e.g., Project Completed"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials Section Settings */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">💬 Testimonials Section Settings</h2>
          <p className="section-description">Manage testimonials section appearance</p>
        </div>

        <div className="content-card">
          <ImageUploader
            currentImage={testimonialsSection.testimonialImage}
            onImageUploaded={(url) => setTestimonialsSection({ ...testimonialsSection, testimonialImage: url })}
            storagePath="homepage/testimonials-image"
            label="Testimonials Display Image"
            aspectRatio="4/5"
          />

          <div className="form-group">
            <label>Section Title</label>
            <input
              type="text"
              value={testimonialsSection.title}
              onChange={(e) => setTestimonialsSection({ ...testimonialsSection, title: e.target.value })}
              placeholder="What Our Customers Say About Us"
            />
          </div>
        </div>
      </div>

      {/* Stat Cards (Bottom Stats) */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">📊 Stats Cards Section</h2>
          <p className="section-description">Four stat cards with icons (below testimonials)</p>
        </div>

        <div className="grid-2">
          {statCards.map((card, index) => (
            <div key={card.id} className="content-card">
              <h3>Stat Card {index + 1}</h3>
              
              <div className="form-group">
                <label>Icon (Image URL or Emoji)</label>
                <input
                  type="text"
                  value={card.icon}
                  onChange={(e) => {
                    const updated = [...statCards]
                    updated[index] = { ...updated[index], icon: e.target.value }
                    setStatCards(updated)
                  }}
                  placeholder="⭐ or 🏆 or image URL"
                />
              </div>

              <div className="form-group">
                <label>Count Display</label>
                <input
                  type="text"
                  value={card.count}
                  onChange={(e) => {
                    const updated = [...statCards]
                    updated[index] = { ...updated[index], count: e.target.value }
                    setStatCards(updated)
                  }}
                  placeholder="e.g., 500+"
                />
              </div>

              <div className="form-group">
                <label>Label</label>
                <input
                  type="text"
                  value={card.label}
                  onChange={(e) => {
                    const updated = [...statCards]
                    updated[index] = { ...updated[index], label: e.target.value }
                    setStatCards(updated)
                  }}
                  placeholder="Projects Completed"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">📢 Call-to-Action Section</h2>
          <p className="section-description">Final CTA section at bottom of page</p>
        </div>

        <div className="content-card">
          <ImageUploader
            currentImage={ctaSection.backgroundImage}
            onImageUploaded={(url) => setCtaSection({ ...ctaSection, backgroundImage: url })}
            storagePath="homepage/cta-background"
            label="Background Image"
            aspectRatio="3/1"
          />

          <div className="form-group">
            <label>Title (HTML allowed)</label>
            <textarea
              value={ctaSection.title}
              onChange={(e) => setCtaSection({ ...ctaSection, title: e.target.value })}
              placeholder="Come, see endless designs at our Experience Centre"
              rows="2"
            />
          </div>

          <div className="form-group">
            <label>Subtitle</label>
            <input
              type="text"
              value={ctaSection.subtitle}
              onChange={(e) => setCtaSection({ ...ctaSection, subtitle: e.target.value })}
              placeholder="Walk into any of our centres cities."
            />
          </div>

          <div className="form-group">
            <label>Button Text</label>
            <input
              type="text"
              value={ctaSection.buttonText}
              onChange={(e) => setCtaSection({ ...ctaSection, buttonText: e.target.value })}
              placeholder="Contact Us"
            />
          </div>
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

export default HomeContentManager
