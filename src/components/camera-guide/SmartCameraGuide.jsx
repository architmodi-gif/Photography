import { useState, useEffect, useCallback } from 'react'
import {
  Compass,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Sliders,
  Maximize2,
  Grid,
  Info,
  Smartphone
} from 'lucide-react'

export default function SmartCameraGuide() {
  const [hasSensor, setHasSensor] = useState(false)
  const [sensorActive, setSensorActive] = useState(false)
  const [permissionState, setPermissionState] = useState('prompt') // 'prompt' | 'granted' | 'denied' | 'unsupported'

  // Tilt values
  const [roll, setRoll] = useState(1.8) // Left/Right tilt in degrees
  const [pitch, setPitch] = useState(0) // Front/Back tilt in degrees
  const [aspectRatio, setAspectRatio] = useState('4:3') // '4:3' | '16:9' | '1:1'
  const [activeOverlay, setActiveOverlay] = useState('thirds') // 'none' | 'thirds' | 'crosshair' | 'architecture'

  // Handle device orientation event
  const handleOrientation = useCallback((e) => {
    if (e.gamma !== null && e.beta !== null) {
      setHasSensor(true)
      setSensorActive(true)
      // Gamma is left-to-right tilt in degrees [-90, 90]
      // Beta is front-to-back tilt in degrees [-180, 180]
      setRoll(Number(e.gamma.toFixed(1)))
      setPitch(Number(e.beta.toFixed(1)))
    }
  }, [])

  // Check if device orientation is supported
  useEffect(() => {
    if (typeof window !== 'undefined' && 'DeviceOrientationEvent' in window) {
      // Non-iOS or already permitted
      if (typeof DeviceOrientationEvent.requestPermission !== 'function') {
        window.addEventListener('deviceorientation', handleOrientation, true)
        setSensorActive(true)
      }
    } else {
      setPermissionState('unsupported')
    }

    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('deviceorientation', handleOrientation, true)
      }
    }
  }, [handleOrientation])

  // Request permission for iOS 13+ devices
  const requestSensorPermission = async () => {
    if (
      typeof DeviceOrientationEvent !== 'undefined' &&
      typeof DeviceOrientationEvent.requestPermission === 'function'
    ) {
      try {
        const response = await DeviceOrientationEvent.requestPermission()
        if (response === 'granted') {
          setPermissionState('granted')
          window.addEventListener('deviceorientation', handleOrientation, true)
          setSensorActive(true)
        } else {
          setPermissionState('denied')
        }
      } catch (err) {
        console.error('Error requesting orientation permission', err)
        setPermissionState('denied')
      }
    }
  }

  // Tilt classification
  const absRoll = Math.abs(roll)
  const isLevel = absRoll <= 0.8
  const isMinorTilt = absRoll > 0.8 && absRoll <= 2.5
  const isSevereTilt = absRoll > 2.5

  const getStatusColor = () => {
    if (isLevel) return 'text-[#22C55E]'
    if (isMinorTilt) return 'text-[#C77B43]'
    return 'text-[#DC2626]'
  }

  const getStatusBadge = () => {
    if (isLevel) {
      return {
        bg: 'bg-[#166534]',
        text: 'LEVEL',
        icon: CheckCircle2
      }
    }
    if (isMinorTilt) {
      return {
        bg: 'bg-[#B45309]',
        text: `SLIGHTLY TILTED: ${roll > 0 ? '+' : ''}${roll.toFixed(1)}°`,
        icon: AlertTriangle
      }
    }
    return {
      bg: 'bg-[#DC2626]',
      text: `TILTED: ${roll > 0 ? '+' : ''}${roll.toFixed(1)}°`,
      icon: AlertTriangle
    }
  }

  const statusBadge = getStatusBadge()
  const BadgeIcon = statusBadge.icon

  return (
    <div className="bg-[#1C1B19] text-[#F2EBDD] rounded-2xl border border-[#DCD3C4] shadow-2xl overflow-hidden p-4 sm:p-7 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#33312D] pb-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-xs font-mono text-[#C77B43] uppercase tracking-widest font-bold">
            <Compass className="w-3.5 h-3.5" />
            <span>LEVEL GUIDE</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#F2EBDD]">
            Smart Camera Guide
          </h2>
          <p className="text-xs text-[#A39A8E]">
            Use the level guide to practise keeping a horizon straight and compare how camera angle changes vertical lines.
          </p>
        </div>

        {/* Live Device Gyroscope Status Pill */}
        <div className="flex items-center space-x-2 shrink-0">
          {sensorActive && hasSensor ? (
            <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#166534]/40 border border-[#22C55E]/60 text-xs font-mono text-[#22C55E]">
              <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
              <span>DEVICE MOTION</span>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <span className="text-[11px] font-mono text-[#A39A8E] bg-[#242321] px-2.5 py-1 rounded border border-[#383531]">
                Manual tilt controls available
              </span>
              {typeof DeviceOrientationEvent !== 'undefined' &&
                typeof DeviceOrientationEvent.requestPermission === 'function' &&
                permissionState === 'prompt' && (
                  <button
                    type="button"
                    onClick={requestSensorPermission}
                    className="px-2.5 py-1 rounded bg-[#C77B43] text-[#242321] font-mono text-xs font-bold"
                  >
                    Enable motion access
                  </button>
                )}
            </div>
          )}
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* HUD Viewfinder (7 cols) */}
        <div className="lg:col-span-7 space-y-3">
          {/* Viewfinder Frame */}
          <div
            className={`relative rounded-xl overflow-hidden bg-[#0A0A09] border-2 border-[#33312D] shadow-inner select-none transition-all ${
              aspectRatio === '4:3'
                ? 'aspect-[4/3]'
                : aspectRatio === '16:9'
                ? 'aspect-[16/9]'
                : 'aspect-square'
            }`}
          >
            {/* Architectural Reference Photograph */}
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
              alt="Architectural alignment subject"
              className="w-full h-full object-cover transition-transform duration-100 filter contrast-105"
              style={{
                transform: `rotate(${roll}deg) scale(1.08)`
              }}
            />

            {/* SVG Compositional Overlays */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              {activeOverlay === 'thirds' && (
                <g stroke="rgba(242, 235, 221, 0.45)" strokeWidth="0.4" strokeDasharray="2,2">
                  <line x1="33.33" y1="0" x2="33.33" y2="100" />
                  <line x1="66.66" y1="0" x2="66.66" y2="100" />
                  <line x1="0" y1="33.33" x2="100" y2="33.33" />
                  <line x1="0" y1="66.66" x2="100" y2="66.66" />
                </g>
              )}

              {activeOverlay === 'crosshair' && (
                <g stroke="#C77B43" strokeWidth="0.5">
                  <line x1="50" y1="20" x2="50" y2="80" strokeDasharray="3,3" />
                  <line x1="20" y1="50" x2="80" y2="50" strokeDasharray="3,3" />
                  <circle cx="50" cy="50" r="8" fill="none" stroke="#F2EBDD" strokeWidth="0.5" />
                </g>
              )}

              {activeOverlay === 'architecture' && (
                <g stroke="rgba(199, 123, 67, 0.6)" strokeWidth="0.5" strokeDasharray="3,3">
                  {/* Vertical perspective guidelines */}
                  <line x1="20" y1="0" x2="20" y2="100" />
                  <line x1="50" y1="0" x2="50" y2="100" />
                  <line x1="80" y1="0" x2="80" y2="100" />
                </g>
              )}
            </svg>

            {/* ARTIFICIAL HORIZON LEVEL HUD (The Core Visual Feature) */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
              {/* Center fixed leveling reference bracket */}
              <div className="w-24 h-0.5 border-b border-[#F2EBDD]/40 relative flex items-center justify-between">
                <div className="w-2 h-2 -top-1 border-t-2 border-l-2 border-[#F2EBDD]/60" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#F2EBDD]/60 mx-auto" />
                <div className="w-2 h-2 -top-1 border-t-2 border-r-2 border-[#F2EBDD]/60" />
              </div>

              {/* Dynamic Rotating Horizon Line */}
              <div
                className="absolute w-48 sm:w-64 h-0.5 transition-transform duration-100 flex items-center justify-between"
                style={{
                  transform: `rotate(${-roll}deg)`
                }}
              >
                {/* Left wing */}
                <div
                  className={`h-1 flex-1 rounded-l transition-colors duration-150 ${
                    isLevel ? 'bg-[#22C55E]' : isMinorTilt ? 'bg-[#C77B43]' : 'bg-[#DC2626]'
                  }`}
                />
                {/* Center target circle bubble */}
                <div
                  className={`w-4 h-4 rounded-full border-2 mx-2 flex items-center justify-center transition-colors duration-150 ${
                    isLevel
                      ? 'border-[#22C55E] bg-[#22C55E]/30'
                      : isMinorTilt
                      ? 'border-[#C77B43] bg-[#C77B43]/30'
                      : 'border-[#DC2626] bg-[#DC2626]/30'
                  }`}
                >
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${
                      isLevel ? 'bg-[#22C55E]' : isMinorTilt ? 'bg-[#C77B43]' : 'bg-[#DC2626]'
                    }`}
                  />
                </div>
                {/* Right wing */}
                <div
                  className={`h-1 flex-1 rounded-r transition-colors duration-150 ${
                    isLevel ? 'bg-[#22C55E]' : isMinorTilt ? 'bg-[#C77B43]' : 'bg-[#DC2626]'
                  }`}
                />
              </div>
            </div>

            {/* Top Viewfinder Badge: Status */}
            <div className="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none">
              <div
                className={`text-[10px] sm:text-xs font-mono font-bold px-2.5 py-1 rounded shadow-md flex items-center space-x-1.5 text-white ${statusBadge.bg}`}
              >
                <BadgeIcon className="w-3.5 h-3.5" />
                <span>{statusBadge.text}</span>
              </div>

              <div className="bg-[#242321]/80 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] font-mono text-[#DCD3C4]">
                RATIO: {aspectRatio}
              </div>
            </div>

            {/* Bottom Tilt Degrees Badge */}
            <div className="absolute bottom-3 inset-x-3 flex items-center justify-between text-[11px] font-mono text-[#F2EBDD] bg-[#242321]/85 backdrop-blur-sm px-3 py-1.5 rounded border border-[#3D3A36]">
              <div>
                ROLL: <span className={`font-bold ${getStatusColor()}`}>{roll > 0 ? `+${roll}°` : `${roll}°`}</span>
              </div>
              <div className="text-[10px] text-[#A39A8E]">
                {isLevel
                  ? 'PERPENDICULAR OPTICAL AXIS'
                  : 'ROTATE PHONE TO ALIGN HORIZON'}
              </div>
            </div>
          </div>

          {/* Quick HUD Toolbar Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 bg-[#242321] p-3 rounded-xl border border-[#33312D] text-xs font-mono">
            {/* Aspect Ratio Picker */}
            <div className="flex items-center space-x-1.5">
              <span className="text-[#A39A8E] text-[11px]">RATIO:</span>
              {['4:3', '16:9', '1:1'].map((ratio) => (
                <button
                  key={ratio}
                  type="button"
                  onClick={() => setAspectRatio(ratio)}
                  className={`px-2 py-1 rounded text-[11px] transition-colors ${
                    aspectRatio === ratio
                      ? 'bg-[#C77B43] text-[#242321] font-bold'
                      : 'bg-[#2D2A26] text-[#DCD3C4] hover:bg-[#3D3A36]'
                  }`}
                >
                  {ratio}
                </button>
              ))}
            </div>

            {/* Grid Overlay Picker */}
            <div className="flex items-center space-x-1.5">
              <span className="text-[#A39A8E] text-[11px]">FRAMING GUIDES:</span>
              {[
                { id: 'thirds', label: 'Thirds' },
                { id: 'crosshair', label: 'Crosshair' },
                { id: 'architecture', label: 'Verticals' },
                { id: 'none', label: 'Off' }
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setActiveOverlay(opt.id)}
                  className={`px-2 py-1 rounded text-[11px] transition-colors ${
                    activeOverlay === opt.id
                      ? 'bg-[#C77B43] text-[#242321] font-bold'
                      : 'bg-[#2D2A26] text-[#DCD3C4] hover:bg-[#3D3A36]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Manual Fallback & Sensor Controls (5 cols) */}
        <div className="lg:col-span-5 bg-[#242321] p-4 sm:p-5 rounded-xl border border-[#33312D] space-y-5">
          <div className="flex items-center justify-between border-b border-[#383531] pb-3">
            <span className="font-mono text-xs uppercase tracking-wider text-[#C77B43] font-bold">
              Manual tilt simulator
            </span>
            <button
              type="button"
              onClick={() => {
                setRoll(0.0)
                setPitch(0.0)
              }}
              className="text-xs font-mono text-[#A39A8E] hover:text-[#F2EBDD] flex items-center space-x-1 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset level</span>
            </button>
          </div>

          <p className="text-xs text-[#A39A8E] leading-relaxed">
            Move the slider to test the level guide. If motion access is available, you can also tilt your phone.
          </p>

          {/* Roll Slider (Left to Right Tilt) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-[#DCD3C4] font-semibold">Phone tilt</span>
              <span className={`font-bold text-sm ${getStatusColor()}`}>
                {roll > 0 ? `+${roll.toFixed(1)}°` : `${roll.toFixed(1)}°`}
              </span>
            </div>
            <input
              type="range"
              min={-15}
              max={15}
              step={0.1}
              value={roll}
              onChange={(e) => {
                setRoll(Number(e.target.value))
                setSensorActive(false)
              }}
              className="w-full accent-[#C77B43] cursor-pointer"
            />
            <div className="flex items-center justify-between text-[10px] font-mono text-[#A39A8E]">
              <span>-15° (Tilted Left)</span>
              <span className="text-[#22C55E] font-bold">0° (Level)</span>
              <span>+15° (Tilted Right)</span>
            </div>
          </div>

          {/* Educational Guidance: The 1-Degree Consequence */}
          <div className="p-3.5 rounded-lg bg-[#141312] border border-[#2D2A26] space-y-2 text-xs">
            <div className="font-mono text-[11px] text-[#C77B43] font-bold uppercase tracking-wider flex items-center space-x-1.5">
              <Info className="w-3.5 h-3.5" />
              <span>What the tilt changes:</span>
            </div>
            <p className="text-[#A39A8E] leading-relaxed text-[11px]">
              Tilting the camera can make vertical lines in a building appear to lean toward one another. The effect depends on your camera position and lens.
            </p>
            <p className="text-[#A39A8E] leading-relaxed text-[11px]">
              Use the level guide when you want a straight horizon. For converging building lines, adjust the camera angle or correct perspective while editing.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
