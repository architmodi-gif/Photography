import { useState, useMemo } from 'react'
import {
  Sliders,
  Sun,
  Eye,
  Camera,
  RotateCcw,
  Info,
  HelpCircle,
  Zap,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react'

// Standard photographic optical stops
const APERTURES = [
  { value: 1.4, label: 'ƒ/1.4', dof: 'Shallow depth of field', blurPx: 14 },
  { value: 2.0, label: 'ƒ/2.0', dof: 'Shallow depth of field', blurPx: 10 },
  { value: 2.8, label: 'ƒ/2.8', dof: 'Shallow depth of field', blurPx: 7 },
  { value: 4.0, label: 'ƒ/4.0', dof: 'Moderate depth of field', blurPx: 4.5 },
  { value: 5.6, label: 'ƒ/5.6', dof: 'Moderate depth of field', blurPx: 2.5 },
  { value: 8.0, label: 'ƒ/8.0', dof: 'Greater depth of field', blurPx: 1 },
  { value: 11.0, label: 'ƒ/11', dof: 'Greater depth of field', blurPx: 0 },
  { value: 16.0, label: 'ƒ/16', dof: 'Greater depth of field', blurPx: 0 },
  { value: 22.0, label: 'ƒ/22', dof: 'Greater depth of field; detail may soften', blurPx: 0 }
]

const SHUTTERS = [
  { value: 1 / 4000, label: '1/4000s', motion: 'Very fast shutter; brief exposure', motionBlurPx: 0 },
  { value: 1 / 2000, label: '1/2000s', motion: 'Fast shutter; brief exposure', motionBlurPx: 0 },
  { value: 1 / 1000, label: '1/1000s', motion: 'Fast shutter can reduce motion blur', motionBlurPx: 0 },
  { value: 1 / 500, label: '1/500s', motion: 'Short exposure time', motionBlurPx: 0 },
  { value: 1 / 250, label: '1/250s', motion: 'Short exposure time', motionBlurPx: 0 },
  { value: 1 / 125, label: '1/125s', motion: 'Camera shake depends on steadiness and equipment', motionBlurPx: 0.5 },
  { value: 1 / 60, label: '1/60s', motion: 'Some movement may blur', motionBlurPx: 2 },
  { value: 1 / 30, label: '1/30s', motion: 'Movement may blur', motionBlurPx: 5 },
  { value: 1 / 15, label: '1/15s', motion: 'Moving subjects may blur', motionBlurPx: 9 },
  { value: 1 / 8, label: '1/8s', motion: 'Longer exposure can show movement', motionBlurPx: 14 },
  { value: 1 / 4, label: '1/4s', motion: 'Long exposure can show movement', motionBlurPx: 20 },
  { value: 1 / 2, label: '1/2s', motion: 'Long exposure; keep the camera steady', motionBlurPx: 28 },
  { value: 1.0, label: '1.0s', motion: 'Long exposure; keep the camera steady', motionBlurPx: 38 }
]

const ISOS = [
  { value: 100, label: 'ISO 100', noise: 'Lower ISO setting', noiseOpacity: 0 },
  { value: 200, label: 'ISO 200', noise: 'Lower ISO setting', noiseOpacity: 0.03 },
  { value: 400, label: 'ISO 400', noise: 'Noise may become more visible', noiseOpacity: 0.08 },
  { value: 800, label: 'ISO 800', noise: 'Noise may become more visible', noiseOpacity: 0.16 },
  { value: 1600, label: 'ISO 1600', noise: 'Noise may become more visible', noiseOpacity: 0.28 },
  { value: 3200, label: 'ISO 3200', noise: 'Noise and processing artifacts may become visible', noiseOpacity: 0.44 },
  { value: 6400, label: 'ISO 6400', noise: 'Noise and processing artifacts may become more visible', noiseOpacity: 0.65 }
]

// Preset lighting environments (Target EV at ISO 100)
const SCENES = [
  {
    id: 'daylight',
    name: 'Bright Sunlit Plaza',
    targetEv: 14,
    description: 'Simulated bright daylight scene.',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    subject: 'Stone architecture and street pedestrian'
  },
  {
    id: 'golden',
    name: 'Golden Hour Sunset',
    targetEv: 10,
    description: 'Simulated warm, low-angle sunlight.',
    image: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=1200&q=80',
    subject: 'Silhouette figure against warm amber glow'
  },
  {
    id: 'overcast',
    name: 'Overcast Urban Alley',
    targetEv: 8,
    description: 'Simulated overcast light between buildings.',
    image: 'https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=1200&q=80',
    subject: 'Wet pavement and architectural reflections'
  },
  {
    id: 'dusk',
    name: 'Blue-hour street scene',
    targetEv: 5,
    description: 'Simulated dim street lighting at dusk.',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80',
    subject: 'Night cafe neon and deep indigo sky'
  }
]

export default function VirtualCameraSimulator() {
  const [sceneIndex, setSceneIndex] = useState(0)
  const [apertureIdx, setApertureIdx] = useState(3) // ƒ/4.0
  const [shutterIdx, setShutterIdx] = useState(4) // 1/250s
  const [isoIdx, setIsoIdx] = useState(0) // ISO 100

  const currentScene = SCENES[sceneIndex]
  const currentAperture = APERTURES[apertureIdx]
  const currentShutter = SHUTTERS[shutterIdx]
  const currentIso = ISOS[isoIdx]

  // EV Math: EV_S = log2(N^2 / t) - log2(S / 100)
  // EV_100 = log2(N^2 / t)
  const evSettings = useMemo(() => {
    const N = currentAperture.value
    const t = currentShutter.value
    const S = currentIso.value
    const ev100 = Math.log2((N * N) / t)
    const evIsoComp = Math.log2(S / 100)
    // Relative exposure EV delivered to sensor
    return ev100 - evIsoComp
  }, [currentAperture, currentShutter, currentIso])

  // Delta EV = scene target - settings EV
  // If scene is EV 14 and settings are EV 14 -> delta is 0 (balanced)
  // If settings EV is higher (e.g. 16, smaller aperture or faster shutter) -> underexposed (delta is negative)
  // If settings EV is lower (e.g. 12, larger aperture or slower shutter) -> overexposed (delta is positive)
  const deltaEv = useMemo(() => {
    return currentScene.targetEv - evSettings
  }, [currentScene.targetEv, evSettings])

  // Clamp exposure needle between -3.0 and +3.0
  const needleValue = Math.max(Math.min(deltaEv, 3.0), -3.0)

  // Calculate CSS filters to simulate the actual sensor optical output
  const brightness = useMemo(() => {
    // 1 EV difference roughly halves or doubles perceived light
    // Delta EV 0 -> 1.0 (100% normal brightness)
    // Delta EV +1 -> 1.5, +2 -> 2.2, +3 -> 3.0 (overexposed blown highlights)
    // Delta EV -1 -> 0.65, -2 -> 0.35, -3 -> 0.15 (underexposed crushed shadows)
    return Math.max(Math.min(Math.pow(1.5, deltaEv), 3.0), 0.12)
  }, [deltaEv])

  const contrast = useMemo(() => {
    // Overexposed loses contrast; heavy underexposure crushes contrast into muddy blacks
    if (deltaEv > 1.5) return Math.max(1.3 - (deltaEv - 1.5) * 0.4, 0.6)
    if (deltaEv < -1.5) return Math.max(1.2 - Math.abs(deltaEv + 1.5) * 0.3, 0.5)
    return 1.15
  }, [deltaEv])

  const handleResetToBalanced = () => {
    let bestMatch = { difference: Infinity, apertureIdx: 0, shutterIdx: 0, isoIdx: 0 }

    APERTURES.forEach((aperture, nextApertureIdx) => {
      SHUTTERS.forEach((shutter, nextShutterIdx) => {
        ISOS.forEach((iso, nextIsoIdx) => {
          const exposureValue = Math.log2((aperture.value ** 2) / shutter.value) - Math.log2(iso.value / 100)
          const difference = Math.abs(currentScene.targetEv - exposureValue)
          if (difference < bestMatch.difference) {
            bestMatch = { difference, apertureIdx: nextApertureIdx, shutterIdx: nextShutterIdx, isoIdx: nextIsoIdx }
          }
        })
      })
    })

    setApertureIdx(bestMatch.apertureIdx)
    setShutterIdx(bestMatch.shutterIdx)
    setIsoIdx(bestMatch.isoIdx)
  }

  return (
    <div className="bg-[#1C1B19] text-[#F2EBDD] rounded-2xl border border-[#DCD3C4] shadow-2xl overflow-hidden p-4 sm:p-7 space-y-6">
      {/* Simulator Masthead */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#33312D] pb-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-xs font-mono text-[#C77B43] uppercase tracking-widest font-bold">
            <Sliders className="w-3.5 h-3.5" />
            <span>SIMULATED CAMERA SCENE</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#F2EBDD]">
            Virtual Camera Simulator
          </h2>
          <p className="text-xs text-[#A39A8E]">
            Change the settings to see an illustration of how aperture, shutter speed, and ISO can affect a photo. This is not a live camera preview.
          </p>
        </div>

        {/* Scene Environment Selector */}
        <div className="flex items-center space-x-2 shrink-0">
          <span className="text-[11px] font-mono text-[#A39A8E] hidden md:inline">SCENE:</span>
          <select
            value={sceneIndex}
            onChange={(e) => setSceneIndex(Number(e.target.value))}
            className="bg-[#242321] text-[#F2EBDD] border border-[#3D3A36] rounded-lg px-3 py-1.5 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#C77B43]"
          >
            {SCENES.map((scene, idx) => (
              <option key={scene.id} value={idx}>
                {scene.name} (Simulated light)
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Layout: Viewfinder on Left, Control Panel on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Viewfinder Canvas (7 cols on desktop) */}
        <div className="lg:col-span-7 space-y-3">
          {/* Viewfinder Frame with Live Optical Simulation */}
          <div className="relative aspect-[4/3] sm:aspect-[16/10] rounded-xl overflow-hidden bg-[#0A0A09] border-2 border-[#33312D] shadow-inner select-none">
            {/* Base Reference Photograph */}
            <img
              src={currentScene.image}
              alt={currentScene.name}
              className="w-full h-full object-cover transition-all duration-150"
              style={{
                filter: `brightness(${brightness}) contrast(${contrast}) blur(${currentShutter.motionBlurPx}px)`
              }}
            />

            {/* Simulated Depth-of-Field Bokeh Layer (Outer vignette blur when aperture is wide) */}
            {currentAperture.blurPx > 0 && (
              <div
                className="absolute inset-0 pointer-events-none transition-all duration-150"
                style={{
                  backdropFilter: `blur(${currentAperture.blurPx * 0.4}px)`,
                  maskImage: 'radial-gradient(circle at 50% 50%, transparent 35%, black 85%)',
                  WebkitMaskImage: 'radial-gradient(circle at 50% 50%, transparent 35%, black 85%)'
                }}
              />
            )}

            {/* Simulated Chromatic Sensor Noise / Film Grain Layer */}
            {currentIso.noiseOpacity > 0 && (
              <div
                className="absolute inset-0 pointer-events-none mix-blend-screen opacity-90 transition-opacity duration-150"
                style={{
                  backgroundColor: `rgba(255, 255, 255, ${currentIso.noiseOpacity * 0.15})`,
                  backgroundImage: `radial-gradient(rgba(255,255,255,${currentIso.noiseOpacity}) 1px, transparent 0)`,
                  backgroundSize: '4px 4px'
                }}
              />
            )}

            {/* Top Viewfinder HUD Overlay */}
            <div className="absolute top-3 inset-x-3 flex items-center justify-between text-[11px] font-mono text-[#F2EBDD] bg-[#242321]/80 backdrop-blur-sm px-3 py-1.5 rounded border border-[#3D3A36]">
              <div className="flex items-center space-x-3">
                <span className="text-[#C77B43] font-bold">SIMULATED SCENE</span>
                <span>&bull;</span>
                <span className="text-[#DCD3C4]">{currentScene.name}</span>
              </div>
              <div className="text-[10px] text-[#A39A8E]">
                SIMULATOR TARGET: <span className="text-[#F2EBDD] font-bold">EV {currentScene.targetEv}</span>
              </div>
            </div>

            {/* Center Focus Box */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
              <div className="w-14 h-14 border border-[#F2EBDD]/50 rounded-sm relative">
                <div className="absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2 border-[#C77B43]" />
                <div className="absolute -top-1 -right-1 w-2 h-2 border-t-2 border-r-2 border-[#C77B43]" />
                <div className="absolute -bottom-1 -left-1 w-2 h-2 border-b-2 border-l-2 border-[#C77B43]" />
                <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 border-[#C77B43]" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#C77B43] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
            </div>

            {/* Exposure Status Banner (Blown / Crushed warning) */}
            {deltaEv >= 2.0 && (
              <div className="absolute bottom-12 inset-x-4 bg-[#DC2626]/90 text-white text-xs font-mono py-1 px-3 rounded flex items-center justify-center space-x-2">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Very bright in this simulation; highlights may lose detail (+{deltaEv.toFixed(1)} EV)</span>
              </div>
            )}
            {deltaEv <= -2.0 && (
              <div className="absolute bottom-12 inset-x-4 bg-[#2563EB]/90 text-white text-xs font-mono py-1 px-3 rounded flex items-center justify-center space-x-2">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Very dark in this simulation; shadows may lose detail ({deltaEv.toFixed(1)} EV)</span>
              </div>
            )}
            {Math.abs(deltaEv) < 0.5 && (
              <div className="absolute bottom-12 inset-x-4 bg-[#166534]/90 text-white text-xs font-mono py-1 px-3 rounded flex items-center justify-center space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>NEAR THE SIMULATOR TARGET (±0.0 EV)</span>
              </div>
            )}

            {/* Bottom HUD Settings Bar */}
            <div className="absolute bottom-3 inset-x-3 bg-[#242321]/90 backdrop-blur-sm px-3 py-1.5 rounded border border-[#3D3A36] flex items-center justify-between font-mono text-xs">
              <div className="flex items-center space-x-3">
                <span className="text-[#C77B43] font-bold">{currentAperture.label}</span>
                <span className="text-[#F2EBDD] font-bold">{currentShutter.label}</span>
                <span className="text-[#F2EBDD] font-bold">{currentIso.label}</span>
              </div>
              <div className="text-[11px] text-[#A39A8E]">
                OUTPUT: <span className="text-[#F2EBDD]">EV {evSettings.toFixed(1)}</span>
              </div>
            </div>
          </div>

          {/* Analog Light Meter Needle Bar */}
          <div className="bg-[#242321] p-3 rounded-xl border border-[#33312D] space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-[#A39A8E] flex items-center space-x-1.5">
                <Sun className="w-3.5 h-3.5 text-[#C77B43]" />
                <span>EXPOSURE DIFFERENCE</span>
              </span>
              <span
                className={`font-bold ${
                  Math.abs(deltaEv) < 0.5
                    ? 'text-[#22C55E]'
                    : Math.abs(deltaEv) <= 1.5
                    ? 'text-[#C77B43]'
                    : 'text-[#DC2626]'
                }`}
              >
                {deltaEv > 0 ? `+${deltaEv.toFixed(1)}` : deltaEv.toFixed(1)} EV
              </span>
            </div>

            {/* Light meter scale bar (-3 to +3) */}
            <div className="relative pt-3 pb-1">
              <div className="h-1 bg-[#383531] rounded-full relative">
                {/* Center zero point */}
                <div className="absolute left-1/2 -top-1 w-0.5 h-3 bg-[#DCD3C4]" />
                {/* Major stop notches */}
                <div className="absolute left-[16.6%] -top-0.5 w-0.5 h-2 bg-[#6E675D]" />
                <div className="absolute left-[33.3%] -top-0.5 w-0.5 h-2 bg-[#6E675D]" />
                <div className="absolute left-[66.6%] -top-0.5 w-0.5 h-2 bg-[#6E675D]" />
                <div className="absolute left-[83.3%] -top-0.5 w-0.5 h-2 bg-[#6E675D]" />

                {/* Moving Indicator Needle */}
                <div
                  className="absolute -top-2 w-3 h-5 -translate-x-1/2 transition-all duration-200"
                  style={{
                    left: `${((needleValue + 3) / 6) * 100}%`
                  }}
                >
                  <div className="w-3 h-3 rounded-full bg-[#C77B43] border border-white shadow-md mx-auto" />
                  <div className="w-0.5 h-2 bg-[#C77B43] mx-auto" />
                </div>
              </div>

              {/* Tick labels */}
              <div className="flex justify-between text-[10px] font-mono text-[#6E675D] pt-3 px-1">
                <span>-3 (Dark)</span>
                <span>-2</span>
                <span>-1</span>
                <span className="text-[#F2EBDD] font-bold">0 (Balanced)</span>
                <span>+1</span>
                <span>+2</span>
                <span>+3 (Bright)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Controls Station (5 cols on desktop) */}
        <div className="lg:col-span-5 bg-[#242321] p-4 sm:p-5 rounded-xl border border-[#33312D] space-y-5">
          <div className="flex items-center justify-between border-b border-[#383531] pb-3">
            <span className="font-mono text-xs uppercase tracking-wider text-[#C77B43] font-bold">
              Manual Exposure Controls
            </span>
            <button
              type="button"
              onClick={handleResetToBalanced}
              className="text-xs font-mono text-[#A39A8E] hover:text-[#F2EBDD] flex items-center space-x-1 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset exposure</span>
            </button>
          </div>

          {/* 1. Aperture Slider & Stops */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-[#DCD3C4] font-semibold">1. Aperture (Lens Iris)</span>
              <span className="text-[#C77B43] font-bold text-sm">{currentAperture.label}</span>
            </div>
            <input
              type="range"
              min={0}
              max={APERTURES.length - 1}
              value={apertureIdx}
              onChange={(e) => setApertureIdx(Number(e.target.value))}
              className="w-full accent-[#C77B43] cursor-pointer"
            />
            <div className="flex items-center justify-between text-[10px] font-mono text-[#A39A8E]">
              <span>ƒ/1.4 (Shallower depth of field)</span>
              <span>ƒ/22 (Greater depth of field)</span>
            </div>
            <p className="text-[11px] text-[#A39A8E] bg-[#1A1917] p-2 rounded border border-[#2D2A26]">
              <strong className="text-[#DCD3C4]">Illustrated effect:</strong> {currentAperture.dof}
            </p>
          </div>

          {/* 2. Shutter Speed Slider & Stops */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-[#DCD3C4] font-semibold">2. Shutter Speed (Exposure Time)</span>
              <span className="text-[#C77B43] font-bold text-sm">{currentShutter.label}</span>
            </div>
            <input
              type="range"
              min={0}
              max={SHUTTERS.length - 1}
              value={shutterIdx}
              onChange={(e) => setShutterIdx(Number(e.target.value))}
              className="w-full accent-[#C77B43] cursor-pointer"
            />
            <div className="flex items-center justify-between text-[10px] font-mono text-[#A39A8E]">
              <span>Faster shutter</span>
              <span>Slower shutter</span>
            </div>
            <p className="text-[11px] text-[#A39A8E] bg-[#1A1917] p-2 rounded border border-[#2D2A26]">
              <strong className="text-[#DCD3C4]">Illustrated effect:</strong> {currentShutter.motion}
            </p>
          </div>

          {/* 3. ISO Sensitivity Slider & Stops */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-[#DCD3C4] font-semibold">3. ISO Sensor Sensitivity</span>
              <span className="text-[#C77B43] font-bold text-sm">{currentIso.label}</span>
            </div>
            <input
              type="range"
              min={0}
              max={ISOS.length - 1}
              value={isoIdx}
              onChange={(e) => setIsoIdx(Number(e.target.value))}
              className="w-full accent-[#C77B43] cursor-pointer"
            />
            <div className="flex items-center justify-between text-[10px] font-mono text-[#A39A8E]">
              <span>Lower ISO</span>
              <span>Higher ISO</span>
            </div>
            <p className="text-[11px] text-[#A39A8E] bg-[#1A1917] p-2 rounded border border-[#2D2A26]">
              <strong className="text-[#DCD3C4]">Illustrated effect:</strong> {currentIso.noise}
            </p>
          </div>

          {/* Theoretical Physics Formula Card */}
          <div className="p-3 rounded-lg bg-[#141312] border border-[#2D2A26] font-mono text-[11px] space-y-1 text-[#A39A8E]">
            <div className="text-[#C77B43] font-bold">EXPOSURE EQUATION (APEX)</div>
            <div>EV = log₂(N² / t) - log₂(ISO / 100)</div>
            <div className="text-[10px] text-[#6E675D]">
              N = {currentAperture.value} &bull; t = {currentShutter.label} &bull; ISO = {currentIso.value}
            </div>
          </div>
        </div>
      </div>

      {/* Smartphone Physics Footnote Alert */}
      <div className="p-3.5 rounded-lg bg-[#242321] border border-[#33312D] text-xs text-[#A39A8E] flex items-start space-x-2.5">
        <Info className="w-4 h-4 text-[#C77B43] shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-[#F2EBDD]">About this simulation:</strong> The controls create a visual illustration of exposure effects; they do not model every camera or phone. Many phone cameras use fixed apertures, but camera hardware and processing vary by model.
        </p>
      </div>
    </div>
  )
}
