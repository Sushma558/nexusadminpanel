import { useState, useRef, useEffect } from 'react'
import { ref, uploadBytesResumable, getDownloadURL, deleteObject } from 'firebase/storage'
import { storage, auth } from '../firebase'
import { FaUpload, FaTrash, FaTimes, FaImage } from 'react-icons/fa'
import './ImageUploader.css'

function ImageUploader({ 
  currentImage, 
  onImageUploaded, 
  storagePath, 
  label = "Upload Image",
  aspectRatio = "16/9"
}) {
  const [uploading, setUploading] = useState(false)
  const [preview, setPreview] = useState(currentImage || null)
  const [error, setError] = useState('')
  const fileInputRef = useRef(null)

  // Update preview when currentImage prop changes
  useEffect(() => {
    setPreview(currentImage || null)
  }, [currentImage])

  const handleFileSelect = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file')
      return
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('Image size should be less than 5MB')
      return
    }

    setError('')
    setUploading(true)

    try {
      // Check if user is authenticated
      if (!auth.currentUser) {
        setError('You must be logged in to upload images')
        setUploading(false)
        return
      }

      console.log('📤 Starting upload to:', storagePath)
      console.log('👤 User:', auth.currentUser.email)
      
      // Create storage reference with clean path
      const timestamp = Date.now()
      const fileExtension = file.name.split('.').pop()
      const fileName = `${timestamp}.${fileExtension}`
      
      // Clean the storage path
      const cleanPath = storagePath.replace(/^\/+|\/+$/g, '')
      const fullPath = `${cleanPath}/${fileName}`
      
      console.log('📁 Upload path:', fullPath)
      
      // Get ID token for authentication
      const token = await auth.currentUser.getIdToken(true)
      console.log('🔑 Got auth token')
      
      const storageRef = ref(storage, fullPath)

      // Add metadata with proper content type
      const metadata = {
        contentType: file.type,
        customMetadata: {
          uploadedBy: auth.currentUser.email,
          uploadedAt: new Date().toISOString(),
          originalName: file.name
        }
      }

      // Upload file using resumable upload
      console.log('⬆️ Uploading file...')
      const uploadTask = uploadBytesResumable(storageRef, file, metadata)

      // Wait for upload to complete
      await new Promise((resolve, reject) => {
        uploadTask.on(
          'state_changed',
          (snapshot) => {
            const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100
            console.log('Upload progress:', progress.toFixed(0) + '%')
          },
          (error) => {
            console.error('Upload error:', error)
            reject(error)
          },
          () => {
            console.log('✅ Upload complete!')
            resolve()
          }
        )
      })

      // Get download URL
      console.log('🔗 Getting download URL...')
      const downloadURL = await getDownloadURL(storageRef)
      console.log('✅ Upload successful! URL:', downloadURL)

      // Update preview
      setPreview(downloadURL)

      // Callback to parent
      onImageUploaded(downloadURL)

    } catch (error) {
      console.error('❌ Upload error:', error)
      console.error('Error code:', error.code)
      console.error('Error message:', error.message)
      
      if (error.code === 'storage/unauthorized') {
        setError('Upload failed: Not authorized. Check Storage Rules in Firebase Console.')
      } else if (error.code === 'storage/retry-limit-exceeded') {
        setError('Upload failed: Network error. Please try again.')
      } else if (error.code === 'storage/unknown') {
        setError('Upload failed: Check Firebase Storage Rules and CORS settings.')
      } else if (error.code === 'storage/canceled') {
        setError('Upload was canceled.')
      } else {
        setError(`Upload failed: ${error.message}`)
      }
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this image?')) {
      return
    }

    setUploading(true)
    try {
      if (preview && preview.includes('firebase')) {
        // Extract file path from Firebase Storage URL
        const urlParts = preview.split('/o/')
        if (urlParts.length > 1) {
          const pathPart = urlParts[1].split('?')[0]
          const filePath = decodeURIComponent(pathPart)
          console.log('🗑️ Deleting:', filePath)
          
          const imageRef = ref(storage, filePath)
          await deleteObject(imageRef)
          console.log('✅ Deleted successfully')
        }
      }

      setPreview(null)
      onImageUploaded('')
      setError('')
    } catch (error) {
      console.error('❌ Delete error:', error)
      if (error.code === 'storage/object-not-found') {
        // Image already deleted or doesn't exist
        setPreview(null)
        onImageUploaded('')
        setError('')
      } else {
        setError(`Failed to delete: ${error.message}`)
      }
    } finally {
      setUploading(false)
    }
  }

  const handleClearPreview = () => {
    setPreview(null)
    setError('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="image-uploader">
      <label className="uploader-label">{label}</label>
      
      <div className="uploader-container">
        {preview ? (
          <div className="preview-container" style={{ aspectRatio }}>
            <img 
              src={preview} 
              alt="Preview" 
              className="preview-image"
              onError={() => setPreview(null)}
            />
            <div className="preview-overlay">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="overlay-btn change-btn"
                disabled={uploading}
              >
                <FaUpload /> Change
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="overlay-btn delete-btn"
                disabled={uploading}
              >
                <FaTrash /> Delete
              </button>
            </div>
          </div>
        ) : (
          <div 
            className="upload-placeholder" 
            style={{ aspectRatio }}
            onClick={() => fileInputRef.current?.click()}
          >
            <FaImage className="placeholder-icon" />
            <p>Upload image</p>
            <span>Click to select a file (max 5MB)</span>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="file-input"
          disabled={uploading}
        />
      </div>

      {uploading && (
        <div className="upload-progress">
          <div className="progress-spinner"></div>
          <span>Uploading...</span>
        </div>
      )}

      {error && (
        <div className="upload-error">
          <span>⚠️ {error}</span>
          <button onClick={() => setError('')}><FaTimes /></button>
        </div>
      )}
    </div>
  )
}

export default ImageUploader
