// Test Firebase Storage Configuration
import { initializeApp } from 'firebase/app'
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth'
import { readFileSync } from 'fs'

const firebaseConfig = {
  apiKey: "AIzaSyBFuGTAtZCb8U-Ze4YQKJTuwKr4wjcabcs",
  authDomain: "nexuspro-52291.firebaseapp.com",
  projectId: "nexuspro-52291",
  storageBucket: "nexuspro-52291.firebasestorage.app",
  messagingSenderId: "773770038799",
  appId: "1:773770038799:web:5ed972cefabfbd443bdd7a",
  measurementId: "G-RLC4BYWZXQ"
}

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
const storage = getStorage(app)

async function testStorageUpload() {
  try {
    console.log('🔐 Testing Firebase Storage Configuration...')
    console.log('📦 Storage Bucket:', firebaseConfig.storageBucket)
    
    // Prompt for credentials
    const email = process.argv[2] || 'admin@gmail.com'
    const password = process.argv[3] || 'admin123'
    
    console.log('\n🔑 Signing in as:', email)
    await signInWithEmailAndPassword(auth, email, password)
    console.log('✅ Authentication successful!')
    
    // Create a test file
    const testData = Buffer.from('Test image data')
    const testRef = ref(storage, 'test/test-upload.txt')
    
    console.log('\n📤 Attempting test upload...')
    console.log('Path:', 'test/test-upload.txt')
    
    const metadata = {
      contentType: 'text/plain',
      customMetadata: {
        testUpload: 'true',
        timestamp: new Date().toISOString()
      }
    }
    
    await uploadBytes(testRef, testData, metadata)
    console.log('✅ Upload successful!')
    
    const url = await getDownloadURL(testRef)
    console.log('🔗 Download URL:', url)
    
    console.log('\n✅ All tests passed! Storage is working correctly.')
    process.exit(0)
    
  } catch (error) {
    console.error('\n❌ Error:', error.code)
    console.error('Message:', error.message)
    
    if (error.code === 'storage/unauthorized') {
      console.error('\n⚠️  SOLUTION: Update Firebase Storage Rules')
      console.error('Go to: https://console.firebase.google.com/project/nexuspro-52291/storage/rules')
      console.error('\nUse these rules:')
      console.error(`
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
      `)
    } else if (error.code === 'auth/invalid-credential') {
      console.error('\n⚠️  SOLUTION: Invalid email/password')
      console.error('Run: node check-firebase-storage.js YOUR_EMAIL YOUR_PASSWORD')
    }
    
    process.exit(1)
  }
}

testStorageUpload()
