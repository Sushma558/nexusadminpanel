import { initializeApp } from 'firebase/app';
import { getStorage, ref, getDownloadURL } from 'firebase/storage';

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

async function seedAboutPage() {
  console.log('🚀 Starting About Page Image URL Generation...\n');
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

    console.log('\n📋 Generated Image URLs:\n');
    console.log('Hero Image:', heroImage || 'Not found');
    console.log('Who We Are Image:', whoWeAreImage || 'Not found');
    console.log('Vision Image:', visionImage || 'Not found');
    console.log('Mission Image:', missionImage || 'Not found');
    console.log('\nProject Images:');
    projectImages.forEach((p, i) => {
      console.log(`  Project ${i + 1}:`, p.image || 'Not found');
    });
    
    console.log('\n📊 Summary:');
    console.log(`   Hero: ${heroImage ? '✓' : '✗'} | Who We Are: ${whoWeAreImage ? '✓' : '✗'} | Vision: ${visionImage ? '✓' : '✗'} | Mission: ${missionImage ? '✓' : '✗'}`);
    console.log(`   Projects: ${projectImages.filter(p => p.image).length}/9 found`);
    console.log('\n✅ Complete!\n');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

seedAboutPage();
