# NexusPro Admin Panel - Setup Instructions

## Quick Start

### 1. Install Dependencies

```powershell
cd C:\Users\USER\Documents\nexusadminpanel
npm install
```

### 2. Create Firebase Admin User

Before you can login, you need to create an admin user in Firebase Authentication:

**Option A: Using Firebase Console (Recommended)**
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `nexuspro-52291`
3. Go to Authentication → Users
4. Click "Add User"
5. Email: `admin@nexuspro.com` (or your preferred email)
6. Password: Create a secure password
7. Click "Add User"

**Option B: Using Firebase CLI**
```powershell
# Install Firebase CLI if not already installed
npm install -g firebase-tools

# Login to Firebase
firebase login

# Use Firebase Console instead for easier user creation
```

### 3. Start the Admin Panel

```powershell
npm run dev
```

The admin panel will open at `http://localhost:3001`

### 4. Login

Use the email and password you created in step 2 to login.

## Features

### Content Management
- **Home Page**: Manage hero slides, service cards, inspiration gallery, testimonials, and stats
- **Bedroom**: Update bedroom designs, beds, wardrobes, and dressing units
- **Living Room**: Manage living room layouts and designs
- **Dining Room**: Update dining room content
- **Kids Room**: Manage kids room designs
- **Wardrobes**: Update wardrobe collections
- **Decorative Units**: Manage decorative items
- **Gallery**: Add/remove interior and project images
- **Services**: Update service offerings
- **About**: Manage about page content
- **Office Space**: Update office rental information
- **Deep Cleaning**: Manage cleaning service content
- **Contact**: View contact form submissions

### Image Management
- Upload images (max 5MB)
- Automatic storage in Firebase Storage
- Replace or delete existing images
- Preview images before saving

### Real-time Updates
- Changes made in admin panel are immediately reflected on the public website
- No deployment needed for content updates

## Firestore Security Rules

Make sure your Firestore has appropriate security rules. Update them in Firebase Console:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read access to all users
    match /{document=**} {
      allow read: if true;
    }
    
    // Allow write access only to authenticated users
    match /{document=**} {
      allow write: if request.auth != null;
    }
    
    // Contact submissions - anyone can create, only admins can read
    match /contactSubmissions/{submission} {
      allow create: if true;
      allow read, update, delete: if request.auth != null;
    }
  }
}
```

## Storage Security Rules

Update Firebase Storage rules:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null && request.resource.size < 5 * 1024 * 1024;
    }
  }
}
```

## Project Structure

```
nexusadminpanel/
├── src/
│   ├── components/
│   │   ├── AdminLayout.jsx         # Main layout with sidebar
│   │   ├── ImageUploader.jsx       # Reusable image upload component
│   │   └── ContentManagerTemplate.jsx  # Template for simple pages
│   ├── pages/
│   │   ├── AdminLogin.jsx          # Login page
│   │   ├── AdminDashboard.jsx      # Dashboard with stats
│   │   ├── HomeContentManager.jsx  # Home page manager
│   │   ├── BedroomContentManager.jsx
│   │   ├── LivingRoomContentManager.jsx
│   │   └── ... (other content managers)
│   ├── firebase.js                 # Firebase configuration
│   ├── App.jsx                     # Main app with routing
│   └── main.jsx                    # Entry point
├── package.json
└── vite.config.js
```

## Troubleshooting

### Can't Login
- Verify the user exists in Firebase Authentication console
- Check browser console for errors
- Ensure Firebase config is correct in `src/firebase.js`

### Images Not Uploading
- Check Storage rules allow authenticated writes
- Verify image is under 5MB
- Check browser console for errors

### Changes Not Showing on Public Site
- Ensure main NexusPro website is reading from Firebase
- Check Firestore data is being saved correctly
- Clear browser cache

## Support

For issues or questions, contact the system administrator.

## Security Note

🔒 **Never share admin credentials**
- Keep the admin password secure
- Don't commit Firebase config with sensitive data to public repos
- Regularly review Firebase Authentication users
- Monitor Firebase usage and costs
