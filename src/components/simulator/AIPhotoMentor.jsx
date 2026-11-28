import { useEffect, useState } from 'react'
import {
  Sparkles,
  Upload,
  AlertCircle,
  CheckCircle2
} from 'lucide-react'

const REFERENCE_STUDIES = [
  {
    "id": "ref-1",
    "title": "Example: shadow and light",
    "theme": "Example photo",
    "imageUrl": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80",
    "critique": {
      "score": "Example only",
      "exposure": "Notice how the diagonal shadow leads toward the brighter part of the building.",
      "composition": "Look for a clear relationship between the shadow and the lines of the building.",
      "optics": "This example does not include verified camera settings.",
      "fieldDirective": "Try including a person or familiar object if you want to show scale."
    }
  },
  {
    "id": "ref-2",
    "title": "Example: window portrait",
    "theme": "Example photo",
    "imageUrl": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80",
    "critique": {
      "score": "Example only",
      "exposure": "Notice how the window light creates brighter and darker areas across the face.",
      "composition": "The subject stands out against the setting. Try moving them or changing their angle to the window.",
      "optics": "This example does not include verified camera settings.",
      "fieldDirective": "Try a different position beside the window and compare the shadows."
    }
  },
  {
    "id": "ref-3",
    "title": "Example: street reflection",
    "theme": "Example photo",
    "imageUrl": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=1000&q=80",
    "critique": {
      "score": "Example only",
      "exposure": "Look at the balance between the sky, buildings, and street.",
      "composition": "The street lines lead into the scene. Check whether the horizon feels level to you.",
      "optics": "This example does not include verified camera settings.",
      "fieldDirective": "Try changing your position to alter how the lines and reflection meet."
    }
  }
];

