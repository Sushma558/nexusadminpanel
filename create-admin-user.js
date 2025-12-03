// Firebase Admin User Setup Script
// Run this in Firebase Console or use Firebase Admin SDK

// Instructions for creating admin user:

/*
METHOD 1: Firebase Console (Easiest)
======================================
1. Go to: https://console.firebase.google.com/
2. Select project: nexuspro-52291
3. Click "Authentication" in left sidebar
4. Click "Users" tab
5. Click "Add User" button
6. Enter:
   - Email: admin@nexuspro.com
   - Password: [Create a strong password]
7. Click "Add User"
8. Save your credentials securely!

METHOD 2: Firebase CLI
======================================
Run these commands in terminal:

npm install -g firebase-tools
firebase login
firebase projects:list

Then use Firebase Console method as it's more reliable.

METHOD 3: Programmatic (Advanced)
======================================
Use Firebase Admin SDK with service account
*/

// Test credentials after creation
console.log(`
✅ Admin User Setup Complete!

📧 Email: admin@nexuspro.com
🔑 Password: [Your secure password]

🌐 Admin Panel URL: http://localhost:3001

Next Steps:
1. Run: npm run dev
2. Navigate to: http://localhost:3001
3. Login with your credentials
4. Start managing content!

🔒 Security Tips:
- Keep your password secure
- Don't share admin credentials
- Enable 2FA if possible
- Regularly review user access
`)

// Firebase Security Rules to add in Firebase Console:

const firestoreRules = `
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Public read access
    match /{document=**} {
      allow read: if true;
    }
    
    // Authenticated write access
    match /{document=**} {
      allow write: if request.auth != null;
    }
    
    // Contact submissions
    match /contactSubmissions/{submission} {
      allow create: if true;
      allow read, update, delete: if request.auth != null;
    }
  }
}
`

const storageRules = `
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null && 
                   request.resource.size < 5 * 1024 * 1024;
    }
  }
}
`

console.log('\nFirestore Rules (paste in Firebase Console → Firestore → Rules):')
console.log(firestoreRules)

console.log('\nStorage Rules (paste in Firebase Console → Storage → Rules):')
console.log(storageRules)

export { firestoreRules, storageRules }
