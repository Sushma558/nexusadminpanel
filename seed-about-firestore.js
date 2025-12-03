import { initializeApp } from 'firebase/app';
import { getStorage, ref, getDownloadURL } from 'firebase/storage';
import { getFirestore, doc, setDoc } from 'firebase/firestore';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyBPR6p1WJw4V2hADlMUv5Rq7w5KPvVD_eE",
  authDomain: "nexuspro-52291.firebaseapp.com",
  projectId: "nexuspro-52291",
  storageBucket: "nexuspro-52291.firebasestorage.app",
  messagingSenderId: "887176516588",
  appId: "1:887176516588:web:e55bf1d91f9c2a0af1adc2",
  measurementId: "G-QFGZLMKTBP"
};

const app = initializeApp(firebaseConfig);
const storage = getStorage(app);
const db = getFirestore(app);
const auth = getAuth(app);

async function getImageUrl(storagePath) {
  try {
    const imageRef = ref(storage, storagePath);
    const url = await getDownloadURL(imageRef);
    console.log(`✅ Found: ${storagePath}`);
    return url;
  } catch (error) {
    console.log(`⚠️  Not found: ${storagePath}`);
    return '';
  }
}

async function seedAboutPageToFirestore() {
  console.log('🚀 Seeding About Page to Firestore...\n');

  // Authenticate with email/password
  console.log('🔐 Please login with your admin credentials');
  const email = process.argv[2] || 'admin@gmail.com';
  const password = process.argv[3];

  if (!password) {
    console.log('\n❌ Usage: npm run seed:about:firestore <email> <password>');
    console.log('   Example: npm run seed:about:firestore admin@gmail.com yourpassword\n');
    process.exit(1);
  }

  try {
    await signInWithEmailAndPassword(auth, email, password);
    console.log('✅ Authenticated successfully!\n');
  } catch (error) {
    console.error('❌ Authentication failed:', error.message);
    console.log('\n💡 Make sure:');
    console.log('   1. You have created an admin user in Firebase Console');
    console.log('   2. Your email and password are correct\n');
    process.exit(1);
  }

  console.log('📄 Fetching images from Firebase Storage...\n');

  try {
    const heroImage = await getImageUrl('about/ab1.png');
    const whoWeAreImage = await getImageUrl('about/ab2.png');
    const visionImage = await getImageUrl('about/ab3.png');
    const missionImage = await getImageUrl('about/ab13.png');
    
    const projectImages = [];
    for (let i = 4; i <= 12; i++) {
      const url = await getImageUrl(`about/projects/ab${i}.png`);
      projectImages.push({ id: `project${i - 3}`, image: url });
    }

    console.log('\n💾 Saving to Firestore...\n');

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

    console.log('✅ About Page content saved to Firestore!\n');
    console.log('📊 Summary:');
    console.log(`   Hero: ${heroImage ? '✓' : '✗'} | Who We Are: ${whoWeAreImage ? '✓' : '✗'} | Vision: ${visionImage ? '✓' : '✗'} | Mission: ${missionImage ? '✓' : '✗'}`);
    console.log(`   Projects: ${projectImages.filter(p => p.image).length}/9 found`);
    console.log('\n🎉 All done! Refresh your admin panel to see the images.\n');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

seedAboutPageToFirestore();
