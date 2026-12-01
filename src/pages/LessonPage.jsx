import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  BookOpen,
  Clock,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Award,
  ArrowLeft,
  Sliders,
  Grid
} from 'lucide-react'
import { coursesData } from '../data/coursesData'
import { BeforeAfterSlider, CompositionGridOverlay } from '../components/courses'
import { useLearning } from '../context'

export default function LessonPage() {
  const { courseId, lessonId } = useParams()
  const [showGridTool, setShowGridTool] = useState(false)
  const { isLessonCompleted, markLessonComplete } = useLearning()

  // Find course and lesson
  const course = coursesData.find((c) => c.id === courseId)
  if (!course) {
    return (
      <section aria-labelledby="course-not-found-title" className="py-20 text-center space-y-4">
        <h1 id="course-not-found-title" className="text-2xl font-serif text-[#242321]">Course not found</h1>
        <p className="text-sm text-[#6E675D]">This course could not be found.</p>
        <Link
          to="/learn"
          className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-lg bg-[#242321] text-[#F2EBDD] font-mono text-xs uppercase tracking-wider hover:bg-[#3D3A36] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C77B43] focus-visible:ring-offset-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to courses</span>
        </Link>
      </section>
    )
  }

  const lessonIndex = course.lessons.findIndex((l) => l.id === lessonId)
  const lesson = course.lessons[lessonIndex]

  if (!lesson) {
    return (
      <section aria-labelledby="lesson-not-found-title" className="py-20 text-center space-y-4">
        <h1 id="lesson-not-found-title" className="text-2xl font-serif text-[#242321]">Lesson not found</h1>
        <p className="text-sm text-[#6E675D]">This lesson is not part of this course.</p>
        <Link
          to="/learn"
          className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-lg bg-[#242321] text-[#F2EBDD] font-mono text-xs uppercase tracking-wider hover:bg-[#3D3A36] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C77B43] focus-visible:ring-offset-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to courses</span>
        </Link>
      </section>
    )
  }

  const prevLesson = lessonIndex > 0 ? course.lessons[lessonIndex - 1] : null
  const nextLesson = lessonIndex < course.lessons.length - 1 ? course.lessons[lessonIndex + 1] : null
  const isCompleted = isLessonCompleted(course.id, lesson.id)

  return (
    <section aria-labelledby="lesson-title" className="space-y-8 sm:space-y-12 pb-24 max-w-3xl mx-auto min-w-0">
      {/* Editorial Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs font-mono text-[#6E675D] border-b border-[#DCD3C4] pb-4">
        <Link
          to="/learn"
          className="hover:text-[#242321] transition-colors flex items-center space-x-1"
        >
          <BookOpen className="w-3.5 h-3.5 text-[#C77B43]" />
          <span>Courses</span>
        </Link>
        <span>/</span>
        <span className="text-[#6E675D] truncate max-w-[140px] sm:max-w-none">
          {course.volumeNumber}
        </span>
        <span>/</span>
        <span aria-current="page" className="text-[#242321] font-semibold truncate max-w-[140px] sm:max-w-none">
          Lesson {lesson.number}
        </span>
      </nav>

      {/* Lesson Header Masthead */}
      <header className="space-y-3 sm:space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-2 text-xs font-mono text-[#C77B43] tracking-widest uppercase font-semibold">
            <span>{course.volumeNumber}</span>
            <span>&bull;</span>
            <span>LESSON {lesson.number} OF {String(course.lessons.length).padStart(2, '0')}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={isCompleted}
              onClick={() => markLessonComplete(course.id, lesson.id)}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded text-xs font-mono uppercase tracking-wider transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#242321] ${
                isCompleted
                  ? 'bg-[#166534] text-white font-bold'
                  : 'bg-[#E8E0D0] text-[#242321] border border-[#DCD3C4] hover:bg-[#DDD4C3]'
              }`}
            >
              <CheckCircle2 className={`w-3.5 h-3.5 ${isCompleted ? 'text-white' : 'text-[#6E675D]'}`} />
              <span>{isCompleted ? 'Lesson Completed' : 'Mark Complete'}</span>
            </button>

            <div className="flex items-center space-x-1.5 text-xs font-mono text-[#6E675D] bg-[#E8E0D0] px-2.5 py-1 rounded border border-[#DCD3C4]">
              <Clock className="w-3.5 h-3.5 text-[#6E675D]" />
              <span>{lesson.duration} READ</span>
            </div>
          </div>
        </div>

        <h1 id="lesson-title" className="text-2xl sm:text-4xl md:text-5xl font-serif text-[#242321] font-bold tracking-tight leading-[1.15]">
          {lesson.title}
        </h1>

        <p className="text-base sm:text-lg text-[#6E675D] font-sans leading-relaxed border-l-2 border-[#C77B43] pl-3 py-1">
          {lesson.overview}
        </p>
      </header>

      {/* Main Editorial Article Body */}
      <article aria-label="Lesson content" className="prose prose-neutral max-w-prose space-y-6 text-[#242321] font-sans text-base leading-relaxed">
        {lesson.content
          .trim()
          .split('\n\n')
          .map((paragraph, idx) => (
            <p key={idx} className="leading-relaxed sm:leading-loose text-[#33312D]">
              {paragraph.trim()}
            </p>
          ))}
      </article>

      {/* Interactive Visual Comparator (The Core Educational Feature) */}
      {lesson.comparison && (
        <section className="pt-2">
          <div className="mb-2">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#C77B43] font-semibold flex items-center space-x-1.5">
              <Sliders className="w-3.5 h-3.5" />
              <span>Compare the examples</span>
            </h2>
          </div>

          <BeforeAfterSlider
            badImage={lesson.comparison.badImage}
            goodImage={lesson.comparison.goodImage}
            badLabel={lesson.comparison.badLabel}
            goodLabel={lesson.comparison.goodLabel}
            badExif={lesson.comparison.badExif}
            goodExif={lesson.comparison.goodExif}
            title={lesson.comparison.title}
            description={lesson.comparison.description}
          />
        </section>
      )}

      {/* Interactive Composition Grid Tool (Toggleable for field analysis) */}
      <section className="bg-[#E8E0D0] p-4 sm:p-6 rounded-xl border border-[#DCD3C4] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-serif font-bold text-base sm:text-lg text-[#242321] flex items-center space-x-2">
              <Grid className="w-4 h-4 text-[#C77B43]" />
              <span>Composition guide</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#6E675D]">
              Try grid and line guides over an example photo.
            </p>
          </div>
          <button
            type="button"
            aria-expanded={showGridTool}
            onClick={() => setShowGridTool(!showGridTool)}
            className="self-start sm:self-auto px-3 py-1.5 rounded text-xs font-mono bg-[#242321] text-[#F2EBDD] hover:bg-[#3D3A36] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#242321]"
          >
            {showGridTool ? 'Close guide' : 'Open guide'}
          </button>
        </div>

        {showGridTool && (
          <div className="pt-2">
            <CompositionGridOverlay
              imageSrc={lesson.comparison?.goodImage || course.coverImage}
              title="Geometric Framing Analysis"
              description="See how lines and shapes sit within the frame."
              exif={lesson.comparison?.goodExif || course.coverExif}
            />
          </div>
        )}
      </section>

      {/* Field Takeaways & Memorization Box */}
      {lesson.takeaways && lesson.takeaways.length > 0 && (
        <section className="bg-[#E8E0D0] p-5 sm:p-7 rounded-xl border border-[#DCD3C4] space-y-3">
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-5 h-5 text-[#C77B43]" />
            <h3 className="font-serif font-bold text-lg text-[#242321]">
              Key points
            </h3>
          </div>
          <ul className="space-y-2.5 pt-1 text-xs sm:text-sm text-[#33312D]">
            {lesson.takeaways.map((takeaway, idx) => (
              <li key={idx} className="flex items-start space-x-2.5">
                <span className="font-mono text-xs font-bold text-[#C77B43] mt-0.5 shrink-0">
                  [{idx + 1}]
                </span>
                <span className="leading-relaxed">{takeaway}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Volume Syllabus Chapter Navigator (Quick Index) */}
      <section className="border-t border-[#DCD3C4] pt-8 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#6E675D] font-semibold">
            {course.title} lessons
          </h2>
          <span className="font-mono text-xs text-[#C77B43]">
            Lesson {lessonIndex + 1} of {course.lessons.length}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {course.lessons.map((item) => {
            const isCurrent = item.id === lesson.id
            const itemCompleted = isLessonCompleted(course.id, item.id)
            return (
              <Link
                key={item.id}
                to={`/learn/${course.id}/${item.id}`}
                aria-current={isCurrent ? 'page' : undefined}
                className={`p-3 rounded-lg border text-xs transition-colors flex items-center justify-between ${
                  isCurrent
                    ? 'bg-[#242321] text-[#F2EBDD] border-[#242321] font-semibold shadow-sm'
                    : 'bg-[#E8E0D0] text-[#242321] border-[#DCD3C4] hover:bg-[#DDD4C3]'
                }`}
              >
                <div className="flex items-center space-x-2.5 truncate">
                  <span
                    className={`font-mono text-[11px] ${
                      isCurrent ? 'text-[#C77B43]' : 'text-[#6E675D]'
                    }`}
                  >
                    {item.number}
                  </span>
                  <span className="truncate">{item.title}</span>
                </div>
                <div className="flex items-center space-x-1.5 shrink-0 ml-2">
                  {itemCompleted && (
                    <CheckCircle2 className="w-4 h-4 text-[#22C55E]" title="Lesson Completed" />
                  )}
                  {isCurrent && (
                    <span className="font-mono text-[10px] uppercase bg-[#C77B43] text-[#242321] px-1.5 py-0.5 rounded font-bold">
                      Active
                    </span>
                  )}
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Lesson Navigation Footer */}
      <nav aria-label="Lesson navigation" className="border-t-2 border-[#DCD3C4] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Previous Lesson */}
        {prevLesson ? (
          <Link
            to={`/learn/${course.id}/${prevLesson.id}`}
            aria-label={`Previous lesson: ${prevLesson.title}`}
            className="w-full sm:w-auto flex items-center justify-center sm:justify-start space-x-2 px-4 py-2.5 rounded-lg border border-[#DCD3C4] bg-[#E8E0D0] hover:bg-[#DDD4C3] text-[#242321] font-mono text-xs uppercase tracking-wider transition-colors"
          >
            <ChevronLeft className="w-4 h-4 text-[#C77B43]" />
            <span>Previous lesson</span>
          </Link>
        ) : (
          <Link
            to="/learn"
            className="w-full sm:w-auto flex items-center justify-center sm:justify-start space-x-2 px-4 py-2.5 rounded-lg border border-[#DCD3C4] bg-[#E8E0D0] hover:bg-[#DDD4C3] text-[#242321] font-mono text-xs uppercase tracking-wider transition-colors"
          >
            <ChevronLeft className="w-4 h-4 text-[#C77B43]" />
            <span>All courses</span>
          </Link>
        )}

        {/* Next Lesson OR Volume Examination */}
        {nextLesson ? (
          <Link
            to={`/learn/${course.id}/${nextLesson.id}`}
            aria-label={`Next lesson: ${nextLesson.title}`}
            className="w-full sm:w-auto flex items-center justify-center sm:justify-end space-x-2 px-5 py-2.5 rounded-lg bg-[#242321] hover:bg-[#3D3A36] text-[#F2EBDD] font-mono text-xs uppercase tracking-wider transition-colors shadow-sm"
          >
            <span>Next lesson</span>
            <ChevronRight className="w-4 h-4 text-[#C77B43]" />
          </Link>
        ) : (
          <Link
            to={`/learn/${course.id}/quiz`}
            className="w-full sm:w-auto flex items-center justify-center sm:justify-end space-x-2 px-5 py-2.5 rounded-lg bg-[#C77B43] hover:bg-[#B36932] text-[#242321] font-mono text-xs uppercase tracking-wider font-bold transition-colors shadow-sm focus:ring-2 focus:ring-[#242321]"
          >
            <Award className="w-4 h-4 text-[#242321]" />
            <span>Take course quiz &rarr;</span>
          </Link>
        )}
      </nav>
    </section>
  )
}
