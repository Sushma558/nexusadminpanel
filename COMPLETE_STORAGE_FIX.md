## 🔴 COMPLETE FIX for Firebase Storage Upload Error

You're on Blaze plan but still getting `storage/unknown` error. Here's the complete solution:

---

## ✅ STEP 1: Fix Storage Rules (CRITICAL)

**Go to:** https://console.firebase.google.com/project/nexuspro-52291/storage/rules

**Replace with these rules and PUBLISH:**

```plaintext
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

**Click the blue "Publish" button!**

---

## ✅ STEP 2: Check Payment Status

**Go to:** https://console.cloud.google.com/billing?project=nexuspro-52291

1. Look for any **"Payment declined"** or **"Action required"** warnings
2. If you see any warnings, click to **update payment method**
3. Make sure billing account is **ACTIVE** (not suspended/delinquent)

---

## ✅ STEP 3: Grant Service Account Permissions

**Go to:** https://console.cloud.google.com/iam-admin/iam?project=nexuspro-52291

1. Find: `firebase-adminsdk-fbsvc@nexuspro-52291.iam.gserviceaccount.com`
2. Click the **pencil icon** (Edit)
3. Click **"+ ADD ANOTHER ROLE"**
4. Search and add: **"Storage Object Admin"**
5. Click **"SAVE"**

---

## ✅ STEP 4: Enable Storage API

**Go to:** https://console.cloud.google.com/apis/library/storage.googleapis.com?project=nexuspro-52291

1. Click **"ENABLE"** button (if not already enabled)
2. Wait 1-2 minutes for API to activate

---

## ✅ STEP 5: Test Again

After completing steps 1-4, run in PowerShell:

```powershell
node check-firebase-storage.js admin@gmail.com admin123
```

Should see: `✅ Upload successful!`

Then refresh your browser and try uploading an image.

---

## 🔍 Still Not Working?

If you still get errors after ALL steps above:

1. **Check exact error in browser console** (F12)
2. **Clear browser cache** (Ctrl+Shift+Delete)
3. **Restart dev server:**
   ```powershell
   # Stop current server (Ctrl+C)
   npm run dev
   ```
4. **Try in Incognito mode** (Ctrl+Shift+N)

---

## 📞 Last Resort: Direct Upload Test

If nothing works, the billing account might still have issues. Contact Firebase Support:
https://firebase.google.com/support/contact/troubleshooting

Or check Firebase Status: https://status.firebase.google.com/
