// Simple script to initialize About page in Firestore with existing Storage images
// Run this in browser console when logged into admin panel

async function initializeAboutPage() {
  const { doc, setDoc } = await import('https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js');
  const { ref, getDownloadURL } = await import('https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js');
  const { db, storage } = window;

  console.log('🚀 Initializing About Page...');

  const getImageUrl = async (path) => {
    try {
      const imageRef = ref(storage, path);
      const url = await getDownloadURL(imageRef);
      console.log(`✅ ${path}`);
      return url;
    } catch (e) {
      console.log(`❌ ${path}`);
      return '';
    }
  };

  const heroImage = await getImageUrl('about/ab1.png');
  const whoWeAreImage = await getImageUrl('about/ab2.png');
  const visionImage = await getImageUrl('about/ab3.png');
  const missionImage = await getImageUrl('about/ab13.png');
  
  const projectImages = [];
  for (let i = 4; i <= 12; i++) {
    const url = await getImageUrl(`about/projects/ab${i}.png`);
    projectImages.push({ id: `project${i - 3}`, image: url });
  }

  await setDoc(doc(db, 'about', 'content'), {
    heroSection: {
      backgroundImage: heroImage,
      title: 'About Us – Your One Stop Solution for Interiors, Deep Cleaning & Office Spaces',
      description: 'With 7 years of proven experience, we bring quality interiors, spotless cleaning, and modern office spaces under one roof.'
    },
    whoWeAre: {
      title: 'Who We Are',
      description: 'We are Nirvahanaa Nexus Pro, a company with 7 years of expertise, delivering excellence across four key sectors — office spaces, deep cleaning services, home interiors, and commercial interiors. With a strong commitment to quality and client satisfaction, we focus on understanding each client\'s unique requirements and offering tailored solutions that blend functionality, aesthetics, and efficiency. Our team strives to ensure seamless execution, timely delivery, and long-term value in every project we undertake',
      image: whoWeAreImage
    },
    ourVision: {
      title: 'Our Vision',
      description: 'To elevate how people live and work through innovative interior design, professional deep cleaning, and modern office space solutions.We create spaces that inspire, function smoothly, and meet real-world needs.Our focus spans beautiful interiors for homes and businesses, spotless environments, and productive workspaces.We aim to deliver quality, comfort, and creativity in every project.Our goal is to make every space a place people truly enjoy living, working, and growing in.',
      image: visionImage
    },
    ourMission: {
      title: 'Our Mission',
      description: 'To provide high-quality interior design, deep cleaning, and office space solutions that enhance everyday living and working.We aim to deliver reliable, professional services tailored to our clients\' needs.Our mission is to create clean, functional, and beautifully designed environments for homes and businesses.We focus on customer satisfaction through consistent excellence and attention to detail.Every project we take on is driven by passion, innovation, and a commitment to improving our clients\' spaces.',
      image: missionImage
    },
    projectImages: projectImages,
    processTimeline: {
      buttonText: 'Book now'
    },
    updatedAt: new Date().toISOString()
  });

  console.log('✅ About page initialized! Refresh the page.');
}

initializeAboutPage();
