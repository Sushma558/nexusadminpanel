@echo off
echo ========================================
echo NexusPro Admin Panel - Firebase Setup
echo ========================================
echo.
echo This script will help you set up Firebase Authentication
echo.
echo Step 1: Creating Admin User
echo ----------------------------
echo 1. Opening Firebase Console...
start https://console.firebase.google.com/project/nexuspro-52291/authentication/users
echo.
echo 2. In the Firebase Console:
echo    - Click "Add User" button
echo    - Email: admin@nexuspro.com
echo    - Password: Create a secure password
echo    - Click "Add User"
echo.
pause
echo.
echo Step 2: Update Security Rules
echo ------------------------------
echo Opening Firestore Rules...
start https://console.firebase.google.com/project/nexuspro-52291/firestore/rules
echo.
echo Copy and paste these rules:
echo.
type firestore.rules.txt 2>nul || echo Check SETUP.md for Firestore rules
echo.
pause
echo.
echo Opening Storage Rules...
start https://console.firebase.google.com/project/nexuspro-52291/storage/rules
echo.
echo Copy and paste the Storage rules from SETUP.md
echo.
pause
echo.
echo Step 3: Starting Admin Panel
echo -----------------------------
echo Starting development server...
npm run dev
