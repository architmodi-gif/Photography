import { Link } from 'react-router-dom'
import {
  BookOpen,
  Clock,
  Award,
  Layers,
  Camera,
  CheckCircle2,
  ArrowRight
} from 'lucide-react'
import { coursesData } from '../data/coursesData'
import { useLearning } from '../context'
import { HorizontalRail } from '../components/common'

export default function LearnPage() {
  const { completedLessons, quizResults, isLessonCompleted } = useLearning()
  const totalPassedQuizzes = Object.values(quizResults).filter((q) => q.passed).length

  return (
    <div className="space-y-10 sm:space-y-14 pb-24">
      {/* Editorial Masthead */}
      <section className="border-b border-[#DCD3C4] pb-8 space-y-3">
        <div className="flex items-center space-x-2 text-xs font-mono text-[#C77B43] font-semibold tracking-wider uppercase">
          <BookOpen className="w-3.5 h-3.5 text-[#C77B43]" />
          <span>PHOTOGRAPHY COURSES &bull; SIX TOPICS</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-serif text-[#242321] tracking-tight font-bold">
          Photography Courses
        </h1>

        <p className="text-sm sm:text-base text-[#6E675D] max-w-2xl leading-relaxed">
          Six courses cover phone camera controls, exposure, composition, light, documentary photography, and editing. Lessons include visual examples and a short quiz.
        </p>

        {/* Curriculum Stats Bar */}
        <div className="pt-3 flex flex-wrap items-center gap-3 text-xs font-mono text-[#6E675D]">
          <span className="bg-[#E8E0D0] px-2.5 py-1 rounded border border-[#DCD3C4]">
            <strong className="text-[#242321]">{completedLessons.length}</strong> of 24 Lessons Studied
          </span>
          <span>&bull;</span>
          <span className="bg-[#E8E0D0] px-2.5 py-1 rounded border border-[#DCD3C4]">
            <strong className="text-[#242321]">{totalPassedQuizzes}</strong> of 6 quizzes passed
          </span>
          <span>&bull;</span>
          <span className="bg-[#E8E0D0] px-2.5 py-1 rounded border border-[#DCD3C4]">
            75% Pass Threshold
          </span>
          <span>&bull;</span>
          <span className="text-[#C77B43] font-bold">Lessons for phone photographers</span>
        </div>
      </section>

      <section aria-labelledby="curriculum-title" className="space-y-4 sm:space-y-6 min-w-0">
        <div className="border-b border-[#DCD3C4] pb-3 sm:pb-4">
          <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#C77B43]">
            The curriculum
          </span>
          <h2 id="curriculum-title" className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#242321]">
            Browse all six courses
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6E675D]">
            Each course includes four lessons and a short quiz. Scroll through the collection, or open a lesson directly.
          </p>
        </div>

        <HorizontalRail label="All six photography courses">
        {coursesData.map((course) => {
          const completedCount = course.lessons.filter((l) =>
            isLessonCompleted(course.id, l.id)
          ).length
          const quizResult = quizResults[course.quiz?.id]
          const isCourseComplete = completedCount === course.lessons.length && quizResult?.passed

          return (
            <article
              key={course.id}
              className={`h-full bg-[#E8E0D0] border rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-200 group shadow-sm hover:shadow-md ${
                isCourseComplete ? 'border-[#166534]' : 'border-[#DCD3C4] hover:border-[#C77B43]/60'
              }`}
            >
              <div>
                {/* Cover Image Plate with Reference Camera Settings */}
                <div className="relative aspect-[16/9] sm:aspect-[16/10] overflow-hidden bg-[#242321]">
                  <img
                    src={course.coverImage}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500 opacity-95 group-hover:opacity-100"
                    loading="lazy"
                  />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 bg-[#242321]/90 backdrop-blur-sm border border-[#DCD3C4]/30 text-[#F2EBDD] text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase tracking-wider flex items-center space-x-1.5">
                    <span>{course.volumeNumber}</span>
                    {isCourseComplete && (
                      <CheckCircle2 className="w-3 h-3 text-[#22C55E]" />
                    )}
                  </div>

                  <div className="absolute top-3 right-3 bg-[#242321]/90 backdrop-blur-sm border border-[#DCD3C4]/30 text-[#F2EBDD] text-[10px] font-mono px-2 py-0.5 rounded flex items-center space-x-1">
                    <Clock className="w-3 h-3 text-[#C77B43]" />
                    <span>{course.totalDuration}</span>
                  </div>

                  {/* Bottom Camera Settings Pill */}
                  {course.coverExif && (
                    <div className="absolute bottom-2.5 left-2.5 bg-[#242321]/90 backdrop-blur-sm border border-[#DCD3C4]/30 text-[#DCD3C4] text-[10px] font-mono px-2 py-0.5 rounded flex items-center space-x-1 max-w-[90%] truncate">
                      <Camera className="w-3 h-3 text-[#C77B43] shrink-0" />
                      <span
                        className="truncate"
                        dangerouslySetInnerHTML={{ __html: course.coverExif }}
                      />
                    </div>
                  )}
                </div>

                {/* Monograph Text Details */}
                <div className="p-5 sm:p-7 space-y-4">
                  <div className="space-y-1.5">
                    <h3 className="text-xl sm:text-2xl font-serif text-[#242321] font-bold group-hover:text-[#C77B43] transition-colors leading-snug">
                      <Link to={`/learn/${course.id}/${course.lessons[0].id}`}>
                        {course.title}
                      </Link>
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6E675D] font-sans leading-relaxed">
                      {course.description}
                    </p>
                  </div>

                  {/* Chapter Outline Accordion / Listing */}
                  <div className="border-t border-[#DCD3C4] pt-3.5 space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-[#6E675D] uppercase tracking-wider font-semibold">
                        Lessons ({course.lessons.length})
                      </span>
                      <span className="text-[#C77B43] font-bold">
                        {completedCount}/{course.lessons.length} Completed
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      {course.lessons.map((lesson) => {
                        const isLessonDone = isLessonCompleted(course.id, lesson.id)
                        return (
                          <Link
                            key={lesson.id}
                            to={`/learn/${course.id}/${lesson.id}`}
                            className="flex items-center justify-between p-2 rounded hover:bg-[#F2EBDD] text-xs transition-colors group/item"
                          >
                            <div className="flex items-center space-x-2 truncate pr-2">
                              {isLessonDone ? (
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E] shrink-0" />
                              ) : (
                                <span className="font-mono text-[11px] text-[#C77B43] shrink-0">
                                  {lesson.number}.
                                </span>
                              )}
                              <span className="text-[#242321] group-hover/item:text-[#C77B43] truncate font-medium">
                                {lesson.title}
                              </span>
                            </div>
                            <span className="font-mono text-[10px] text-[#6E675D] shrink-0">
                              {lesson.duration}
                            </span>
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Monograph Action Bar */}
              <div className="px-5 sm:px-7 pb-5 sm:pb-7 pt-2 flex items-center justify-between border-t border-[#DCD3C4] gap-2">
                <Link
                  to={`/learn/${course.id}/${course.lessons[0].id}`}
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-[#242321] hover:bg-[#3D3A36] text-[#F2EBDD] font-mono text-xs uppercase tracking-wider font-semibold transition-colors shadow-sm focus:ring-2 focus:ring-[#242321]"
                >
                  <span>Start Course</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C77B43]" />
                </Link>

                <Link
                  to={`/learn/${course.id}/quiz`}
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg border font-mono text-xs uppercase tracking-wider transition-colors focus:ring-2 focus:ring-[#242321] ${
                    quizResult?.passed
                      ? 'bg-[#DCFCE7] border-[#166534] text-[#14532D] font-bold'
                      : 'border-[#DCD3C4] bg-[#F2EBDD] hover:bg-[#DDD4C3] text-[#242321]'
                  }`}
                >
                  <Award className={`w-3.5 h-3.5 ${quizResult?.passed ? 'text-[#166534]' : 'text-[#C77B43]'}`} />
                  <span>{quizResult?.passed ? `Passed (${quizResult.score}%)` : 'Take Quiz'}</span>
                </Link>
              </div>
            </article>
          )
        })}
        </HorizontalRail>
      </section>

      {/* Editorial Pedagogical Philosophy Note */}
      <section className="bg-[#E8E0D0] p-6 sm:p-8 rounded-xl border border-[#DCD3C4] space-y-3">
        <div className="flex items-center space-x-2 text-xs font-mono text-[#C77B43] uppercase tracking-wider font-bold">
          <Layers className="w-4 h-4 text-[#C77B43]" />
          <span>About these courses</span>
        </div>
        <h3 className="font-serif font-bold text-lg sm:text-xl text-[#242321]">
          Start with light, composition, and camera controls
        </h3>
        <p className="text-xs sm:text-sm text-[#6E675D] leading-relaxed max-w-3xl">
          Start by noticing the light and deciding what should hold attention in the frame. The courses cover focus, exposure, composition, portraits, documentary photography, and editing. Try each idea with your own camera and compare the results.
        </p>
      </section>
    </div>
  )
}