export default function AIPhotoMentor() {
  const [selectedStudy, setSelectedStudy] = useState(REFERENCE_STUDIES[0])
  const [customImage, setCustomImage] = useState(null)

  const handleCustomFileUpload = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      const localUrl = URL.createObjectURL(file)
      setCustomImage(localUrl)
      setSelectedStudy({
        id: 'custom-upload',
        title: file.name,
        theme: 'Student Camera Roll Study',
        imageUrl: localUrl,
        critique: {
          score: 'Not analysed',
          exposure: 'This photo is not analysed. Live AI photo analysis is not connected.',
          composition: 'Use the grid guides to review the framing yourself.',
          optics: 'Sharpness has not been analysed.',
          fieldDirective: 'The photo is previewed in this browser. It is not sent to an AI service.'
        }
      })
    }
  }

  useEffect(() => () => {
    if (customImage) URL.revokeObjectURL(customImage)
  }, [customImage])

  return (
    <div className="bg-[#E8E0D0] text-[#242321] rounded-2xl border border-[#DCD3C4] shadow-sm p-4 sm:p-7 space-y-6">
      {/* Explicit Backend Status Notice (Per User Mandate) */}
      <div className="bg-[#242321] text-[#F2EBDD] p-3.5 rounded-xl border border-[#383531] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs font-mono">
        <div className="flex items-center space-x-2 text-[#C77B43]">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span className="font-bold uppercase tracking-wider">
            Live AI photo analysis is not connected.
          </span>
        </div>
        <span className="text-[#A39A8E] text-[11px]">
          Demo only &bull; No AI analysis is performed
        </span>
      </div>

      {/* Header */}
      <div className="space-y-1 border-b border-[#DCD3C4] pb-4">
        <div className="flex items-center space-x-2 text-xs font-mono text-[#C77B43] uppercase tracking-widest font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>EXAMPLE PHOTO FEEDBACK</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#242321]">
          AI Photo Mentor
        </h2>
        <p className="text-xs sm:text-sm text-[#6E675D] leading-relaxed">
          Explore sample feedback about exposure, composition, and image detail. These examples are written in advance and do not analyse your photo.
        </p>
      </div>

      {/* Main Study Inspection Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Photo Frame & Selector (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="border border-[#DCD3C4] bg-[#F2EBDD] p-3 rounded-xl shadow-sm space-y-3">
            {/* Reference Study Picker Tabs */}
            <div className="space-y-1.5">
              <span className="font-mono text-[11px] text-[#6E675D] uppercase tracking-wider block font-semibold">
                Choose an example:
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {REFERENCE_STUDIES.map((study) => (
                  <button
                    key={study.id}
                    type="button"
                    onClick={() => {
                      setSelectedStudy(study)
                      setCustomImage(null)
                    }}
                    className={`p-2 rounded text-left transition-colors text-xs font-mono truncate border ${
                      selectedStudy.id === study.id && !customImage
                        ? 'bg-[#242321] text-[#F2EBDD] border-[#242321] font-bold shadow-sm'
                        : 'bg-[#E8E0D0] text-[#242321] border-[#DCD3C4] hover:bg-[#DDD4C3]'
                    }`}
                  >
                    <div className="truncate">{study.title}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Display Frame */}
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-[#242321] border border-[#DCD3C4]">
              <img
                src={selectedStudy.imageUrl}
                alt={selectedStudy.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2.5 left-2.5 bg-[#242321]/90 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] font-mono text-[#F2EBDD]">
                {selectedStudy.theme}
              </div>
              <div className="absolute bottom-2.5 left-2.5 bg-[#242321]/90 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] font-mono text-[#DCD3C4] max-w-[90%] truncate">
                {customImage ? 'Temporary local preview' : 'Example photo'}
              </div>
            </div>

            {/* Local Device Upload Tester */}
            <div className="border border-dashed border-[#C77B43]/70 rounded-lg p-3 text-center bg-[#E8E0D0]/50 space-y-1.5">
              <label
                htmlFor="mentor-file-upload"
                className="cursor-pointer inline-flex items-center space-x-1.5 text-xs font-mono font-bold text-[#242321] hover:text-[#C77B43] transition-colors"
              >
                <Upload className="w-3.5 h-3.5 text-[#C77B43]" />
                <span>Preview a photo from this device</span>
              </label>
              <input
                id="mentor-file-upload"
                type="file"
                accept="image/*"
                onChange={handleCustomFileUpload}
                className="hidden"
              />
              <p className="text-[10px] text-[#6E675D]">
                The photo is previewed temporarily in your browser. It is not sent to a service for analysis.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: 4-Pillar Pedagogical Critique Output (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-[#F2EBDD] p-5 sm:p-6 rounded-xl border border-[#DCD3C4] shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-[#DCD3C4] pb-3">
              <div>
                <span className="font-mono text-[10px] uppercase text-[#C77B43] tracking-widest font-bold block">
                  EXAMPLE FEEDBACK
                </span>
                <h3 className="font-serif font-bold text-lg text-[#242321]">
                  {selectedStudy.title}
                </h3>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-mono text-[#6E675D] block">EXAMPLE SCORE</span>
                <span className="font-mono font-bold text-[#C77B43] text-base">
                  {selectedStudy.critique.score}
                </span>
              </div>
            </div>

            {/* Pillar 1: Exposure */}
            <div className="space-y-1 text-xs">
              <div className="font-mono text-[11px] font-bold text-[#242321] flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C77B43]" />
                <span>1. Exposure</span>
              </div>
              <p className="text-[#6E675D] leading-relaxed pl-3 border-l-2 border-[#DCD3C4]">
                {selectedStudy.critique.exposure}
              </p>
            </div>

            {/* Pillar 2: Composition */}
            <div className="space-y-1 text-xs">
              <div className="font-mono text-[11px] font-bold text-[#242321] flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C77B43]" />
                <span>2. Composition</span>
              </div>
              <p className="text-[#6E675D] leading-relaxed pl-3 border-l-2 border-[#DCD3C4]">
                {selectedStudy.critique.composition}
              </p>
            </div>

            {/* Pillar 3: Optics */}
            <div className="space-y-1 text-xs">
              <div className="font-mono text-[11px] font-bold text-[#242321] flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C77B43]" />
                <span>3. Image detail</span>
              </div>
              <p className="text-[#6E675D] leading-relaxed pl-3 border-l-2 border-[#DCD3C4]">
                {selectedStudy.critique.optics}
              </p>
            </div>

            {/* Pillar 4: Field Directive */}
            <div className="bg-[#E8E0D0] p-3.5 rounded-lg border border-[#DCD3C4] space-y-1 text-xs">
              <div className="font-mono text-[11px] font-bold text-[#C77B43] uppercase tracking-wider flex items-center space-x-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C77B43]" />
                <span>One thing to try next:</span>
              </div>
              <p className="text-[#242321] font-medium leading-relaxed">
                {selectedStudy.critique.fieldDirective}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
