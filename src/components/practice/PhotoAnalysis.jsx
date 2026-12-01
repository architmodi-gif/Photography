import { useEffect, useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  ImagePlus,
  LoaderCircle,
  ScanLine,
  Upload
} from 'lucide-react'
import { formatPhotoSize, validatePhotoFile } from '../../lib/photoUpload'
import {
  analyzePhoto,
  PhotoAnalysisUnavailableError,
  isPhotoAnalysisResult
} from '../../services/photoAnalysisService'

const FEEDBACK_AREAS = [
  ['Composition', 'composition'],
  ['Lighting', 'lighting'],
  ['Exposure', 'exposure'],
  ['Focus', 'focus']
]

export default function PhotoAnalysis() {
  const [file, setFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const [fileError, setFileError] = useState('')
  const [isPreviewing, setIsPreviewing] = useState(false)
  const [status, setStatus] = useState('idle')
  const [analysis, setAnalysis] = useState(null)
  const [serviceError, setServiceError] = useState('')

  useEffect(() => () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
  }, [previewUrl])

  const handleFileChange = async (event) => {
    const input = event.currentTarget
    const selectedFile = input.files?.[0]
    if (!selectedFile) return

    const validationError = validatePhotoFile(selectedFile)
    if (validationError) {
      setFileError(validationError)
      input.value = ''
      return
    }

    setIsPreviewing(true)
    setFileError('')
    setStatus('idle')
    setAnalysis(null)
    setServiceError('')
    let nextPreviewUrl = ''

    try {
      nextPreviewUrl = URL.createObjectURL(selectedFile)
      const previewImage = new Image()
      previewImage.src = nextPreviewUrl
      await previewImage.decode()
      if (previewUrl) URL.revokeObjectURL(previewUrl)
      setPreviewUrl(nextPreviewUrl)
      setFile(selectedFile)
    } catch {
      if (nextPreviewUrl) URL.revokeObjectURL(nextPreviewUrl)
      setFileError('This photo could not be opened. It may be damaged or encoded in an unsupported way.')
    } finally {
      setIsPreviewing(false)
      input.value = ''
    }
  }

  const requestAnalysis = async () => {
    if (!file || status === 'loading') return

    setStatus('loading')
    setServiceError('')
    setAnalysis(null)

    try {
      const result = await analyzePhoto(file)
      if (!isPhotoAnalysisResult(result)) {
        throw new Error('The analysis service returned incomplete feedback. Please try again later.')
      }
      setAnalysis(result)
      setStatus('success')
    } catch (error) {
      if (error instanceof PhotoAnalysisUnavailableError) {
        setStatus('unavailable')
      } else {
        setServiceError(
          error instanceof Error ? error.message : 'The analysis request failed. Please try again.'
        )
        setStatus('error')
      }
    }
  }

  const removePhoto = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setPreviewUrl('')
    setFile(null)
    setFileError('')
    setServiceError('')
    setAnalysis(null)
    setStatus('idle')
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[#DCD3C4] bg-[#E8E0D0] p-4 shadow-sm sm:p-7 space-y-5">
        <header className="space-y-3 border-b border-[#DCD3C4] pb-4">
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#C77B43]">
            <ScanLine className="h-4 w-4" aria-hidden="true" />
            <span>Independent vision feedback</span>
          </div>
          <h2 className="font-serif text-xl font-bold text-[#242321] sm:text-2xl">AI Photo Analysis</h2>
          <p className="max-w-3xl text-sm leading-relaxed text-[#6E675D]">
            This is separate from the AI Photo Mentor learning preview. When connected, this feature will review your submitted photo for composition, lighting, exposure, focus, and practical improvements.
          </p>
        </header>

        <div className="flex items-start gap-3 rounded-xl border border-[#C77B43]/40 bg-[#F2EBDD] p-4 text-sm leading-relaxed text-[#6E675D]">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C77B43]" aria-hidden="true" />
          <p>
            <strong className="text-[#242321]">Service not connected.</strong> No vision-AI backend is configured. Your photo is previewed locally and is not sent anywhere. Analysis will remain unavailable until a secure backend is integrated.
          </p>
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="photo-analysis-upload" className="block text-xs font-mono font-bold uppercase tracking-wider text-[#242321]">
                Select a photograph
              </label>
              <input
                id="photo-analysis-upload"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                disabled={isPreviewing}
                aria-describedby="photo-analysis-upload-help"
                className="block w-full text-xs text-[#6E675D] file:mr-3 file:rounded-lg file:border-0 file:bg-[#242321] file:px-4 file:py-2.5 file:font-mono file:text-xs file:font-bold file:uppercase file:tracking-wide file:text-[#F2EBDD] hover:file:bg-[#3D3A36]"
              />
              <p id="photo-analysis-upload-help" className="text-[11px] text-[#6E675D]">
                JPEG, PNG, or WebP · maximum 20 MB (20,000,000 bytes).
              </p>
              {isPreviewing && <p role="status" aria-live="polite" className="text-xs text-[#6E675D]">Preparing your local preview…</p>}
              {fileError && <p role="alert" className="text-sm font-medium text-[#991B1B]">{fileError}</p>}
            </div>

            {previewUrl ? (
              <figure className="space-y-2">
                <figcaption className="flex items-center justify-between gap-2 text-xs font-mono uppercase tracking-wider text-[#6E675D]">
                  <span>Local preview</span>
                  <span className="max-w-[60%] truncate text-right normal-case">{file.name} · {formatPhotoSize(file.size)}</span>
                </figcaption>
                <img
                  src={previewUrl}
                  alt={`Photo submitted for future analysis: ${file.name}`}
                  className="max-h-[65vh] w-full rounded-xl border border-[#DCD3C4] bg-[#242321] object-contain"
                />
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={requestAnalysis}
                    disabled={status === 'loading' || isPreviewing}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#242321] px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wide text-[#F2EBDD] transition-colors hover:bg-[#3D3A36] disabled:cursor-wait disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C77B43] focus-visible:ring-offset-2"
                  >
                    {status === 'loading' ? <LoaderCircle className="h-4 w-4 animate-spin text-[#C77B43]" aria-hidden="true" /> : <Upload className="h-4 w-4 text-[#C77B43]" aria-hidden="true" />}
                    {status === 'loading' ? 'Requesting analysis…' : 'Request analysis'}
                  </button>
                  <button
                    type="button"
                    onClick={removePhoto}
                    disabled={isPreviewing}
                    className="rounded-lg border border-[#DCD3C4] bg-[#F2EBDD] px-4 py-2.5 text-xs font-mono uppercase tracking-wide text-[#242321] hover:bg-[#DDD4C3] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#242321]"
                  >
                    Remove photo
                  </button>
                </div>
              </figure>
            ) : (
              <div className="flex min-h-52 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-[#C77B43]/60 bg-[#F2EBDD] px-5 py-8 text-center">
                <ImagePlus className="h-8 w-8 text-[#C77B43]" aria-hidden="true" />
                <p className="max-w-sm text-sm leading-relaxed text-[#6E675D]">
                  Add a photo to create a local preview. The current service cannot send it for analysis.
                </p>
              </div>
            )}
          </div>

          <section aria-labelledby="analysis-output-title" className="min-w-0 space-y-4 rounded-xl border border-[#DCD3C4] bg-[#F2EBDD] p-4 sm:p-5">
            <div className="space-y-1 border-b border-[#DCD3C4] pb-3">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#C77B43]">Analysis output</span>
              <h3 id="analysis-output-title" className="font-serif text-lg font-bold text-[#242321]">Photography feedback</h3>
            </div>

            {status === 'idle' && (
              <p className="text-sm leading-relaxed text-[#6E675D]">
                {file ? 'Your photo is ready for a future analysis service.' : 'Select a photo to see its local preview here.'}
              </p>
            )}
            {status === 'loading' && (
              <p role="status" aria-live="polite" className="flex items-center gap-2 text-sm text-[#6E675D]">
                <LoaderCircle className="h-4 w-4 animate-spin text-[#C77B43]" aria-hidden="true" />
                Preparing the analysis request…
              </p>
            )}
            {status === 'unavailable' && (
              <div role="status" aria-live="polite" className="flex items-start gap-3 rounded-lg bg-[#E8E0D0] p-4 text-sm leading-relaxed text-[#6E675D]">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C77B43]" aria-hidden="true" />
                <p>AI Photo Analysis is unavailable because its secure vision service is not connected. Your photo was not uploaded.</p>
              </div>
            )}
            {status === 'error' && (
              <div role="alert" className="rounded-lg border border-[#991B1B]/30 bg-[#FEE2E2] p-4 text-sm leading-relaxed text-[#7F1D1D]">
                {serviceError}
              </div>
            )}
            {status === 'success' && analysis && (
              <div className="space-y-4">
                {FEEDBACK_AREAS.map(([label, key]) => (
                  <div key={key} className="space-y-1">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wide text-[#242321]">{label}</h4>
                    <p className="text-sm leading-relaxed text-[#6E675D]">{analysis[key]}</p>
                  </div>
                ))}
                <div className="space-y-2 border-t border-[#DCD3C4] pt-3">
                  <h4 className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wide text-[#242321]">
                    <CheckCircle2 className="h-4 w-4 text-[#C77B43]" aria-hidden="true" />
                    Suggestions to try
                  </h4>
                  <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-[#6E675D]">
                    {analysis.suggestions.map((suggestion, index) => <li key={`${index}-${suggestion}`}>{suggestion}</li>)}
                  </ul>
                </div>
              </div>
            )}
          </section>
        </div>
      </section>
    </div>
  )
}
