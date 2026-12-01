export class PhotoAnalysisUnavailableError extends Error {
  constructor() {
    super('AI Photo Analysis is not connected yet. No photo was sent to an AI service.')
    this.name = 'PhotoAnalysisUnavailableError'
  }
}

export function isPhotoAnalysisResult(result) {
  const requiredTextFields = ['composition', 'lighting', 'exposure', 'focus']

  return Boolean(
    result &&
      requiredTextFields.every((field) => typeof result[field] === 'string') &&
      Array.isArray(result.suggestions) &&
      result.suggestions.every((suggestion) => typeof suggestion === 'string')
  )
}

export async function analyzePhoto(file) {
  if (!file) {
    throw new TypeError('A photo is required before requesting analysis.')
  }

  throw new PhotoAnalysisUnavailableError()
}
