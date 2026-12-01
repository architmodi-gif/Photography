import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, Compass, Images, Sliders } from 'lucide-react'
import { HorizontalRail } from '../components/common'
import { coursesData } from '../data/coursesData'

const COURSE_COVER_OVERRIDES = {
  'vol-5': 'https://images.unsplash.com/photo-1493863641943-9b68992a8d07?auto=format&fit=crop&w=1200&q=80'
}

const getCourseCover = (courseId) => (
  COURSE_COVER_OVERRIDES[courseId] ?? coursesData.find((course) => course.id === courseId)?.coverImage
)

const CATEGORY_CARDS = [
  {
    courseId: 'vol-2',
    label: '01 / LIGHT',
    title: 'Light & exposure',
    detail: 'Read highlights, shadows, and the light available to you.',
    href: '/learn/vol-2/lesson-1',
    alt: 'A visual study for learning light and exposure'
  },
  {
    courseId: 'vol-3',
    label: '02 / COMPOSITION',
    title: 'Lines & framing',
    detail: 'Build a frame with balance, leading lines, and space.',
    href: '/learn/vol-3/lesson-1',
    alt: 'A visual study for learning composition'
  },
  {
    courseId: 'vol-4',
    label: '03 / PORTRAITS',
    title: 'People & place',
    detail: 'Use natural light and include a sense of the setting.',
    href: '/learn/vol-4/lesson-1',
    alt: 'A visual study for environmental portraits'
  },
  {
    courseId: 'vol-5',
    label: '04 / DOCUMENTARY',
    title: 'Street & timing',
    detail: 'Notice small relationships and wait for a moment to come together.',
    href: '/learn/vol-5/lesson-1',
    alt: 'A visual study for documentary photography'
  }
]

const GALLERY_STUDIES = [
  {
    title: 'Harsh Midday Shadow Geometry',
    category: 'LIGHT / SHAPE',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80',
    alt: 'Strong geometric shadows across a building facade'
  },
  {
    title: 'Natural Window Chiaroscuro Portrait',
    category: 'PORTRAIT / WINDOW LIGHT',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80',
    alt: 'Portrait shaped by natural light and shadow'
  },
  {
    title: 'Photographing in the city',
    category: 'STREET / TIMING',
    image: 'https://images.unsplash.com/photo-1493863641943-9b68992a8d07?auto=format&fit=crop&w=1000&q=80',
    alt: 'Photographer making an image among pedestrians on a city street'
  },
  {
    title: 'Evening light over the mountains',
    category: 'GOLDEN HOUR / LANDSCAPE',
    image: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1000&q=80',
    alt: 'Warm evening light across a mountain landscape'
  }
]

