import { useEffect, useState } from 'react'
import {
  Calendar,
  Upload,
  Clock,
  Check
} from 'lucide-react'
import { useLearning } from '../context'

const WEEKLY_PROMPTS = [
  {
    day: 'Monday',
    title: 'Photographing shadow shapes',
    rule: 'Shadows on buildings or pavement',
    description: 'Find a clear shadow on a wall, step, or pavement. Try placing it diagonally in the frame and notice how its shape changes the composition.',
    constraints: [
      'If your camera app has exposure controls, try lowering exposure to keep detail in bright areas.',
      'Use a grid or level guide if you want to keep building lines straight.',
      'Look for a shadow shape that draws attention through the frame.'
    ],
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
  },
  {
    day: 'Tuesday',
    title: 'Leading lines',
    rule: 'Corridors, roadways, or natural pathways',
    description: 'Look for a path, railing, or row of buildings that leads toward a subject. Check where the lines take the viewer’s eye.',
    constraints: [
      'Try a lower or higher camera position and compare the result.',
      'Place the point where the lines meet where it best supports your subject.',
      'Check the frame edges for details that distract from the lines.'
    ],
    image: 'https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=1200&q=80',
  },
  {
    day: 'Wednesday',
    title: 'Reflections',
    rule: 'Glass facades, puddles, or polished marble',
    description: 'Photograph a reflection in water, glass, or another reflective surface. Try including both the reflection and its surroundings.',
    constraints: [
      'Try placing the reflection near the centre, then try an off-centre composition.',
      'Change your camera position to see how the reflection changes.',
      'Shade the lens if glare is distracting and your hand stays outside the frame.'
    ],
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80',
  },
  {
    day: 'Thursday',
    title: 'Texture and detail',
    rule: 'Close-range tactile focus',
    description: 'Choose a surface with visible texture, such as wood, stone, or fabric. Move closer until the detail fills the frame while staying within your camera’s focusing range.',
    constraints: [
      'If digital zoom softens the image, try moving closer instead.',
      'Tap the detail to focus if your camera app supports it.',
      'Try side light to make the texture easier to see.'
    ],
    image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    day: 'Friday',
    title: 'Framing a subject',
    rule: 'Shooting through doorways, archways, or foliage',
    description: 'Photograph a subject through a doorway, window, or gap between branches. Notice how the foreground changes the sense of depth.',
    constraints: [
      'Check whether the foreground frame helps direct attention to the subject.',
      'Try different distances to change how much detail the foreground shows.',
      'Make sure the framing element does not hide important parts of the subject.'
    ],
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    day: 'Saturday',
    title: 'Photographing in warm evening light',
    rule: 'Low sun angle with warm rim lighting',
    description: 'Look for warm, low-angle light near sunrise or sunset. Try positioning your subject with the light behind or to one side, and compare the results.',
    constraints: [
      'Notice how the exposure changes the bright areas and the subject’s face.',
      'Clean the camera glass if bright areas look hazy.',
      'Try changing your camera height to alter the shadows in the frame.'
    ],
    image: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=1200&q=80',
  },
  {
    day: 'Sunday',
    title: 'Wait for a moment',
    rule: 'Unstaged human movement & urban rhythm',
    description: 'Choose a background, frame it, and watch for a moment that adds something to the scene. Photograph people with care.',
    constraints: [
      'Try framing the scene before the moment happens.',
      'Use burst mode only if it helps you capture the moment and your phone offers it.',
      'Respect people’s privacy and dignity, and follow local rules.'
    ],
    image: 'https://images.unsplash.com/photo-1493863641943-9b68992a8d07?auto=format&fit=crop&w=1200&q=80',
  }
]

