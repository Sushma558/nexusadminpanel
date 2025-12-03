@echo off
echo ========================================
echo Firebase Storage CORS Fix - Manual Method
echo ========================================
echo.
echo OPTION 1: Using Google Cloud Console (Web Browser)
echo ========================================
echo.
echo 1. Go to: https://console.cloud.google.com/storage/browser
echo.
echo 2. Find and click on bucket: nexuspro-52291.firebasestorage.app
echo.
echo 3. Click the "PERMISSIONS" tab at the top
echo.
echo 4. Click "ADD PRINCIPAL"
echo    - New principals: allUsers
echo    - Role: Storage Object Viewer
echo    - Click SAVE
echo.
echo 5. Click the three dots menu (⋮) on the bucket
echo.
echo 6. Click "Edit CORS configuration"
echo.
echo 7. Paste this JSON and SAVE:
echo.
echo [
echo   {
echo     "origin": ["*"],
echo     "method": ["GET", "HEAD", "PUT", "POST", "DELETE"],
echo     "responseHeader": ["Content-Type", "Authorization"],
echo     "maxAgeSeconds": 3600
echo   }
echo ]
echo.
echo ========================================
echo OPTION 2: Using REST API (Quick Fix)
echo ========================================
echo.
echo This script will set CORS using curl
echo.

set BUCKET=nexuspro-52291.firebasestorage.app
set CORS_FILE=cors.json

echo Checking if curl is available...
where curl >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] curl is not installed
    echo Please use OPTION 1 above
    pause
    exit /b 1
)

echo.
echo Reading Firebase service account...
if not exist nexuspro-52291-firebase-adminsdk-fbsvc-77db310098.json (
    echo [ERROR] Service account file not found
    pause
    exit /b 1
)

echo.
echo [INFO] You can also try this PowerShell command:
echo.
echo Set-Content -Path "cors-config.json" -Value '[{"origin":["*"],"method":["GET","HEAD","PUT","POST","DELETE"],"responseHeader":["Content-Type","Authorization"],"maxAgeSeconds":3600}]'
echo.
echo Then manually upload it in Google Cloud Console
echo.

pause
