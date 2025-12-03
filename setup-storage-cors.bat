@echo off
echo ========================================
echo Firebase Storage CORS Setup
echo ========================================
echo.

REM Check if gsutil is installed
where gsutil >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] gsutil is not installed or not in PATH
    echo.
    echo Please install Google Cloud SDK from:
    echo https://cloud.google.com/sdk/docs/install
    echo.
    echo After installation, run: gcloud init
    pause
    exit /b 1
)

echo [Step 1] Checking authentication...
gcloud auth list

echo.
echo [Step 2] Setting CORS configuration for Firebase Storage...
echo This will allow your localhost:3001 to upload images.
echo.

gsutil cors set cors.json gs://nexuspro-52291.firebasestorage.app

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo [SUCCESS] CORS configuration applied!
    echo ========================================
    echo.
    echo You can now upload images from localhost:3001
    echo.
) else (
    echo.
    echo [ERROR] Failed to set CORS configuration
    echo.
    echo Make sure you are authenticated with the correct Google account:
    echo   gcloud auth login
    echo.
    echo And that you have permission to modify the storage bucket.
    echo.
    echo If you see permission errors, try:
    echo   gsutil cors set cors.json gs://nexuspro-52291.firebasestorage.app
    echo.
)

pause
