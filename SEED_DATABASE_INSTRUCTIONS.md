# Database Seeding Instructions

## Option 1: Automatic Upload & Seed (Recommended)

This will upload all images from your nexuspro/src/assets folder to Firebase Storage and create the database entries automatically.

### Steps:

1. **Install Node.js dependencies** (if not already done):
   ```powershell
   cd C:\Users\USER\Documents\nexusadminpanel
   npm install
   ```

2. **Run the seeding script**:
   ```powershell
   node seed-database.js
   ```

This script will:
- Upload all image files to Firebase Storage
- Generate permanent download URLs
- Create Firestore documents for all pages (homepage, bedroom, living room, etc.)
- Populate with default titles, descriptions, and image URLs

⏱️ **Time required**: 5-10 minutes depending on internet speed

---

## Option 2: Manual Upload via Admin Panel

If you prefer to have more control:

1. **Login to Admin Panel**: http://localhost:5174
   - Email: admin@nexuspro.com
   - Password: (your admin password)

2. **Go to each section** and upload images one by one using the ImageUploader component

3. **Fill in titles and descriptions** for each section

4. **Click "Save Changes"** for each page

⏱️ **Time required**: 30-60 minutes

---

## Current Status

✅ **Homepage Content Manager** - Already populated with default data including:
- 4 Hero slides with images and titles
- 4 Service cards with images, icons, and titles
- 6 Inspiration gallery designs with labels
- 3 Testimonials with customer reviews

🔲 **Other Pages** - Need to be populated either by running the seed script or manual upload

---

## Firebase Storage Structure

Images will be organized in Firebase Storage like this:

```
nexuspro-52291/
├── homepage/
│   ├── hero/
│   │   ├── home1.png
│   │   ├── home2.png
│   │   ├── home3.png
│   │   └── home4.png
│   ├── services/
│   │   ├── homeservice1.png
│   │   ├── homeservice2.png
│   │   ├── homeservice3.png
│   │   └── homeservice4.png
│   ├── service-icons/
│   │   ├── a.png
│   │   ├── a1.png
│   │   ├── a2.png
│   │   └── a3.png
│   └── inspiration/
│       ├── design1.png
│       ├── design2.png
│       ├── design3.png
│       ├── design4.png
│       ├── design5.png
│       └── design6.png
├── bedroom/
│   ├── hero/
│   ├── bed/
│   ├── dressing/
│   └── wardrobe/
├── livingroom/
│   ├── hero/
│   └── main/
└── [other sections...]
```

---

## Troubleshooting

### If seed script fails:

1. **Check Firebase configuration** in `src/firebase.js`
2. **Verify nexuspro folder location** - script expects it at `C:\Users\USER\Documents\nexuspro`
3. **Check Firebase Storage rules** - ensure writes are allowed for authenticated users
4. **Check internet connection** - large file uploads require stable connection

### If images don't display in admin panel:

1. **Check browser console** for errors (F12)
2. **Verify Firebase Storage permissions**
3. **Check that image URLs are valid** - they should start with `https://firebasestorage.googleapis.com/`
4. **Try refreshing the page** (Ctrl+R)

---

## Next Steps After Seeding

1. ✅ Login to admin panel
2. ✅ Verify all images are displayed correctly
3. ✅ Edit any titles/descriptions as needed
4. ✅ Test image upload/delete functionality
5. ✅ Integrate with main NexusPro website to fetch from Firebase