export default function ChallengesPage() {
  const [activeDayIdx, setActiveDayIdx] = useState(0) // Monday active by default
  const [submittedPhoto, setSubmittedPhoto] = useState(null)
  const [submissionComplete, setSubmissionComplete] = useState(false)
  const { recordChallengeSubmission } = useLearning()

  const activePrompt = WEEKLY_PROMPTS[activeDayIdx]

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      const localUrl = URL.createObjectURL(file)
      setSubmittedPhoto({
        name: file.name,
        size: `${(file.size / 1024).toFixed(0)} KB`,
        url: localUrl
      })
    }
  }

  const handleSubmitAssignment = () => {
    if (submittedPhoto) {
      recordChallengeSubmission(activePrompt.day, {
        title: activePrompt.title,
        status: 'Recorded locally'
      })
      setSubmissionComplete(true)
    }
  }

  useEffect(() => () => {
    if (submittedPhoto?.url) URL.revokeObjectURL(submittedPhoto.url)
  }, [submittedPhoto?.url])

  return (
    <div className="space-y-10 sm:space-y-14 pb-24">
      {/* Editorial Masthead */}
      <section className="border-b border-[#DCD3C4] pb-6 sm:pb-8 space-y-3">
        <div className="flex items-center space-x-2 text-xs font-mono text-[#C77B43] font-semibold tracking-wider uppercase">
          <Calendar className="w-3.5 h-3.5 text-[#C77B43]" />
          <span>DAILY PHOTOGRAPHY CHALLENGES</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-serif text-[#242321] tracking-tight font-bold">
          This week’s challenges
        </h1>

        <p className="text-sm sm:text-base text-[#6E675D] max-w-2xl leading-relaxed">
          Try a short photography prompt each day. Use it to practise a skill, then submit a photo if you want to record your work.
        </p>

        {/* Local Session Notice */}
        <div className="pt-2">
          <span className="text-[11px] font-mono text-[#6E675D] bg-[#E8E0D0] px-2.5 py-1 rounded border border-[#DCD3C4]">
            Submissions are saved on this device. They are not uploaded to cloud storage.
          </span>
        </div>
      </section>

      {/* 7-Day Day Selector Toolbar */}
      <section className="space-y-2">
        <span className="font-mono text-xs text-[#6E675D] uppercase tracking-wider block font-semibold">
          Choose a day:
        </span>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {WEEKLY_PROMPTS.map((item, idx) => {
            const isActive = activeDayIdx === idx
            return (
              <button
                key={item.day}
                type="button"
                onClick={() => {
                  setActiveDayIdx(idx)
                  setSubmittedPhoto(null)
                  setSubmissionComplete(false)
                }}
                className={`px-3 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all focus:outline-none focus:ring-2 focus:ring-[#242321] ${
                  isActive
                    ? 'bg-[#242321] text-[#F2EBDD] font-bold shadow-sm'
                    : 'bg-[#E8E0D0] text-[#242321] border border-[#DCD3C4] hover:bg-[#DDD4C3]'
                }`}
              >
                <span>{item.day}</span>
              </button>
            )
          })}
        </div>
      </section>

      {/* Active Assignment Card */}
      <section className="bg-[#E8E0D0] border border-[#DCD3C4] rounded-2xl overflow-hidden shadow-sm">
        <div className="border-b border-[#DCD3C4] px-5 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs font-mono bg-[#DDD4C3]/40">
          <div className="flex items-center space-x-2 text-[#C77B43] font-bold">
            <Clock className="w-3.5 h-3.5" />
            <span>{activePrompt.day.toUpperCase()} CHALLENGE</span>
          </div>
          <span className="text-[#6E675D]">THEME: {activePrompt.rule.toUpperCase()}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* Reference Photograph Plate (6 cols) */}
          <div className="lg:col-span-6 relative aspect-[4/3] sm:aspect-auto sm:min-h-[420px] bg-[#242321] overflow-hidden">
            <img
              src={activePrompt.image}
              alt={activePrompt.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 left-3 bg-[#242321]/90 backdrop-blur-sm px-2.5 py-1 rounded text-[10px] font-mono text-[#F2EBDD] font-bold uppercase tracking-wider">
              Example photo
            </div>
          </div>

          {/* Assignment Brief & Submission Workstation (6 cols) */}
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-mono text-[#C77B43] uppercase tracking-widest font-bold">
                  TODAY’S CHALLENGE
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif text-[#242321] font-bold leading-snug">
                  {activePrompt.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#6E675D] font-sans leading-relaxed pt-1">
                  {activePrompt.description}
                </p>
              </div>

              {/* Field Guidance Rules */}
              <div className="bg-[#F2EBDD] p-4 rounded-xl border border-[#DCD3C4] space-y-2">
                <span className="font-mono text-[11px] text-[#C77B43] uppercase tracking-wider font-bold block">
                  Try this:
                </span>
                <ul className="space-y-1.5 text-xs text-[#33312D]">
                  {activePrompt.constraints.map((c, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <span className="font-mono text-[10px] font-bold text-[#C77B43] mt-0.5">
                        [{i + 1}]
                      </span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Submission Section */}
            <div className="border border-dashed border-[#C77B43] bg-[#F2EBDD] p-5 rounded-xl space-y-3">
              {!submissionComplete ? (
                <>
                  <div className="text-center space-y-1">
                    <Upload className="w-5 h-5 text-[#C77B43] mx-auto" />
                    <h4 className="font-serif font-bold text-sm text-[#242321]">
                      Submit a photo
                    </h4>
                    <p className="text-[11px] text-[#6E675D]">
                      Choose a photo from your device. It will be previewed temporarily in this browser.
                    </p>
                  </div>

                  {submittedPhoto ? (
                    <div className="space-y-3 pt-2">
                      <div className="flex items-center space-x-3 bg-[#E8E0D0] p-2.5 rounded-lg border border-[#DCD3C4]">
                        <img
                          src={submittedPhoto.url}
                          alt="Selected submission"
                          className="w-12 h-12 object-cover rounded"
                        />
                        <div className="flex-1 min-w-0 text-xs">
                          <div className="font-mono text-[#242321] font-bold truncate">
                            {submittedPhoto.name}
                          </div>
                          <div className="text-[10px] text-[#6E675D] font-mono">
                            {submittedPhoto.size} &bull; Temporary local preview
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleSubmitAssignment}
                        className="w-full py-2.5 rounded-lg bg-[#C77B43] hover:bg-[#B36932] text-[#242321] font-mono text-xs uppercase tracking-wider font-bold transition-colors shadow-sm"
                      >
                        Save submission on this device
                      </button>
                    </div>
                  ) : (
                    <div className="pt-2 text-center">
                      <label
                        htmlFor="challenge-upload"
                        className="inline-block px-4 py-2 rounded-lg bg-[#242321] hover:bg-[#3D3A36] text-[#F2EBDD] font-mono text-xs uppercase tracking-wider font-semibold cursor-pointer transition-colors shadow-sm"
                      >
                        Choose a photo
                      </label>
                      <input
                        id="challenge-upload"
                        type="file"
                        accept="image/*"
                        onChange={handleFileSelect}
                        className="hidden"
                      />
                    </div>
                  )}
                </>
              ) : (
                /* Completed State */
                <div className="text-center space-y-2 py-2">
                  <div className="w-10 h-10 rounded-full bg-[#166534] text-white flex items-center justify-center mx-auto shadow-sm">
                    <Check className="w-5 h-5" />
                  </div>
                  <h4 className="font-serif font-bold text-base text-[#14532D]">
                    Submission saved on this device
                  </h4>
                    <p className="text-xs text-[#6E675D] max-w-sm mx-auto">
                    Your challenge record is saved in browser progress. The photo preview is temporary and is not uploaded to cloud storage.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedPhoto(null)
                      setSubmissionComplete(false)
                    }}
                    className="text-xs font-mono text-[#C77B43] underline hover:text-[#B36932]"
                  >
                    Choose another photo
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Weekly Rotation Syllabus Index */}
      <section className="space-y-4">
        <div className="border-b border-[#DCD3C4] pb-3 flex items-center justify-between">
          <h3 className="text-lg font-serif font-bold text-[#242321]">
            Weekly challenge schedule
          </h3>
          <span className="text-xs font-mono text-[#6E675D]">7 DAYS</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {WEEKLY_PROMPTS.map((item, idx) => (
            <div
              key={item.day}
              onClick={() => {
                setActiveDayIdx(idx)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className={`p-4 rounded-xl border transition-all cursor-pointer space-y-2 ${
                activeDayIdx === idx
                  ? 'bg-[#242321] text-[#F2EBDD] border-[#242321] shadow-md'
                  : 'bg-[#E8E0D0] text-[#242321] border-[#DCD3C4] hover:bg-[#DDD4C3]'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono">
                <span className={activeDayIdx === idx ? 'text-[#C77B43]' : 'text-[#6E675D]'}>
                  {item.day}
                </span>
                {activeDayIdx === idx && (
                  <span className="text-[10px] bg-[#C77B43] text-[#242321] px-1.5 py-0.2 rounded font-bold uppercase">
                    Active
                  </span>
                )}
              </div>
              <h4 className="font-serif font-bold text-sm leading-snug truncate">
                {item.title}
              </h4>
              <p
                className={`text-[11px] leading-relaxed line-clamp-2 ${
                  activeDayIdx === idx ? 'text-[#DCD3C4]' : 'text-[#6E675D]'
                }`}
              >
                {item.rule}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