export default function HomePage() {
  return (
    <div className="space-y-12 sm:space-y-20 pb-24 w-full max-w-full min-w-0">
      
      {/* =========================================================================
          SECTION 1: COVER PLATE & EDITORIAL THESIS
          ========================================================================= */}
      <section aria-labelledby="home-title" className="w-full">
        <div className="border border-[#DCD3C4] bg-[#E8E0D0] rounded-2xl overflow-hidden shadow-sm w-full">
          {/* Masthead Catalog Strip */}
          <div className="border-b border-[#DCD3C4] px-3.5 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between text-xs text-[#6E675D] font-mono gap-2">
            <span className="font-semibold text-[#242321] shrink-0 text-[11px] sm:text-xs">
              <span className="hidden sm:inline">PHOTOGRAPHY ACADEMY &bull; </span>ISSUE NO. 01
            </span>
            <span className="shrink-0 text-[10px] sm:text-xs tracking-wider text-[#6E675D]">THE MOBILE SENSOR DISPATCH</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            {/* Authentic Photographic Plate */}
            <figure className="lg:col-span-7 relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[540px] bg-[#DDD4C2] overflow-hidden group m-0">
              <img
                src="https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=1400&q=80"
                alt="Warm evening clouds lit in rose and charcoal tones"
                className="absolute inset-0 w-full h-full object-cover object-center filter contrast-105 transition-transform duration-700 group-hover:scale-[1.03]"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#242321]/80 via-transparent to-transparent"></div>

              {/* Natural Photographic Field Study Caption */}
              <figcaption className="absolute bottom-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2">
                <div className="bg-[#242321]/90 backdrop-blur-sm border border-[#DCD3C4]/30 text-[#F2EBDD] text-[11px] font-sans px-2.5 py-1.5 rounded flex items-center space-x-1.5 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C77B43]"></span>
                  <span className="font-medium">Example: Warm light across the clouds</span>
                </div>
                <span className="bg-[#242321]/90 backdrop-blur-sm border border-[#DCD3C4]/20 text-[#DCD3C4] text-[10px] font-mono px-2 py-0.5 rounded">
                  Manual AE Lock &bull; Contrast Priority
                </span>
              </figcaption>
            </figure>

            {/* Editorial Essay & Core Proposition */}
            <div className="lg:col-span-5 p-5 sm:p-8 lg:p-10 flex flex-col justify-between bg-[#E8E0D0] space-y-8">
              <div className="space-y-3 sm:space-y-4">
                <div className="inline-flex items-center space-x-2 text-[11px] sm:text-xs font-mono font-semibold text-[#C77B43] uppercase tracking-wider">
                  <span>START HERE</span>
                  <span>&bull;</span>
                  <span>ESSENTIAL CRAFT</span>
                </div>

                <h1 id="home-title" className="text-3xl sm:text-4xl lg:text-5xl xl:text-[3.5rem] font-serif font-bold text-[#242321] leading-[1.08] tracking-tight break-words">
                  Learn to make more deliberate photographs with the camera you have.
                </h1>

                <p className="text-xs sm:text-sm lg:text-base text-[#242321] leading-relaxed font-sans">
                  A phone camera makes many decisions for you. Learn how light, focus, exposure, and composition affect a photo, and when to adjust them.
                </p>

                <p className="text-xs sm:text-sm text-[#6E675D] leading-relaxed font-sans">
                  Photography Academy teaches practical ways to work with your phone camera, from focusing and exposure to light and composition.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 sm:pt-4 space-y-2.5 sm:space-y-3 w-full">
                <Link
                  to="/learn"
                  className="btn-primary-orange w-full inline-flex items-center justify-between px-4 sm:px-5 py-3 sm:py-3.5 rounded-lg text-xs font-sans font-bold tracking-wider uppercase shadow-xs focus-ring-ivory"
                >
                  <span>Browse Courses</span>
                  <ArrowRight className="w-4 h-4 text-[#242321]" />
                </Link>

                <Link
                  to="/practice"
                  className="w-full inline-flex items-center justify-between px-4 sm:px-5 py-2.5 sm:py-3 rounded-lg bg-[#F2EBDD] hover:bg-[#DDD4C2] text-[#242321] border border-[#DCD3C4] text-xs font-sans font-medium transition-colors focus-ring-ivory"
                >
                  <span>Open Camera Simulator</span>
                  <Sliders className="w-3.5 h-3.5 text-[#C77B43]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="category-title" className="space-y-4 sm:space-y-6 w-full min-w-0">
        <div className="border-b border-[#DCD3C4] pb-3 sm:pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-[11px] sm:text-xs font-mono font-semibold text-[#C77B43] uppercase tracking-widest block">
              A field guide to seeing
            </span>
            <h2 id="category-title" className="text-2xl sm:text-3xl font-serif font-bold text-[#242321] mt-1">
              Choose a place to begin
            </h2>
          </div>
          <span className="text-[11px] font-mono text-[#6E675D]">FOUR WAYS INTO PHOTOGRAPHY</span>
        </div>

        <HorizontalRail label="Photography categories">
          {CATEGORY_CARDS.map((category) => {
            return (
              <Link
                key={category.courseId}
                to={category.href}
                className="group h-full overflow-hidden rounded-xl border border-[#DCD3C4] bg-[#E8E0D0] text-left focus-ring-ivory"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#DDD4C2]">
                  <img
                    src={getCourseCover(category.courseId)}
                    alt={category.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <span className="absolute left-3 top-3 rounded bg-[#242321]/85 px-2 py-1 text-[10px] font-mono tracking-wider text-[#F2EBDD]">
                    {category.label}
                  </span>
                </div>
                <div className="space-y-2 p-4 sm:p-5">
                  <h3 className="font-serif text-xl font-bold text-[#242321] group-hover:text-[#C77B43]">
                    {category.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#6E675D]">{category.detail}</p>
                  <span className="inline-flex items-center gap-2 pt-1 text-[11px] font-mono font-semibold uppercase tracking-wide text-[#242321]">
                    Explore lessons <ArrowRight className="h-3.5 w-3.5 text-[#C77B43]" />
                  </span>
                </div>
              </Link>
            )
          })}
        </HorizontalRail>
      </section>

      {/* =========================================================================
          SECTION 2: THREE HARD TRUTHS ABOUT MOBILE SENSORS
          (Authentic photography knowledge, not marketing buzzwords)
          ========================================================================= */}
      <section aria-labelledby="skills-title" className="space-y-4 sm:space-y-6 w-full min-w-0">
        <div className="border-b border-[#DCD3C4] pb-3 sm:pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-1.5">
          <div>
            <span className="text-[11px] sm:text-xs font-mono font-semibold text-[#C77B43] uppercase tracking-widest block">
              Phone Photography Basics
            </span>
            <h2 id="skills-title" className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-[#242321] mt-0.5">
              Three useful skills for phone photography
            </h2>
          </div>
          <span className="text-[11px] font-mono text-[#6E675D]">
            PHONE PHOTOGRAPHY BASICS
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-5 w-full">
          {/* Truth 1 */}
          <div className="bg-[#E8E0D0] border border-[#DCD3C4] rounded-xl p-4 sm:p-6 space-y-2.5 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="font-mono text-xs font-bold text-[#C77B43]">01 / DYNAMIC RANGE</span>
              <h3 className="text-base sm:text-lg font-serif font-bold text-[#242321] leading-snug">
                How low light affects phone photos
              </h3>
              <p className="text-xs sm:text-sm font-sans text-[#6E675D] leading-relaxed">
                Phone cameras vary. In low light, noise and processing artifacts can become more visible. Look for brighter light and check whether your camera app offers exposure controls.
              </p>
            </div>
            <div className="pt-3 border-t border-[#DCD3C4] text-[11px] font-mono text-[#242321] font-medium">
              Covered in Course 2: Exposure
            </div>
          </div>

          {/* Truth 2 */}
          <div className="bg-[#E8E0D0] border border-[#DCD3C4] rounded-xl p-4 sm:p-6 space-y-2.5 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="font-mono text-xs font-bold text-[#C77B43]">02 / CAMERA DISTANCE</span>
              <h3 className="text-base sm:text-lg font-serif font-bold text-[#242321] leading-snug">
                How camera distance changes a portrait
              </h3>
              <p className="text-xs sm:text-sm font-sans text-[#6E675D] leading-relaxed">
                Photographing a face from close up can make the nearest features look larger. Step back and reframe if you want a more natural perspective; move closer when you want that effect.
              </p>
            </div>
            <div className="pt-3 border-t border-[#DCD3C4] text-[11px] font-mono text-[#242321] font-medium">
              Covered in Course 1: Phone Camera Optics
            </div>
          </div>

          {/* Truth 3 */}
          <div className="bg-[#E8E0D0] border border-[#DCD3C4] rounded-xl p-4 sm:p-6 space-y-2.5 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="font-mono text-xs font-bold text-[#C77B43]">03 / EXPOSURE</span>
              <h3 className="text-base sm:text-lg font-serif font-bold text-[#242321] leading-snug">
                Use exposure controls to keep detail in bright areas
              </h3>
              <p className="text-xs sm:text-sm font-sans text-[#6E675D] leading-relaxed">
                Tapping the screen may set focus or exposure, depending on your phone. If your camera app offers an exposure control, try lowering it until bright areas retain more detail.
              </p>
            </div>
            <div className="pt-3 border-t border-[#DCD3C4] text-[11px] font-mono text-[#242321] font-medium">
              Covered in Course 1 and daily challenges
            </div>
          </div>
        </div>
      </section>


      {/* =========================================================================
          SECTION 3: THE STRUCTURED SYLLABUS
          (Clean editorial catalogue list instead of repetitive cards)
          ========================================================================= */}
      <section aria-labelledby="courses-title" className="space-y-4 sm:space-y-6 w-full min-w-0">
        <div className="border-b border-[#DCD3C4] pb-3 sm:pb-4 flex items-center justify-between gap-2">
          <div>
            <span className="text-[11px] sm:text-xs font-mono font-semibold text-[#C77B43] uppercase tracking-widest block">
              Curriculum Index
            </span>
            <h2 id="courses-title" className="text-2xl sm:text-3xl font-serif font-bold text-[#242321] mt-0.5">
              Six Photography Courses
            </h2>
          </div>
          <Link
            to="/learn"
            className="text-xs font-mono font-bold text-[#242321] hover:underline flex items-center space-x-1 shrink-0"
          >
            <span>VIEW ALL COURSES</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#C77B43]" />
          </Link>
        </div>

        <HorizontalRail label="Featured photography courses">
          {[
            {
              id: 'vol-1',
              vol: 'COURSE 1',
              title: 'Phone Camera Lenses, Sensors & Focus',
              summary: 'Learn about phone camera sensors, focus and exposure controls, camera distance, and lens care.',
              lessons: '4 lessons &bull; 35 min',
              topics: 'Focus &amp; Exposure &bull; Camera Distance &bull; Lens Care'
            },
            {
              id: 'vol-2',
              vol: 'COURSE 2',
              title: 'Exposure on a Phone Camera',
              summary: 'Explore how shutter speed and ISO affect brightness, motion, and image noise.',
              lessons: '4 lessons &bull; 45 min',
              topics: 'Shutter Speed &bull; ISO &bull; Exposure'
            },
            {
              id: 'vol-3',
              vol: 'COURSE 3',
              title: 'Composition: Lines, Balance & Framing',
              summary: 'Practise level horizons, leading lines, negative space, and frames within frames.',
              lessons: '4 lessons &bull; 40 min',
              topics: 'Horizons &bull; Leading Lines &bull; Framing'
            },
            {
              id: 'vol-4',
              vol: 'COURSE 4',
              title: 'Light and Environmental Portraits',
              summary: 'Read hard and soft light, use window light, and include the setting in portraits.',
              lessons: '4 lessons &bull; 50 min',
              topics: 'Hard &amp; Soft Light &bull; Window Light &bull; Portraits'
            },
            {
              id: 'vol-5',
              vol: 'COURSE 5',
              title: 'Documentary Photography and Timing',
              summary: 'Build a frame, notice visual relationships, and photograph people with care.',
              lessons: '4 lessons &bull; 40 min',
              topics: 'Timing &bull; Visual Relationships &bull; Ethics'
            },
            {
              id: 'vol-6',
              vol: 'COURSE 6',
              title: 'Editing Phone Photographs',
              summary: 'Use tone, colour, sharpening, and noise controls without losing important detail.',
              lessons: '4 lessons &bull; 35 min',
              topics: 'Tone Curves &bull; Colour &bull; Image Detail'
            },
          ].map((item) => (
            <Link
              key={item.vol}
              to={`/learn/${item.id}/lesson-1`}
              className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#DCD3C4] bg-[#E8E0D0] text-left transition-colors hover:bg-[#DDD4C2]/50 focus-ring-ivory"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#DDD4C2]">
                <img
                  src={getCourseCover(item.id)}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <span className="absolute left-3 top-3 rounded bg-[#242321]/85 px-2 py-1 text-[10px] font-mono tracking-wider text-[#F2EBDD]">
                  {item.vol}
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-2.5 p-4 sm:p-5">
                <h3 className="font-serif text-lg font-bold leading-snug text-[#242321] transition-colors group-hover:text-[#C77B43]">
                    {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#6E675D]">{item.summary}</p>
                <p className="text-[10px] font-mono leading-relaxed text-[#6E675D]/90" dangerouslySetInnerHTML={{ __html: item.topics }} />
                <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#DCD3C4] pt-3">
                  <span className="text-[10px] font-mono text-[#6E675D]" dangerouslySetInnerHTML={{ __html: item.lessons }} />
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#C77B43] transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </HorizontalRail>
      </section>

      <section aria-labelledby="gallery-title" className="space-y-4 sm:space-y-6 w-full min-w-0">
        <div className="border-b border-[#DCD3C4] pb-3 sm:pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-widest text-[#C77B43]">
              <Images className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Example photographs</span>
            </div>
            <h2 id="gallery-title" className="mt-1 text-2xl sm:text-3xl font-serif font-bold text-[#242321]">
              Study the frame
            </h2>
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#242321] hover:text-[#C77B43] focus-ring-ivory"
          >
            Visit the Gallery <ArrowRight className="h-3.5 w-3.5 text-[#C77B43]" />
          </Link>
        </div>

        <HorizontalRail label="Example photography collection">
          {GALLERY_STUDIES.map((study) => (
            <Link
              key={study.title}
              to="/gallery"
              className="group h-full overflow-hidden rounded-xl border border-[#DCD3C4] bg-[#E8E0D0] focus-ring-ivory"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#DDD4C2]">
                <img
                  src={study.image}
                  alt={study.alt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <span className="absolute left-3 top-3 rounded bg-[#242321]/85 px-2 py-1 text-[10px] font-mono tracking-wider text-[#F2EBDD]">
                  {study.category}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 p-4">
                <h3 className="font-serif text-lg font-bold leading-snug text-[#242321] group-hover:text-[#C77B43]">
                  {study.title}
                </h3>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#C77B43]" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </HorizontalRail>
      </section>


      {/* =========================================================================
          SECTION 5: THE INTERACTIVE LEARNING LABS
          (Split technical showcase for Simulator and Smart Guide)
          ========================================================================= */}
      <section className="space-y-4 sm:space-y-6 w-full">
        <div className="border-b border-[#DCD3C4] pb-3 sm:pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-1.5">
          <div>
            <span className="text-[11px] sm:text-xs font-mono font-semibold text-[#C77B43] uppercase tracking-widest block">
              Practical Training
            </span>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-[#242321] mt-0.5">
              Two interactive labs to test your skills
            </h2>
          </div>
          <span className="text-[11px] font-mono text-[#6E675D]">
            PRACTICE TOOLS
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 w-full">
          {/* Lab 1: Virtual Camera Simulator */}
          <div className="border border-[#3A3733] bg-[#242321] text-[#F2EBDD] rounded-xl p-5 sm:p-7 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
              <span className="exif-pill text-[10px]">CAMERA SIMULATOR</span>
                <span className="text-[11px] font-mono text-[#22C55E]">SIMULATED SCENE</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#F2EBDD]">
                Virtual Camera Simulator
              </h3>

              <p className="text-xs sm:text-sm font-sans text-[#DCD3C4] leading-relaxed">
                Explore how camera settings can affect a photo in this visual simulation. Phone cameras vary, and the illustration is not a live camera preview.
              </p>

              <ul className="text-xs font-sans text-[#DCD3C4] space-y-1.5">
                <li>&bull; <strong>Aperture:</strong> See an example of how aperture can affect light and depth of field.</li>
                <li>&bull; <strong>Shutter speed:</strong> Explore the relationship between exposure time and motion blur.</li>
                <li>&bull; <strong>ISO:</strong> See an illustration of how higher ISO can affect image noise.</li>
                <li>&bull; <strong>Exposure meter:</strong> Watch the simulator respond to your settings.</li>
              </ul>
            </div>

            <Link
              to="/practice?tab=simulator"
              className="btn-primary-orange w-full inline-flex items-center justify-between px-5 py-3 rounded-lg text-xs font-sans font-bold tracking-wider uppercase focus-ring-charcoal"
            >
              <span>Open Camera Simulator</span>
              <Sliders className="w-4 h-4 text-[#242321]" />
            </Link>
          </div>

          {/* Lab 2: Smart Camera Guide */}
          <div className="border border-[#3A3733] bg-[#242321] text-[#F2EBDD] rounded-xl p-5 sm:p-7 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="exif-pill text-[10px]">CAMERA GUIDE</span>
                <span className="text-[11px] font-mono text-[#C77B43]">LEVEL AND FRAMING</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#F2EBDD]">
                Smart Camera Guide
              </h3>

              <p className="text-xs sm:text-sm font-sans text-[#DCD3C4] leading-relaxed">
                Use the level guide to practise keeping a horizon straight and see how camera angle changes vertical lines.
              </p>

              <ul className="text-xs font-sans text-[#DCD3C4] space-y-1.5">
                <li>&bull; <strong>Level guide:</strong> Shows whether the phone is level or tilted.</li>
                <li>&bull; <strong>Framing guides:</strong> Choose a grid, crosshair, or vertical lines.</li>
                <li>&bull; <strong>Motion access:</strong> The guide may ask permission to use device motion. It does not need camera access.</li>
                <li>&bull; <strong>Manual control:</strong> Use the slider if device motion is unavailable.</li>
              </ul>
            </div>

            <Link
              to="/practice?tab=guide"
              className="w-full inline-flex items-center justify-between px-5 py-3 rounded-lg bg-[#2C2A28] hover:bg-[#3A3733] text-[#F2EBDD] border border-[#3A3733] text-xs font-sans font-bold tracking-wider uppercase transition-colors focus-ring-charcoal"
            >
              <span>Open Smart Camera Guide</span>
              <Compass className="w-4 h-4 text-[#C77B43]" />
            </Link>
          </div>
        </div>
      </section>


      {/* =========================================================================
          SECTION 6: TODAY'S FIELD ASSIGNMENT
          (Real student prompt, not fake marketing copy)
          ========================================================================= */}
      <section className="border border-[#DCD3C4] bg-[#E8E0D0] rounded-xl p-4 sm:p-8 space-y-5 w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#DCD3C4] pb-4">
          <div className="flex items-center space-x-2 text-xs font-mono font-semibold text-[#C77B43] uppercase tracking-wider">
            <Calendar className="w-4 h-4" />
            <span>DAILY PHOTOGRAPHY CHALLENGE</span>
          </div>
          <span className="text-[11px] font-mono text-[#6E675D]">A NEW PROMPT EACH DAY</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          {/* Reference Photographic Plate */}
          <figure className="lg:col-span-5 relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[300px] rounded-lg overflow-hidden bg-[#242321] border border-[#DCD3C4] m-0 group">
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80"
              alt="Architectural study of high-contrast diagonal shadows across concrete building facade"
              className="w-full h-full object-cover filter contrast-105 group-hover:scale-102 transition-transform duration-500"
              loading="lazy"
            />
            <figcaption className="absolute bottom-2.5 left-2.5 right-2.5 bg-[#242321]/90 backdrop-blur-sm text-[#F2EBDD] text-[10px] sm:text-[11px] font-sans p-2 rounded border border-[#DCD3C4]/30 space-y-0.5">
          <span className="font-semibold block text-[#C77B43] font-mono text-[10px] uppercase">Example photo</span>
              <span>An example of bright light and shadow shapes in a composition.</span>
            </figcaption>
          </figure>

          {/* Assignment Brief & Field Instructions */}
          <div className="lg:col-span-4 space-y-3">
            <span className="text-[11px] font-mono text-[#6E675D] uppercase">TODAY’S CHALLENGE &bull; SHADOWS</span>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#242321]">
              Photographing shadow shapes
            </h3>
            <p className="text-xs sm:text-sm font-sans text-[#6E675D] leading-relaxed">
              Try photographing in bright midday light. Look for clear shadows on walls, steps, or pavement, and notice how their shapes change the frame.
            </p>

            <div className="p-3.5 sm:p-4 rounded-lg bg-[#F2EBDD] border border-[#DCD3C4] space-y-2">
              <span className="text-[10px] font-mono font-bold text-[#242321] uppercase tracking-wider block">
                Try this:
              </span>
              <ul className="text-xs font-sans text-[#6E675D] space-y-1">
                <li>&bull; <strong>1.</strong> If available, use your camera’s exposure control to keep detail in bright areas.</li>
                <li>&bull; <strong>2.</strong> Notice how the exposure changes the shadows.</li>
                <li>&bull; <strong>3.</strong> Try placing a shadow diagonally across the frame.</li>
              </ul>
            </div>
          </div>

          {/* Submission Card */}
          <div className="lg:col-span-3 p-4 rounded-lg bg-[#F2EBDD] border border-[#DCD3C4] space-y-3 w-full">
            <span className="text-xs font-mono font-semibold text-[#242321] block">
              Assignment Submission
            </span>
            <p className="text-xs font-sans text-[#6E675D] leading-relaxed">
              Choose a photo for a temporary browser preview. The submission record is saved on this device; the photo is not uploaded to cloud storage.
            </p>
            <Link
              to="/challenges"
              className="btn-primary-orange w-full inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-lg text-xs font-sans font-bold tracking-wider uppercase focus-ring-ivory"
            >
              <span>Submit a Photo</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#242321]" />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="dashboard-title" className="border border-[#DCD3C4] rounded-2xl bg-[#E8E0D0] p-5 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-3">
          <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#C77B43]">
            Your next step
          </span>
          <h2 id="dashboard-title" className="font-serif text-2xl sm:text-3xl font-bold leading-tight text-[#242321]">
            Keep your learning in view.
          </h2>
          <p className="text-sm leading-relaxed text-[#6E675D]">
            Revisit your current progress, browse a lesson, or take another look at the example photographs.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            to="/dashboard"
            className="btn-primary-orange inline-flex items-center justify-between gap-5 rounded-lg px-4 py-3 text-xs font-sans font-bold uppercase tracking-wider focus-ring-ivory"
          >
            Open Dashboard <ArrowRight className="h-4 w-4 text-[#242321]" />
          </Link>
          <Link
            to="/gallery"
            className="inline-flex items-center justify-between gap-5 rounded-lg border border-[#DCD3C4] bg-[#F2EBDD] px-4 py-3 text-xs font-sans font-semibold uppercase tracking-wider text-[#242321] transition-colors hover:bg-[#DDD4C2] focus-ring-ivory"
          >
            Browse Gallery <Images className="h-4 w-4 text-[#C77B43]" />
          </Link>
        </div>
      </section>

    </div>
  )
}
