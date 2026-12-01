import { useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  Sliders,
  Compass,
  Sparkles,
  Camera,
  ScanLine
} from 'lucide-react'
import { VirtualCameraSimulator } from '../components/simulator'
import { SmartCameraGuide } from '../components/camera-guide'
import { AIPhotoMentor } from '../components/simulator'
import PhotoLab from '../components/practice/PhotoLab'
import PhotoAnalysis from '../components/practice/PhotoAnalysis'

export default function PracticePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const tabButtonRefs = useRef({})
  const tabParam = searchParams.get('tab')

  const labTabs = [
    {
      id: 'simulator',
      label: 'Virtual Camera Simulator',
      icon: Sliders,
      badge: 'SIMULATED SCENE',
      description: 'Explore how exposure settings can affect a simulated scene.'
    },
    {
      id: 'guide',
      label: 'Smart Camera Guide',
      icon: Compass,
      badge: 'LEVEL AND FRAMING',
      description: 'Practise levelling a horizon and framing a scene.'
    },
    {
      id: 'mentor',
      label: 'AI Photo Mentor',
      icon: Sparkles,
      badge: 'EXAMPLE FEEDBACK',
      description: 'Explore authored sample notes; this is not live photo analysis.'
    },
    {
      id: 'photo-lab',
      label: 'Photo Lab',
      icon: Camera,
      badge: 'LOCAL SIMULATION',
      description: 'Use your own photo to experiment with visual camera-setting effects.'
    },
    {
      id: 'analysis',
      label: 'AI Photo Analysis',
      icon: ScanLine,
      badge: 'SERVICE NOT CONNECTED',
      description: 'A separate vision-analysis experience awaiting a secure backend.'
    }
  ]
  const activeTab = labTabs.some((tab) => tab.id === tabParam) ? tabParam : 'simulator'
  const activeTabDetails = labTabs.find((tab) => tab.id === activeTab)

  const handleTabChange = (tabId) => {
    const nextParams = new URLSearchParams(searchParams)
    nextParams.set('tab', tabId)
    setSearchParams(nextParams)
  }

  const handleTabKeyDown = (event, currentIndex) => {
    let nextIndex = currentIndex
    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % labTabs.length
    else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + labTabs.length) % labTabs.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = labTabs.length - 1
    else return

    event.preventDefault()
    const nextTab = labTabs[nextIndex]
    tabButtonRefs.current[nextTab.id]?.focus()
    handleTabChange(nextTab.id)
  }

  return (
    <div className="space-y-8 sm:space-y-12 pb-24">
      {/* Editorial Masthead */}
      <section className="border-b border-[#DCD3C4] pb-6 sm:pb-8 space-y-3">
        <div className="flex items-center space-x-2 text-xs font-mono text-[#C77B43] font-semibold tracking-wider uppercase">
          <Sliders className="w-3.5 h-3.5 text-[#C77B43]" />
          <span>PRACTICE TOOLS</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-serif text-[#242321] tracking-tight font-bold">
          Practice
        </h1>

        <p className="text-sm sm:text-base text-[#6E675D] max-w-2xl leading-relaxed">
          Explore camera tools, practise with your own photos, and review learning examples. The Photo Mentor and AI Photo Analysis are separate experiences.
        </p>

        <div
          role="tablist"
          aria-label="Practice tools"
          className="flex snap-x snap-proximity gap-2 overflow-x-auto overscroll-x-contain pt-4 pb-2"
        >
          {labTabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                ref={(element) => { tabButtonRefs.current[tab.id] = element }}
                type="button"
                role="tab"
                id={`practice-tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls="practice-tool-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => handleTabChange(tab.id)}
                onKeyDown={(event) => handleTabKeyDown(event, labTabs.indexOf(tab))}
                className={`flex shrink-0 snap-start items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-mono uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#242321] ${
                  isActive
                    ? 'bg-[#242321] text-[#F2EBDD] font-bold shadow-sm'
                    : 'bg-[#E8E0D0] text-[#242321] border border-[#DCD3C4] hover:bg-[#DDD4C3]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#C77B43]' : 'text-[#6E675D]'}`} />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>
      </section>

      <section
        id="practice-tool-panel"
        role="tabpanel"
        aria-labelledby={`practice-tab-${activeTab}`}
        tabIndex={0}
        className="min-w-0 space-y-6"
      >
        <div className="flex flex-col gap-3 border-b border-[#DCD3C4] pb-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm leading-relaxed text-[#6E675D]">{activeTabDetails.description}</p>
          <span className="self-start rounded-full border border-[#DCD3C4] bg-[#E8E0D0] px-3 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-[#C77B43]">
            {activeTabDetails.badge}
          </span>
        </div>

        {activeTab === 'simulator' && (
          <div className="space-y-4">
            <VirtualCameraSimulator />
          </div>
        )}

        {activeTab === 'guide' && (
          <div className="space-y-4">
            <SmartCameraGuide />
          </div>
        )}

        {activeTab === 'mentor' && (
          <div className="space-y-4">
            <AIPhotoMentor />
          </div>
        )}

        {activeTab === 'photo-lab' && <PhotoLab />}

        {activeTab === 'analysis' && <PhotoAnalysis />}
      </section>

      {/* Lab Curriculum Cross-Reference Card */}
      <section className="bg-[#E8E0D0] p-5 sm:p-7 rounded-xl border border-[#DCD3C4] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono">
        <div className="space-y-1">
          <span className="text-[#C77B43] font-bold uppercase tracking-wider block">
            Try it in a photo
          </span>
          <p className="text-[#6E675D] max-w-xl leading-relaxed font-sans">
            Try a setting in the Photo Lab, then take the idea into the field with one of the daily photography challenges.
          </p>
        </div>
        <Link
          to="/challenges"
          className="px-4 py-2 rounded-lg bg-[#242321] text-[#F2EBDD] text-xs font-mono uppercase tracking-wider font-semibold hover:bg-[#3D3A36] transition-colors shrink-0"
        >
          View today's challenge &rarr;
        </Link>
      </section>
    </div>
  )
}
