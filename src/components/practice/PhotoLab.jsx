import { useEffect, useRef, useState } from 'react'
import {
  Aperture,
  Download,
  ImagePlus,
  RotateCcw,
  SlidersHorizontal
} from 'lucide-react'
import { formatPhotoSize, validatePhotoFile } from '../../lib/photoUpload'

const MAX_OUTPUT_EDGE = 2200

const DEFAULT_ADJUSTMENTS = {
  aperture: 16,
  shutter: 0,
  iso: 100,
  exposure: 0,
  whiteBalance: 5500
}

const APERTURE_VALUES = [1.8, 2.8, 4, 5.6, 8, 11, 16]
const SHUTTER_SPEEDS = [
  { value: 0, label: '1/1000 s' },
  { value: 1, label: '1/250 s' },
  { value: 2, label: '1/125 s' },
  { value: 3, label: '1/60 s' },
  { value: 4, label: '1/15 s' }
]

function clampChannel(value) {
  return Math.max(0, Math.min(255, value))
}

function drawSimulation(bitmap, canvas, settings) {
  const scale = Math.min(1, MAX_OUTPUT_EDGE / Math.max(bitmap.width, bitmap.height))
  const width = Math.max(1, Math.round(bitmap.width * scale))
  const height = Math.max(1, Math.round(bitmap.height * scale))
  canvas.width = width
  canvas.height = height

  const context = canvas.getContext('2d', { willReadFrequently: true })
  if (!context) throw new Error('This browser could not create an image canvas.')

  context.drawImage(bitmap, 0, 0, width, height)

  const image = context.getImageData(0, 0, width, height)
  const exposureGain = 2 ** settings.exposure
  const whiteBalanceShift = (settings.whiteBalance - 5500) / 1000
  const grainStrength = ((settings.iso - 100) / 3100) * 24

  for (let index = 0; index < image.data.length; index += 4) {
    const grain = grainStrength ? (Math.random() - 0.5) * grainStrength : 0
    image.data[index] = clampChannel(image.data[index] * exposureGain + whiteBalanceShift * 12 + grain)
    image.data[index + 1] = clampChannel(image.data[index + 1] * exposureGain + grain)
    image.data[index + 2] = clampChannel(image.data[index + 2] * exposureGain - whiteBalanceShift * 12 + grain)
  }
  context.putImageData(image, 0, 0)

  if (settings.shutter > 0) {
    const snapshot = document.createElement('canvas')
    snapshot.width = width
    snapshot.height = height
    const snapshotContext = snapshot.getContext('2d')
    if (!snapshotContext) throw new Error('This browser could not prepare the motion simulation.')
    snapshotContext.drawImage(canvas, 0, 0)

    const offset = Math.max(1, Math.round(Math.max(width, height) * 0.003 * settings.shutter))
    context.globalAlpha = 0.12
    for (const direction of [-2, -1, 1, 2]) {
      context.drawImage(snapshot, (direction * offset) / 2, 0)
    }
    context.globalAlpha = 1
  }

  const apertureAmount = (16 - settings.aperture) / 14.2
  if (apertureAmount > 0.02) {
    const blurred = document.createElement('canvas')
    blurred.width = width
    blurred.height = height
    const blurredContext = blurred.getContext('2d')
    if (!blurredContext) throw new Error('This browser could not prepare the aperture simulation.')

    const blurRadius = Math.min(14, Math.max(width, height) * 0.006 * apertureAmount)
    blurredContext.filter = `blur(${blurRadius}px)`
    blurredContext.drawImage(canvas, 0, 0)
    blurredContext.filter = 'none'

    const centerX = width / 2
    const centerY = height / 2
    const focusMask = blurredContext.createRadialGradient(
      centerX,
      centerY,
      Math.min(width, height) * 0.18,
      centerX,
      centerY,
      Math.max(width, height) * 0.72
    )
    focusMask.addColorStop(0, 'rgba(0, 0, 0, 0)')
    focusMask.addColorStop(0.55, `rgba(0, 0, 0, ${apertureAmount * 0.24})`)
    focusMask.addColorStop(1, `rgba(0, 0, 0, ${Math.min(0.72, apertureAmount * 0.72)})`)
    blurredContext.globalCompositeOperation = 'destination-in'
    blurredContext.fillStyle = focusMask
    blurredContext.fillRect(0, 0, width, height)
    blurredContext.globalCompositeOperation = 'source-over'
    context.drawImage(blurred, 0, 0)
  }
}

