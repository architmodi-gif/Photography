import { Link } from 'react-router-dom'
import { ArrowRight, Sliders, Calendar, BookOpen, Compass, Eye, Shield, CheckCircle2 } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="space-y-12 sm:space-y-20 pb-20 w-full max-w-full overflow-x-hidden">
      
      {/* =========================================================================
          SECTION 1: COVER PLATE & EDITORIAL THESIS
          ========================================================================= */}
      <section className="w-full">
        <div className="border border-[#DCD3C4] bg-[#E8E0D0] rounded-xl overflow-hidden shadow-xs w-full">
          {/* Masthead Catalog Strip */}
          <div className="border-b border-[#DCD3C4] px-3.5 sm:px-6 py-2 sm:py-2.5 flex items-center justify-between text-xs text-[#6E675D] font-mono gap-2">
            <span className="font-semibold text-[#242321] shrink-0 text-[11px] sm:text-xs">
              <span className="hidden sm:inline">PHOTOGRAPHY ACADEMY &bull; </span>ISSUE NO. 01
            </span>
            <span className="shrink-0 text-[10px] sm:text-xs tracking-wider text-[#6E675D]">THE MOBILE SENSOR DISPATCH</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            {/* Authentic Photographic Plate */}
            <figure className="lg:col-span-7 relative min-h-[260px] sm:min-h-[460px] bg-[#DDD4C2] overflow-hidden group m-0">
              <img
                src="https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=1400&q=80"
                alt="Documentary street photograph of high contrast light and shadows with solitary figure"
                className="w-full h-full object-cover object-center filter contrast-105 group-hover:scale-102 transition-transform duration-700"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#242321]/75 via-transparent to-transparent lg:hidden"></div>

              {/* Natural Photographic Field Study Caption */}
              <figcaption className="absolute bottom-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2">
                <div className="bg-[#242321]/90 backdrop-blur-sm border border-[#DCD3C4]/30 text-[#F2EBDD] text-[11px] font-sans px-2.5 py-1 rounded flex items-center space-x-1.5 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C77B43]"></span>
                  <span className="font-medium">Example: Midday light and shadows</span>
                </div>
                <span className="hidden sm:inline-block bg-[#242321]/90 backdrop-blur-sm border border-[#DCD3C4]/20 text-[#DCD3C4] text-[10px] font-mono px-2 py-0.5 rounded">
                  Manual AE Lock &bull; Contrast Priority
                </span>
              </figcaption>
            </figure>

            {/* Editorial Essay & Core Proposition */}
            <div className="lg:col-span-5 p-4 sm:p-8 lg:p-10 flex flex-col justify-between bg-[#E8E0D0] space-y-6">
              <div className="space-y-3 sm:space-y-4">
                <div className="inline-flex items-center space-x-2 text-[11px] sm:text-xs font-mono font-semibold text-[#C77B43] uppercase tracking-wider">
                  <span>START HERE</span>
                  <span>&bull;</span>
                  <span>ESSENTIAL CRAFT</span>
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-serif font-bold text-[#242321] leading-[1.14] tracking-tight break-words">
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


      {/* =========================================================================
          SECTION 2: THREE HARD TRUTHS ABOUT MOBILE SENSORS
          (Authentic photography knowledge, not marketing buzzwords)
          ========================================================================= */}
      <section className="space-y-4 sm:space-y-6 w-full">
        <div className="border-b border-[#DCD3C4] pb-3 sm:pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-1.5">
          <div>
            <span className="text-[11px] sm:text-xs font-mono font-semibold text-[#C77B43] uppercase tracking-widest block">
              Phone Photography Basics
            </span>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-[#242321] mt-0.5">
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
      <section className="space-y-4 sm:space-y-6 w-full">
        <div className="border-b border-[#DCD3C4] pb-3 sm:pb-4 flex items-center justify-between gap-2">
          <div>
            <span className="text-[11px] sm:text-xs font-mono font-semibold text-[#C77B43] uppercase tracking-widest block">
              Curriculum Index
            </span>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-[#242321] mt-0.5">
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

        <div className="border border-[#DCD3C4] bg-[#E8E0D0] rounded-xl divide-y divide-[#DCD3C4] overflow-hidden w-full">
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
          ].map((item, idx) => (
            <Link
              key={item.vol}
              to={`/learn/${item.id}/lesson-1`}
              className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-4 hover:bg-[#DDD4C2]/50 transition-colors focus-ring-ivory group"
            >
              <div className="flex items-start space-x-3 sm:space-x-4 min-w-0">
                <span className="font-mono text-xs font-bold text-[#C77B43] shrink-0 pt-0.5">
                  {item.vol}
                </span>
                <div className="space-y-1 min-w-0">
                  <h3 className="text-base sm:text-lg font-serif font-bold text-[#242321] group-hover:text-[#C77B43] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-sans text-[#6E675D] leading-relaxed">
                    {item.summary}
                  </p>
                  <p className="text-[11px] font-mono text-[#6E675D]/80 pt-0.5" dangerouslySetInnerHTML={{ __html: item.topics }} />
                </div>
              </div>

              <div className="flex items-center justify-between md:justify-end space-x-3 shrink-0 pt-1 md:pt-0 border-t md:border-t-0 border-[#DCD3C4]/60">
                <span className="text-[11px] font-mono text-[#6E675D]" dangerouslySetInnerHTML={{ __html: item.lessons }} />
                <ArrowRight className="w-4 h-4 text-[#C77B43] group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>


      {/* =========================================================================
          SECTION 4: THE INTERACTIVE LEARNING LABS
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
          SECTION 5: TODAY'S FIELD ASSIGNMENT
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

    </div>
  )
}
