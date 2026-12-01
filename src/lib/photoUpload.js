export const MAX_PHOTO_SIZE_BYTES = 20_000_000

const SUPPORTED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp'])
const SUPPORTED_IMAGE_EXTENSIONS = new Set(['jpg', 'jpeg', 'png', 'webp'])

export function validatePhotoFile(file) {
  if (!file) return 'Choose a photo to continue.'
  if (file.size === 0) return 'This file is empty. Choose another photo.'
  if (file.size > MAX_PHOTO_SIZE_BYTES) {
    return 'This photo is larger than the 20 MB limit. Choose a smaller file.'
  }

  const extension = file.name.split('.').pop()?.toLowerCase()
  const supportedType = SUPPORTED_IMAGE_TYPES.has(file.type.toLowerCase())
  const supportedExtension = SUPPORTED_IMAGE_EXTENSIONS.has(extension)

  if (!supportedType && !(file.type === '' && supportedExtension)) {
    return 'Choose a JPEG, PNG, or WebP photo.'
  }

  return ''
}

export function formatPhotoSize(bytes) {
  if (bytes < 1024) return `${bytes} bytes`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