export default function PhotoLab() {
  const canvasRef = useRef(null)
  const inputRef = useRef(null)
  const bitmapRef = useRef(null)
  const renderTimerRef = useRef(null)
  const mountFrameRef = useRef(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const [fileName, setFileName] = useState('')
  const [fileSize, setFileSize] = useState(0)
  const [fileError, setFileError] = useState('')
  const [processingError, setProcessingError] = useState('')
  const [isDecoding, setIsDecoding] = useState(false)
  const [isRendering, setIsRendering] = useState(false)
  const [adjustments, setAdjustments] = useState(DEFAULT_ADJUSTMENTS)

  useEffect(() => () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
  }, [previewUrl])

  useEffect(() => () => {
    if (renderTimerRef.current !== null) clearTimeout(renderTimerRef.current)
    if (mountFrameRef.current !== null) cancelAnimationFrame(mountFrameRef.current)
    bitmapRef.current?.close()
  }, [])

  const queueRender = (bitmap, settings) => {
    if (!canvasRef.current) return
    if (renderTimerRef.current !== null) clearTimeout(renderTimerRef.current)
    setIsRendering(true)
    renderTimerRef.current = setTimeout(() => {
      renderTimerRef.current = null
      try {
        drawSimulation(bitmap, canvasRef.current, settings)
        setProcessingError('')
      } catch (error) {
        setProcessingError(
          error instanceof Error ? error.message : 'The photo could not be processed. Try another image.'
        )
      } finally {
        setIsRendering(false)
      }
    })
  }

  const handleFileChange = async (event) => {
    const input = event.currentTarget
    const file = input.files?.[0]
    if (!file) return

    const validationError = validatePhotoFile(file)
    if (validationError) {
      setFileError(validationError)
      input.value = ''
      return
    }

    setFileError('')
    setProcessingError('')
    setIsDecoding(true)
    let bitmap

    try {
      if (typeof createImageBitmap !== 'function') {
        throw new Error('Image processing is not supported by this browser.')
      }
      bitmap = await createImageBitmap(file)
      const nextPreviewUrl = URL.createObjectURL(file)
      bitmapRef.current?.close()
      bitmapRef.current = bitmap
      setPreviewUrl(nextPreviewUrl)
      setFileName(file.name)
      setFileSize(file.size)
      setAdjustments(DEFAULT_ADJUSTMENTS)
      if (mountFrameRef.current !== null) cancelAnimationFrame(mountFrameRef.current)
      mountFrameRef.current = requestAnimationFrame(() => {
        mountFrameRef.current = null
        queueRender(bitmap, DEFAULT_ADJUSTMENTS)
      })
    } catch (error) {
      bitmap?.close()
      setFileError(
        error instanceof Error ? error.message : 'This photo could not be opened. Choose another image.'
      )
    } finally {
      setIsDecoding(false)
      input.value = ''
    }
  }

  const updateAdjustment = (name, value) => {
    const nextAdjustments = { ...adjustments, [name]: value }
    setAdjustments(nextAdjustments)
    if (bitmapRef.current) queueRender(bitmapRef.current, nextAdjustments)
  }

  const resetAdjustments = () => {
    setAdjustments(DEFAULT_ADJUSTMENTS)
    if (bitmapRef.current) queueRender(bitmapRef.current, DEFAULT_ADJUSTMENTS)
  }

  const removePhoto = () => {
    if (renderTimerRef.current !== null) clearTimeout(renderTimerRef.current)
    if (mountFrameRef.current !== null) cancelAnimationFrame(mountFrameRef.current)
    renderTimerRef.current = null
    mountFrameRef.current = null
    bitmapRef.current?.close()
    bitmapRef.current = null
    setPreviewUrl('')
    setFileName('')
    setFileSize(0)
    setFileError('')
    setProcessingError('')
    setIsRendering(false)
    setAdjustments(DEFAULT_ADJUSTMENTS)
    if (inputRef.current) inputRef.current.value = ''
  }

  const downloadResult = () => {
    const canvas = canvasRef.current
    if (!canvas || !bitmapRef.current) return

    try {
      canvas.toBlob((blob) => {
        if (!blob) {
          setProcessingError('The edited photo could not be exported. Try again or use a smaller image.')
          return
        }

        const downloadUrl = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = downloadUrl
        link.download = 'photo-lab-simulation.jpg'
        document.body.appendChild(link)
        link.click()
        link.remove()
        setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000)
      }, 'image/jpeg', 0.92)
    } catch (error) {
      setProcessingError(
        error instanceof Error ? error.message : 'The edited photo could not be exported.'
      )
    }
  }

  const selectedShutter = SHUTTER_SPEEDS.find(({ value }) => value === adjustments.shutter)?.label

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[#DCD3C4] bg-[#E8E0D0] p-4 shadow-sm sm:p-7 space-y-5">
        <header className="flex flex-col gap-3 border-b border-[#DCD3C4] pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#C77B43]">
              <Aperture className="h-4 w-4" aria-hidden="true" />
              <span>Browser-side photo experiments</span>
            </div>
            <h2 className="font-serif text-xl font-bold text-[#242321] sm:text-2xl">Photo Lab</h2>
            <p className="max-w-2xl text-sm leading-relaxed text-[#6E675D]">
              Use your own JPEG, PNG, or WebP photo to explore how common camera settings can change its appearance.
            </p>
          </div>
          {previewUrl && (
            <button
              type="button"
              onClick={removePhoto}
              className="self-start rounded-lg border border-[#DCD3C4] bg-[#F2EBDD] px-3 py-2 text-xs font-mono uppercase tracking-wide text-[#242321] hover:bg-[#DDD4C3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#242321]"
            >
              Remove photo
            </button>
          )}
        </header>

        <div className="rounded-xl border border-[#C77B43]/40 bg-[#F2EBDD] p-4 text-sm leading-relaxed text-[#6E675D]">
          <strong className="text-[#242321]">Simulation only.</strong> These controls create visual approximations in your browser. They do not control a camera, recreate lens optics, or replace professional RAW editing. Your photo stays on this device; preview and export dimensions are capped at 2200 px on the longest edge.
        </div>

        <div className="space-y-2">
          <label htmlFor="photo-lab-upload" className="block text-xs font-mono font-bold uppercase tracking-wider text-[#242321]">
            Choose a photo
          </label>
          <input
            ref={inputRef}
            id="photo-lab-upload"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            disabled={isDecoding}
            aria-describedby="photo-lab-upload-help"
            className="block w-full text-xs text-[#6E675D] file:mr-3 file:rounded-lg file:border-0 file:bg-[#242321] file:px-4 file:py-2.5 file:font-mono file:text-xs file:font-bold file:uppercase file:tracking-wide file:text-[#F2EBDD] hover:file:bg-[#3D3A36] disabled:opacity-60"
          />
          <p id="photo-lab-upload-help" className="text-[11px] leading-relaxed text-[#6E675D]">
            JPEG, PNG, or WebP · maximum 20 MB (20,000,000 bytes) per photo.
          </p>
          {fileError && <p role="alert" className="text-sm font-medium text-[#991B1B]">{fileError}</p>}
          {isDecoding && <p role="status" aria-live="polite" className="text-xs text-[#6E675D]">Opening your photo…</p>}
        </div>

        {previewUrl ? (
          <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-2">
            <figure className="min-w-0 space-y-2">
              <figcaption className="flex items-center justify-between gap-2 text-xs font-mono uppercase tracking-wider text-[#6E675D]">
                <span>Original</span>
                <span className="max-w-[65%] truncate text-right normal-case">{fileName} · {formatPhotoSize(fileSize)}</span>
              </figcaption>
              <img
                src={previewUrl}
                alt={`Original photo: ${fileName}`}
                className="max-h-[70vh] w-full rounded-xl border border-[#DCD3C4] bg-[#242321] object-contain"
              />
            </figure>

            <figure className="min-w-0 space-y-2">
              <figcaption className="flex items-center justify-between gap-2 text-xs font-mono uppercase tracking-wider text-[#6E675D]">
                <span>Simulated result</span>
                <span>{isRendering ? 'Updating…' : 'Preview'}</span>
              </figcaption>
              <canvas
                ref={canvasRef}
                role="img"
                aria-label={`Simulated photo result for ${fileName}`}
                aria-busy={isRendering}
                className="block max-h-[70vh] w-full rounded-xl border border-[#DCD3C4] bg-[#242321] object-contain"
              />
            </figure>
          </div>
        ) : (
          <div className="flex min-h-44 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-[#C77B43]/60 bg-[#F2EBDD] px-5 py-8 text-center">
            <ImagePlus className="h-8 w-8 text-[#C77B43]" aria-hidden="true" />
            <p className="max-w-md text-sm leading-relaxed text-[#6E675D]">
              Choose a photo to see the original beside your live simulated result. Nothing is uploaded.
            </p>
          </div>
        )}

        {processingError && (
          <p role="alert" className="rounded-lg border border-[#991B1B]/30 bg-[#FEE2E2] p-3 text-sm text-[#7F1D1D]">
            {processingError}
          </p>
        )}

        <section aria-labelledby="photo-lab-controls-title" className="space-y-4 border-t border-[#DCD3C4] pt-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 id="photo-lab-controls-title" className="flex items-center gap-2 font-serif text-lg font-bold text-[#242321]">
                <SlidersHorizontal className="h-4 w-4 text-[#C77B43]" aria-hidden="true" />
                Experiment with settings
              </h3>
              <p className="text-xs leading-relaxed text-[#6E675D]">
                Each adjustment is an illustration, not a reconstruction of how a specific camera would behave.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={resetAdjustments}
                disabled={!previewUrl || isDecoding}
                className="inline-flex items-center gap-2 rounded-lg border border-[#DCD3C4] bg-[#F2EBDD] px-3 py-2 text-xs font-mono uppercase tracking-wide text-[#242321] transition-colors hover:bg-[#DDD4C3] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#242321]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
              <button
                type="button"
                onClick={downloadResult}
                disabled={!previewUrl || isDecoding || isRendering}
                className="inline-flex items-center gap-2 rounded-lg bg-[#242321] px-3 py-2 text-xs font-mono font-bold uppercase tracking-wide text-[#F2EBDD] transition-colors hover:bg-[#3D3A36] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C77B43] focus-visible:ring-offset-2"
              >
                <Download className="h-3.5 w-3.5 text-[#C77B43]" aria-hidden="true" />
                Download result
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <label htmlFor="photo-lab-aperture" className="space-y-1.5">
              <span className="flex items-center justify-between gap-2 text-xs font-mono font-bold text-[#242321]">
                Aperture
                <span className="font-normal text-[#6E675D]">f/{adjustments.aperture}</span>
              </span>
              <select
                id="photo-lab-aperture"
                value={adjustments.aperture}
                onChange={(event) => updateAdjustment('aperture', Number(event.target.value))}
                disabled={!previewUrl || isDecoding}
                className="w-full rounded-lg border border-[#DCD3C4] bg-[#F2EBDD] px-3 py-2.5 text-sm text-[#242321] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C77B43]"
              >
                {APERTURE_VALUES.map((value) => <option key={value} value={value}>f/{value}</option>)}
              </select>
              <span className="block text-[11px] leading-relaxed text-[#6E675D]">Lower f-numbers add a soft edge blur.</span>
            </label>

            <label htmlFor="photo-lab-shutter" className="space-y-1.5">
              <span className="flex items-center justify-between gap-2 text-xs font-mono font-bold text-[#242321]">
                Shutter speed
                <span className="font-normal text-[#6E675D]">{selectedShutter}</span>
              </span>
              <select
                id="photo-lab-shutter"
                value={adjustments.shutter}
                onChange={(event) => updateAdjustment('shutter', Number(event.target.value))}
                disabled={!previewUrl || isDecoding}
                className="w-full rounded-lg border border-[#DCD3C4] bg-[#F2EBDD] px-3 py-2.5 text-sm text-[#242321] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C77B43]"
              >
                {SHUTTER_SPEEDS.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
              </select>
              <span className="block text-[11px] leading-relaxed text-[#6E675D]">Slower settings add a subtle horizontal trail.</span>
            </label>

            <label htmlFor="photo-lab-iso" className="space-y-1.5">
              <span className="flex items-center justify-between gap-2 text-xs font-mono font-bold text-[#242321]">
                ISO
                <span className="font-normal text-[#6E675D]">{adjustments.iso}</span>
              </span>
              <input
                id="photo-lab-iso"
                type="range"
                min="100"
                max="3200"
                step="100"
                value={adjustments.iso}
                onChange={(event) => updateAdjustment('iso', Number(event.target.value))}
                disabled={!previewUrl || isDecoding}
                className="w-full accent-[#C77B43] disabled:opacity-50"
              />
              <span className="block text-[11px] leading-relaxed text-[#6E675D]">Higher ISO adds visible grain.</span>
            </label>

            <label htmlFor="photo-lab-exposure" className="space-y-1.5">
              <span className="flex items-center justify-between gap-2 text-xs font-mono font-bold text-[#242321]">
                Exposure
                <span className="font-normal text-[#6E675D]">{adjustments.exposure > 0 ? '+' : ''}{adjustments.exposure.toFixed(1)} EV</span>
              </span>
              <input
                id="photo-lab-exposure"
                type="range"
                min="-2"
                max="2"
                step="0.1"
                value={adjustments.exposure}
                onChange={(event) => updateAdjustment('exposure', Number(event.target.value))}
                disabled={!previewUrl || isDecoding}
                className="w-full accent-[#C77B43] disabled:opacity-50"
              />
              <span className="block text-[11px] leading-relaxed text-[#6E675D]">Adjust simulated brightness from −2 to +2 EV.</span>
            </label>

            <label htmlFor="photo-lab-white-balance" className="space-y-1.5">
              <span className="flex items-center justify-between gap-2 text-xs font-mono font-bold text-[#242321]">
                White balance
                <span className="font-normal text-[#6E675D]">{adjustments.whiteBalance} K</span>
              </span>
              <input
                id="photo-lab-white-balance"
                type="range"
                min="3000"
                max="7500"
                step="100"
                value={adjustments.whiteBalance}
                onChange={(event) => updateAdjustment('whiteBalance', Number(event.target.value))}
                disabled={!previewUrl || isDecoding}
                className="w-full accent-[#C77B43] disabled:opacity-50"
              />
              <span className="block text-[11px] leading-relaxed text-[#6E675D]">Move warmer or cooler from a neutral 5500 K.</span>
            </label>
          </div>

          {isRendering && (
            <p role="status" aria-live="polite" className="text-xs text-[#6E675D]">
              Updating the local preview…
            </p>
          )}
        </section>
      </section>
    </div>
  )
}
