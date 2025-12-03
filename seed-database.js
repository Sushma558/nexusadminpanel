import { initializeApp } from 'firebase/app';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { getFirestore, doc, setDoc } from 'firebase/firestore';
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Your Firebase config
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

// Upload a file to Firebase Storage
async function uploadImage(localPath, storagePath) {
  try {
    const fullPath = join(__dirname, '..', 'nexuspro', 'src', 'assets', localPath);
    const fileBuffer = readFileSync(fullPath);
    const storageRef = ref(storage, storagePath);
    
    await uploadBytes(storageRef, fileBuffer);
    const url = await getDownloadURL(storageRef);
    console.log(`✅ Uploaded ${localPath} -> ${url}`);
    return url;
  } catch (error) {
    console.error(`❌ Failed to upload ${localPath}:`, error.message);
    return null;
  }
}

async function seedDatabase() {
  console.log('🚀 Starting database seeding...\n');

  try {
    // Homepage Content
    console.log('📄 Seeding Homepage...');
    const homepageUrls = {
      hero1: await uploadImage('home1.png', 'homepage/hero/home1.png'),
      hero2: await uploadImage('home2.png', 'homepage/hero/home2.png'),
      hero3: await uploadImage('home3.png', 'homepage/hero/home3.png'),
      hero4: await uploadImage('home4.png', 'homepage/hero/home4.png'),
      service1: await uploadImage('homeservice1.png', 'homepage/services/homeservice1.png'),
      service2: await uploadImage('homeservice2.png', 'homepage/services/homeservice2.png'),
      service3: await uploadImage('homeservice3.png', 'homepage/services/homeservice3.png'),
      service4: await uploadImage('homeservice4.png', 'homepage/services/homeservice4.png'),
      iconA: await uploadImage('a.png', 'homepage/service-icons/a.png'),
      iconA1: await uploadImage('a1.png', 'homepage/service-icons/a1.png'),
      iconA2: await uploadImage('a2.png', 'homepage/service-icons/a2.png'),
      iconA3: await uploadImage('a3.png', 'homepage/service-icons/a3.png'),
      design1: await uploadImage('design1.png', 'homepage/inspiration/design1.png'),
      design2: await uploadImage('design2.png', 'homepage/inspiration/design2.png'),
      design3: await uploadImage('design3.png', 'homepage/inspiration/design3.png'),
      design4: await uploadImage('design4.png', 'homepage/inspiration/design4.png'),
      design5: await uploadImage('design5.png', 'homepage/inspiration/design5.png'),
      design6: await uploadImage('design6.png', 'homepage/inspiration/design6.png'),
    };

    await setDoc(doc(db, 'homepage', 'content'), {
      heroSlides: [
        { id: 'slide1', image: homepageUrls.hero1, title: 'Your <span class="highlight">Masterpiece</span><br />Deserves The Spotlight', subtitle: 'Home <span class="highlight">Interiors</span>' },
        { id: 'slide2', image: homepageUrls.hero2, title: 'Commercial<br /><span class="highlight">Interiors</span>', subtitle: '' },
        { id: 'slide3', image: homepageUrls.hero3, title: 'Co-working &<br /><span class="highlight">Managed Office Spaces</span>', subtitle: '' },
        { id: 'slide4', image: homepageUrls.hero4, title: 'Deep<br /><span class="highlight">Cleaning</span>', subtitle: '' },
      ],
      serviceCards: [
        { id: 'service1', image: homepageUrls.service1, icon: homepageUrls.iconA, title: 'Home Interior Designing' },
        { id: 'service2', image: homepageUrls.service2, icon: homepageUrls.iconA1, title: 'Commercial Interior Designing' },
        { id: 'service3', image: homepageUrls.service3, icon: homepageUrls.iconA2, title: 'Deep Cleaning Services' },
        { id: 'service4', image: homepageUrls.service4, icon: homepageUrls.iconA3, title: 'Office Space Rental' },
      ],
      inspirationGallery: [
        { id: 'design1', image: homepageUrls.design1, label: 'Living Room' },
        { id: 'design2', image: homepageUrls.design2, label: 'Master Bedroom' },
        { id: 'design3', image: homepageUrls.design3, label: 'False ceiling' },
        { id: 'design4', image: homepageUrls.design4, label: 'Dining Hall' },
        { id: 'design5', image: homepageUrls.design5, label: 'Kitchen' },
        { id: 'design6', image: homepageUrls.design6, label: 'Wardrobe' },
      ],
      testimonials: [
        { id: 'test1', author: 'Avinash Acharya', text: 'Absolutely impressed with Nirvahanaa\'s Deep Cleaning service! The team was punctual, professional, and left every corner sparkling clean.', rating: 5, time: '1 month ago' },
        { id: 'test2', author: 'Sathwik Gowda', text: 'Was thrilled with the deep cleaning service, praising the team\'s attention to detail, especially with the windows, bathrooms, and oven.', rating: 5, time: '11 months ago' },
        { id: 'test3', author: 'Omkar Raikar', text: 'The service was awesome. Best experience. Highly recommended. Cleaned end to end including items as well.', rating: 5, time: '3 years ago' },
      ],
      stats: {
        projects: { count: 500, label: 'Projects Completed' },
        customers: { count: 200, label: 'Happy Customers' },
        awards: { count: 15, label: 'Awards Won' }
      },
      updatedAt: new Date().toISOString()
    });
    console.log('✅ Homepage seeded\n');

    // Bedroom Content
    console.log('📄 Seeding Bedroom...');
    const bedroomUrls = {
      hero: await uploadImage('b1.png', 'bedroom/hero/b1.png'),
      bed1: await uploadImage('b2.png', 'bedroom/bed/b2.png'),
      bed2: await uploadImage('b3.png', 'bedroom/bed/b3.png'),
      dressing1: await uploadImage('b4.png', 'bedroom/dressing/b4.png'),
      dressing2: await uploadImage('b5.png', 'bedroom/dressing/b5.png'),
      wardrobe1: await uploadImage('b6.png', 'bedroom/wardrobe/b6.png'),
      wardrobe2: await uploadImage('b7.png', 'bedroom/wardrobe/b7.png'),
    };

    await setDoc(doc(db, 'bedroom', 'content'), {
      hero: {
        image: bedroomUrls.hero,
        title: 'Bedroom Designs',
        subtitle: 'Create your perfect sanctuary'
      },
      intro: {
        title: 'Transform Your Bedroom',
        description: 'Discover elegant and functional bedroom solutions tailored to your lifestyle.'
      },
      bedSection: {
        title: 'Bed Designs',
        description: 'Comfortable and stylish bed solutions',
        images: [bedroomUrls.bed1, bedroomUrls.bed2]
      },
      dressingSection: {
        title: 'Dressing Area',
        description: 'Elegant dressing solutions',
        images: [bedroomUrls.dressing1, bedroomUrls.dressing2]
      },
      wardrobeSection: {
        title: 'Wardrobe Solutions',
        description: 'Smart storage solutions',
        images: [bedroomUrls.wardrobe1, bedroomUrls.wardrobe2]
      },
      updatedAt: new Date().toISOString()
    });
    console.log('✅ Bedroom seeded\n');

    // Living Room Content
    console.log('📄 Seeding Living Room...');
    const livingRoomUrls = {
      hero: await uploadImage('li.png', 'livingroom/hero/li.png'),
      main1: await uploadImage('li1.png', 'livingroom/main/li1.png'),
      main2: await uploadImage('li2.png', 'livingroom/main/li2.png'),
    };

    await setDoc(doc(db, 'livingroom', 'content'), {
      hero: {
        image: livingRoomUrls.hero,
        title: 'Living Room Designs',
        subtitle: 'Where comfort meets style'
      },
      mainContent: {
        title: 'Modern Living Spaces',
        description: 'Create inviting living spaces that reflect your personality and lifestyle.',
        images: [livingRoomUrls.main1, livingRoomUrls.main2]
      },
      updatedAt: new Date().toISOString()
    });
    console.log('✅ Living Room seeded\n');

    // Dining Room Content
    console.log('📄 Seeding Dining Room...');
    const diningRoomUrls = {
      hero: await uploadImage('di1.png', 'diningroom/hero/di1.png'),
      main1: await uploadImage('di2.png', 'diningroom/main/di2.png'),
      main2: await uploadImage('di3.png', 'diningroom/main/di3.png'),
    };

    await setDoc(doc(db, 'diningroom', 'content'), {
      hero: {
        image: diningRoomUrls.hero,
        title: 'Dining Room Designs',
        subtitle: 'Dine in elegance'
      },
      mainContent: {
        title: 'Elegant Dining Spaces',
        description: 'Transform your dining area into a space for memorable gatherings.',
        images: [diningRoomUrls.main1, diningRoomUrls.main2]
      },
      updatedAt: new Date().toISOString()
    });
    console.log('✅ Dining Room seeded\n');

    // Kids Room Content
    console.log('📄 Seeding Kids Room...');
    const kidsRoomUrls = {
      hero: await uploadImage('ki1.png', 'kidsroom/hero/ki1.png'),
      main1: await uploadImage('ki2.png', 'kidsroom/main/ki2.png'),
      main2: await uploadImage('ki3.png', 'kidsroom/main/ki3.png'),
    };

    await setDoc(doc(db, 'kidsroom', 'content'), {
      hero: {
        image: kidsRoomUrls.hero,
        title: 'Kids Room Designs',
        subtitle: 'Playful and functional spaces'
      },
      mainContent: {
        title: 'Creative Kids Spaces',
        description: 'Design colorful, safe, and inspiring rooms for your children.',
        images: [kidsRoomUrls.main1, kidsRoomUrls.main2]
      },
      updatedAt: new Date().toISOString()
    });
    console.log('✅ Kids Room seeded\n');

    // Wardrobes Content
    console.log('📄 Seeding Wardrobes...');
    const wardrobesUrls = {
      hero: await uploadImage('m1.png', 'wardrobes/hero/m1.png'),
      main1: await uploadImage('m2.png', 'wardrobes/main/m2.png'),
      main2: await uploadImage('m3.png', 'wardrobes/main/m3.png'),
    };

    await setDoc(doc(db, 'wardrobes', 'content'), {
      hero: {
        image: wardrobesUrls.hero,
        title: 'Wardrobe Solutions',
        subtitle: 'Smart storage for every space'
      },
      mainContent: {
        title: 'Custom Wardrobes',
        description: 'Maximize your storage with our custom-designed wardrobe solutions.',
        images: [wardrobesUrls.main1, wardrobesUrls.main2]
      },
      updatedAt: new Date().toISOString()
    });
    console.log('✅ Wardrobes seeded\n');

    // Decorative Units Content
    console.log('📄 Seeding Decorative Units...');
    const decorativeUrls = {
      hero: await uploadImage('de1.png', 'decorativeunits/hero/de1.png'),
      main1: await uploadImage('de2.png', 'decorativeunits/main/de2.png'),
      main2: await uploadImage('de3.png', 'decorativeunits/main/de3.png'),
    };

    await setDoc(doc(db, 'decorativeunits', 'content'), {
      hero: {
        image: decorativeUrls.hero,
        title: 'Decorative Units',
        subtitle: 'Add character to your space'
      },
      mainContent: {
        title: 'Designer Units',
        description: 'Enhance your interiors with our beautiful decorative units and accent pieces.',
        images: [decorativeUrls.main1, decorativeUrls.main2]
      },
      updatedAt: new Date().toISOString()
    });
    console.log('✅ Decorative Units seeded\n');

    // Office Space Content
    console.log('📄 Seeding Office Space...');
    const officeUrls = {
      hero: await uploadImage('os1.png', 'officespace/hero/os1.png'),
      main1: await uploadImage('os2.png', 'officespace/main/os2.png'),
      main2: await uploadImage('os3.png', 'officespace/main/os3.png'),
    };

    await setDoc(doc(db, 'officespace', 'content'), {
      hero: {
        image: officeUrls.hero,
        title: 'Office Space Solutions',
        subtitle: 'Productive and inspiring workspaces'
      },
      mainContent: {
        title: 'Modern Office Spaces',
        description: 'Create professional work environments that boost productivity and creativity.',
        images: [officeUrls.main1, officeUrls.main2]
      },
      updatedAt: new Date().toISOString()
    });
    console.log('✅ Office Space seeded\n');

    // Deep Cleaning Content
    console.log('📄 Seeding Deep Cleaning...');
    const deepCleaningUrls = {
      hero: await uploadImage('dep1.png', 'deepcleaning/hero/dep1.png'),
      main1: await uploadImage('dep2.png', 'deepcleaning/main/dep2.png'),
      main2: await uploadImage('dep3.png', 'deepcleaning/main/dep3.png'),
    };

    await setDoc(doc(db, 'deepcleaning', 'content'), {
      hero: {
        image: deepCleaningUrls.hero,
        title: 'Deep Cleaning Services',
        subtitle: 'Thorough cleaning for healthy living'
      },
      mainContent: {
        title: 'Professional Cleaning',
        description: 'Experience spotless spaces with our comprehensive deep cleaning services.',
        images: [deepCleaningUrls.main1, deepCleaningUrls.main2]
      },
      updatedAt: new Date().toISOString()
    });
    console.log('✅ Deep Cleaning seeded\n');

    console.log('✨ Database seeding completed successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  }
}

seedDatabase();
