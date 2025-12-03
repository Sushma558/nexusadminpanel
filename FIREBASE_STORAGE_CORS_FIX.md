# Fixing Firebase Storage CORS Error

## The Problem

You're seeing this error:
```
Access to XMLHttpRequest at 'https://firebasestorage.googleapis.com/...' from origin 'http://localhost:3001' 
has been blocked by CORS policy
```

This happens because Firebase Storage doesn't allow requests from your localhost by default.

## Solution: Apply CORS Configuration

### Step 1: Install Google Cloud SDK

1. **Download and Install** Google Cloud SDK from:
   https://cloud.google.com/sdk/docs/install

2. **Restart your terminal** after installation

3. **Authenticate** with your Google account:
   ```bash
   gcloud auth login
   ```
   Choose the Google account that owns your Firebase project.

4. **Set your project** (optional but recommended):
   ```bash
   gcloud config set project nexuspro-52291
   ```

### Step 2: Apply CORS Configuration

Run the provided setup script:
```bash
.\setup-storage-cors.bat
```

Or manually run:
```bash
gsutil cors set cors.json gs://nexuspro-52291.firebasestorage.app
```

### Step 3: Deploy Storage Security Rules

1. Go to Firebase Console: https://console.firebase.google.com/project/nexuspro-52291/storage/rules

2. Copy the contents of `storage.rules` and paste it in the Firebase Console

3. Click **Publish**

**OR** use Firebase CLI:
```bash
firebase deploy --only storage
```

## Verify the Fix

After applying CORS configuration:

1. **Wait 1-2 minutes** for changes to propagate
2. **Refresh your browser** (Ctrl+F5 or Cmd+Shift+R)
3. **Try uploading an image** again

## Alternative Solution: Quick Fix Without CORS Setup

If you can't install Google Cloud SDK right now, you can temporarily work around this by:

### Option A: Use Firebase Hosting Instead of Vite Dev Server

1. Build and deploy to Firebase Hosting:
   ```bash
   npm run build
   firebase deploy --only hosting
   ```

2. Access your app at: `https://nexuspro-52291.firebaseapp.com`
   (Firebase domains don't have CORS restrictions)

### Option B: Change Vite Dev Server Port (Not Recommended)

This doesn't fix CORS but might help if CORS was previously set for another port.

## Troubleshooting

### "gsutil: command not found"
- Google Cloud SDK is not installed or not in PATH
- Restart your terminal after installation
- On Windows, make sure to check "Update PATH" during installation

### "AccessDeniedException: 403"
- You're not authenticated or using wrong account
- Run: `gcloud auth login`
- Make sure you're using the Google account that owns the Firebase project

### "Still getting CORS error after applying config"
- Wait 1-2 minutes for changes to propagate
- Clear browser cache (Ctrl+Shift+Delete)
- Try in incognito/private window
- Check browser console for different error messages

### "Error: storage/unauthorized"
- Check Firebase Storage Rules are published
- Make sure you're logged in to the admin panel
- Check Firebase Console → Storage → Rules

## Understanding the Files

### `cors.json`
Defines which origins can access your Firebase Storage bucket and which HTTP methods are allowed.

### `storage.rules`
Firebase Security Rules that control who can read/write files. Currently configured to:
- Allow public read access (for website display)
- Allow authenticated admins to upload images
- Restrict file types to images only
- Limit file size to 5MB

### `setup-storage-cors.bat`
Automated script to apply CORS configuration using gsutil.

## Important Notes

⚠️ **Security Warning**: The current CORS config allows all origins (`*`). For production, you should restrict this to your actual domain:

```json
{
  "origin": ["https://yourdomain.com", "http://localhost:3001"],
  ...
}
```

✅ **Storage Rules**: Always keep storage rules restrictive. Current rules only allow authenticated users to upload.

## Still Having Issues?

1. Check Firebase Console → Storage → Files
   - Can you see the files there?
   - Are they in the correct folders?

2. Check Firebase Console → Storage → Rules
   - Are the rules published?
   - Is there a red error indicator?

3. Check browser console for full error details
   - Look for error.code (e.g., storage/unauthorized)
   - Check network tab for actual HTTP status codes

4. Verify authentication
   - Are you logged in?
   - Check: `auth.currentUser` in browser console

## Quick Reference Commands

```bash
# Authenticate
gcloud auth login

# Check current account
gcloud auth list

# Set project
gcloud config set project nexuspro-52291

# Apply CORS
gsutil cors set cors.json gs://nexuspro-52291.appspot.com

# Check current CORS
gsutil cors get gs://nexuspro-52291.appspot.com

# Deploy storage rules
firebase deploy --only storage
```
