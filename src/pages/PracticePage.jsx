import { useSearchParams } from 'react-router-dom'
import {
  Sliders,
  Compass,
  Sparkles
} from 'lucide-react'
import { VirtualCameraSimulator } from '../components/simulator'
import { SmartCameraGuide } from '../components/camera-guide'
import { AIPhotoMentor } from '../components/simulator'

export default function PracticePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const tabParam = searchParams.get('tab')
  const validTabs = ['simulator', 'guide', 'mentor']
  const activeTab = validTabs.includes(tabParam) ? tabParam : 'simulator'

  const handleTabChange = (tabId) => {
    setSearchParams({ tab: tabId })
  }

  const labTabs = [
    {
      id: 'simulator',
      label: 'Virtual Camera Simulator',
      icon: Sliders,
      badge: 'SIMULATED SCENE',
      description: 'Explore how exposure settings can affect a photo.'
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
      description: 'Read sample notes about exposure and composition.'
    }
  ]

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
          Explore a camera settings simulation, practise using a level guide, and read sample photo feedback. The mentor does not provide live AI analysis.
        </p>

        {/* Workstation Tab Bar */}
        <div className="pt-4 flex flex-wrap gap-2">
          {labTabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabChange(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-all focus:outline-none focus:ring-2 focus:ring-[#242321] ${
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

      {/* Active Workstation Render */}
      <section className="space-y-6">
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
      </section>

      {/* Lab Curriculum Cross-Reference Card */}
      <section className="bg-[#E8E0D0] p-5 sm:p-7 rounded-xl border border-[#DCD3C4] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono">
        <div className="space-y-1">
          <span className="text-[#C77B43] font-bold uppercase tracking-wider block">
            Try it in a photo
          </span>
          <p className="text-[#6E675D] max-w-xl leading-relaxed font-sans">
            The simulator connects with the lessons on exposure and composition. Try one of the daily photography challenges to practise in the field.
          </p>
        </div>
        <a
          href="/challenges"
          className="px-4 py-2 rounded-lg bg-[#242321] text-[#F2EBDD] text-xs font-mono uppercase tracking-wider font-semibold hover:bg-[#3D3A36] transition-colors shrink-0"
        >
          View today's challenge &rarr;
        </a>
      </section>
    </div>
  )
}
