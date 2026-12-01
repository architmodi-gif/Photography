import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BookOpen,
  HelpCircle,
  Calendar,
  Flame,
  ArrowRight,
  Clock,
  Images
} from 'lucide-react'
import { useLearning } from '../context'
import { useAuth } from '../context/authContextValue'
import { coursesData } from '../data/coursesData'

export default function DashboardPage() {
  const {
    completedLessons,
    quizResults,
    challengeSubmissions,
    galleryStudies,
    syncStatus,
    syncError,
    retrySync,
    isAuthenticated
  } = useLearning()
  const { user, profile, profileError } = useAuth()
  const allLessons = coursesData.flatMap((course) => course.lessons.map((lesson) => ({ course, lesson })))
  const validLessonKeys = new Set(allLessons.map(({ course, lesson }) => `${course.id}/${lesson.id}`))
  const completedLessonCount = new Set(completedLessons.filter((key) => validLessonKeys.has(key))).size
  const nextLessonEntry = allLessons.find(({ course, lesson }) => !completedLessons.includes(`${course.id}/${lesson.id}`))
  const validQuizIds = new Set(coursesData.map((course) => course.quiz?.id).filter(Boolean))
  const quizList = Object.entries(quizResults)
    .filter(([quizId, result]) => validQuizIds.has(quizId) && result && typeof result === 'object')
    .map(([, result]) => result)
  const quizzesMastered = quizList.filter((quiz) => quiz.passed).length
  const averageQuizScore = quizList.length
    ? Math.round(quizList.reduce((total, quiz) => total + (Number(quiz.score) || 0), 0) / quizList.length)
    : 0
  const challengeDays = new Set(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'])
  const validSubmissions = Object.entries(challengeSubmissions)
    .filter(([day, submission]) => challengeDays.has(day) && submission && typeof submission === 'object')
  const recentSubmissions = validSubmissions.map(([day, submission]) => ({
    id: `submission-${day}`,
    title: submission.title || `${day} challenge`,
    date: submission.date || 'Date unavailable',
    status: submission.status || 'Recorded locally',
    challengeKey: day.toLowerCase(),
    imageUrl: submission.photoUrl
  }))
  const [localDate] = useState(() => {
    const now = new Date()
    return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
  })
  const data = {
    studentName: profile?.display_name || user?.email || 'Your learning dashboard',
    fellowshipRank: 'Photography learner',
    enrollmentDate: 'Self-paced study',
    localDate,
    streakDays: 0,
    lessonsCompleted: completedLessonCount,
    totalLessons: allLessons.length,
    quizzesMastered,
    totalQuizzes: coursesData.filter((course) => course.quiz).length,
    challengesCompleted: validSubmissions.length,
    targetChallenges: 7,
    totalUploads: galleryStudies.length,
    averageQuizScore,
    nextLesson: nextLessonEntry ? {
      volume: nextLessonEntry.course.volumeNumber,
      title: nextLessonEntry.lesson.title,
      courseId: nextLessonEntry.course.id,
      lessonId: nextLessonEntry.lesson.id,
      estimatedTime: nextLessonEntry.lesson.duration
    } : null,
    recentSubmissions
  }

  const totalUnits = data.totalLessons + data.totalQuizzes + data.targetChallenges
  const earnedUnits = data.lessonsCompleted + data.quizzesMastered + Math.min(data.challengesCompleted, data.targetChallenges)
  const progressPercent = totalUnits > 0 ? Math.round((earnedUnits / totalUnits) * 100) : 0
  return (
    <div className="space-y-6 sm:space-y-10 pb-20 w-full max-w-full overflow-x-hidden">
      {/* Student progress header */}
      <section className="border-b border-[#DCD3C4] pb-5 sm:pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 w-full">
        <div className="space-y-1.5 sm:space-y-2 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs font-mono text-[#6E675D]">
            <span>YOUR PROGRESS</span>
            <span>&bull;</span>
            <span>{data.fellowshipRank}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#242321] tracking-tight break-words">
            {data.studentName}
          </h1>
          <p className="text-xs sm:text-sm font-sans italic text-[#6E675D] leading-relaxed">
            Keep learning, one lesson at a time. &bull; {data.enrollmentDate}
          </p>
        </div>

        {/* Streak & Local Session Tag */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full sm:w-auto">
          <div className="px-3 py-1.5 sm:py-2 rounded-lg bg-[#E8E0D0] border border-[#DCD3C4] flex items-center space-x-2 font-mono text-xs text-[#242321]">
            <Flame className={`w-4 h-4 shrink-0 ${data.streakDays > 0 ? 'text-[#C77B43]' : 'text-[#6E675D]'}`} />
            <span>
              {isAuthenticated ? 'ACCOUNT PROGRESS' : 'PROGRESS SAVED ON THIS DEVICE'}
            </span>
          </div>

          <div className="px-3 py-1.5 sm:py-2 rounded-lg bg-[#E8E0D0] border border-[#DCD3C4] font-mono text-xs text-[#6E675D]">
            SESSION: <strong className="text-[#242321]">{data.localDate}</strong>
          </div>
        </div>
      </section>

      <section
        aria-live="polite"
        className={`rounded-lg border px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
          !isAuthenticated
            ? 'bg-[#E8E0D0] border-[#DCD3C4]'
            : syncStatus === 'synced'
              ? 'bg-[#DCFCE7] border-[#166534]/30'
              : syncStatus === 'error' || syncStatus === 'conflict'
                ? 'bg-[#FEE2E2] border-[#991B1B]/30'
                : 'bg-[#E8E0D0] border-[#DCD3C4]'
        }`}
      >
        <div className="min-w-0">
          <p className="text-xs font-mono uppercase tracking-wider text-[#242321]">
            {!isAuthenticated
              ? 'Guest learning'
              : syncStatus === 'synced'
                ? 'Progress synced'
                : syncStatus === 'conflict'
                  ? 'Progress needs attention'
                  : syncStatus === 'error'
                    ? 'Sync paused'
                    : 'Syncing progress…'}
          </p>
          <p className="text-xs text-[#6E675D] mt-1 leading-relaxed">
            {!isAuthenticated
              ? 'Your progress stays on this device. Sign in to sync lessons and quiz results across devices.'
              : syncError || 'Your lesson and latest quiz progress are linked to your account.'}
            {profileError ? ` Profile sync: ${profileError}` : ''}
          </p>
        </div>
        {isAuthenticated && syncStatus === 'error' && (
          <button type="button" onClick={retrySync} className="shrink-0 rounded-md border border-[#991B1B]/30 px-3 py-2 text-xs font-mono uppercase text-[#7F1D1D] hover:bg-[#FEE2E2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B]">
            Retry sync
          </button>
        )}
        {!isAuthenticated && (
          <Link to="/auth" className="shrink-0 rounded-md bg-[#242321] px-3 py-2 text-center text-xs font-mono uppercase text-[#F2EBDD] hover:bg-[#3D3A36]">
            Sign in
          </Link>
        )}
      </section>

      {/* Overall Progress Hero Card */}
      <section className="bg-[#E8E0D0] border border-[#DCD3C4] rounded-xl p-4 sm:p-8 space-y-4 sm:space-y-5 shadow-xs w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-xs font-mono font-semibold text-[#C77B43] uppercase tracking-wider block">
              Course progress
            </span>
            <h2 className="text-xl sm:text-3xl font-serif text-[#242321] mt-0.5">
              {progressPercent}% Complete
            </h2>
          </div>
          <div className="text-xs font-mono text-[#6E675D] sm:text-right leading-tight">
              <span>{earnedUnits} OF {totalUnits} ACTIVITIES COMPLETED</span>
            <p className="text-[10px] text-[#6E675D]/80 mt-0.5 break-words">
              ({data.lessonsCompleted} Lessons + {data.quizzesMastered} Quizzes + {Math.min(data.challengesCompleted, data.targetChallenges)} Challenges) / {totalUnits}
            </p>
          </div>
        </div>

        {/* Visual Progress Bar */}
        <div className="w-full h-2.5 sm:h-3 rounded-full bg-[#DDD4C2] overflow-hidden p-0.5 border border-[#DCD3C4]">
          <div 
            className="h-full rounded-full bg-[#242321] transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
      </section>

      {/* Four Core Metrics Grid (Clean 2-col on small mobile, 4-col on desktop) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 w-full">
        {/* Metric 1: Lessons */}
        <div className="bg-[#E8E0D0] border border-[#DCD3C4] rounded-xl p-3 sm:p-5 space-y-1 sm:space-y-2">
          <div className="flex items-center justify-between text-[#6E675D]">
            <span className="text-[10px] sm:text-xs font-mono font-medium truncate">LESSONS</span>
            <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C77B43] shrink-0" />
          </div>
          <div className="text-lg sm:text-2xl lg:text-3xl font-serif font-bold text-[#242321]">
              {data.lessonsCompleted} <span className="text-xs sm:text-sm font-sans font-normal text-[#6E675D]">/{data.totalLessons}</span>
          </div>
          <p className="text-[10px] sm:text-[11px] font-sans text-[#6E675D] truncate">6 courses</p>
        </div>

        {/* Metric 2: Quizzes */}
        <div className="bg-[#E8E0D0] border border-[#DCD3C4] rounded-xl p-3 sm:p-5 space-y-1 sm:space-y-2">
          <div className="flex items-center justify-between text-[#6E675D]">
            <span className="text-[10px] sm:text-xs font-mono font-medium truncate">QUIZZES</span>
            <HelpCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C77B43] shrink-0" />
          </div>
          <div className="text-lg sm:text-2xl lg:text-3xl font-serif font-bold text-[#242321]">
            {data.quizzesMastered} <span className="text-xs sm:text-sm font-sans font-normal text-[#6E675D]">/{data.totalQuizzes}</span>
          </div>
            <p className="text-[10px] sm:text-[11px] font-sans text-[#6E675D] truncate">
            {data.averageQuizScore > 0 ? `Average score: ${data.averageQuizScore}%` : 'No quiz attempts yet'}
          </p>
        </div>

        {/* Metric 3: Challenges */}
        <div className="bg-[#E8E0D0] border border-[#DCD3C4] rounded-xl p-3 sm:p-5 space-y-1 sm:space-y-2">
          <div className="flex items-center justify-between text-[#6E675D]">
            <span className="text-[10px] sm:text-xs font-mono font-medium truncate">CHALLENGES</span>
            <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C77B43] shrink-0" />
          </div>
          <div className="text-lg sm:text-2xl lg:text-3xl font-serif font-bold text-[#242321]">
            {data.challengesCompleted} <span className="text-xs sm:text-sm font-sans font-normal text-[#6E675D]">/{data.targetChallenges}d</span>
          </div>
          <p className="text-[10px] sm:text-[11px] font-sans text-[#6E675D] truncate">Saved on this device</p>
        </div>

        {/* Metric 4: Gallery uploads */}
        <div className="bg-[#E8E0D0] border border-[#DCD3C4] rounded-xl p-3 sm:p-5 space-y-1 sm:space-y-2">
          <div className="flex items-center justify-between text-[#6E675D]">
            <span className="text-[10px] sm:text-xs font-mono font-medium truncate">GALLERY</span>
            <Images className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C77B43] shrink-0" />
          </div>
          <div className="text-lg sm:text-2xl lg:text-3xl font-serif font-bold text-[#242321]">
            {data.totalUploads} <span className="text-xs sm:text-sm font-sans font-normal text-[#6E675D]">Photos</span>
          </div>
          <p className="text-[10px] sm:text-[11px] font-sans text-[#6E675D] truncate">Saved on this device</p>
        </div>
      </section>

      {/* Resume Studies Section */}
      <section className="bg-[#E8E0D0] border border-[#DCD3C4] rounded-xl p-4 sm:p-8 space-y-3 sm:space-y-4 w-full">
        <div className="flex items-center space-x-2 text-xs font-mono text-[#C77B43] uppercase tracking-wider">
          <Clock className="w-3.5 h-3.5 shrink-0" />
          <span>CONTINUE LEARNING</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6">
          <div className="space-y-1.5 sm:space-y-2 max-w-xl">
            <span className="text-[11px] sm:text-xs font-mono text-[#6E675D] block">
              {data.nextLesson ? `${data.nextLesson.volume} - NEXT LESSON` : 'CURRICULUM COMPLETE'}
            </span>
            <h3 className="text-lg sm:text-2xl font-serif font-bold text-[#242321] leading-snug">
              {data.nextLesson?.title || 'You have completed the curriculum'}
            </h3>
            <p className="text-xs sm:text-sm font-sans text-[#6E675D] leading-relaxed">
              {data.nextLesson ? `Continue with ${data.nextLesson.title}.` : 'You have completed every lesson in the curriculum.'}
            </p>
          </div>

          <Link
            to={data.nextLesson ? `/learn/${data.nextLesson.courseId}/${data.nextLesson.lessonId}` : '/learn'}
            className="btn-primary-orange w-full sm:w-auto px-5 py-3 rounded-lg text-xs font-sans font-bold tracking-wider uppercase inline-flex items-center justify-center space-x-2 focus-ring-ivory shrink-0"
          >
            <span>{data.nextLesson ? (data.lessonsCompleted ? 'Resume Lesson' : 'Start Course 1') : 'View Courses'}</span>
            <ArrowRight className="w-4 h-4 text-[#242321]" />
          </Link>
        </div>
      </section>

      {/* Recent Field Submissions / Contact Sheet */}
      <section className="space-y-3 sm:space-y-4 w-full">
        <div className="border-b border-[#DCD3C4] pb-2.5 sm:pb-3 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <span className="text-[10px] sm:text-xs font-mono text-[#C77B43] uppercase tracking-wider block">
              Challenge submissions
            </span>
            <h3 className="text-lg sm:text-xl font-serif text-[#242321] truncate">Recent submissions</h3>
          </div>
          <Link
            to="/gallery"
            className="text-xs font-mono text-[#242321] hover:underline flex items-center space-x-1 shrink-0"
          >
            <span>VIEW GALLERY</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#C77B43]" />
          </Link>
        </div>

        {data.recentSubmissions.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 w-full">
            {data.recentSubmissions.map((item) => (
              <div 
                key={item.id} 
                className="bg-[#E8E0D0] border border-[#DCD3C4] rounded-lg overflow-hidden flex flex-col w-full"
              >
                <div className="h-36 sm:h-44 relative bg-[#DDD4C2] overflow-hidden">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover filter contrast-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#6E675D] text-xs font-mono">
                      Temporary image preview unavailable
                    </div>
                  )}
                  <div className="absolute top-2 left-2">
                    <span className="exif-pill-dark text-[10px]">{item.date}</span>
                  </div>
                  <div className="absolute top-2 right-2">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#22C55E]/20 text-[#166534] border border-[#22C55E]/40 font-bold">
                      {item.status}
                    </span>
                  </div>
                </div>
                <div className="p-3 sm:p-4 space-y-1">
                  <h4 className="text-xs sm:text-sm font-serif font-bold text-[#242321] truncate">{item.title}</h4>
                  <p className="text-[10px] sm:text-[11px] font-mono text-[#6E675D]">TAG: #{item.challengeKey}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-[#E8E0D0] border border-[#DCD3C4] rounded-xl p-6 sm:p-8 text-center space-y-3 w-full">
            <Images className="w-7 h-7 sm:w-8 sm:h-8 text-[#6E675D] mx-auto" />
          <h4 className="text-base font-serif text-[#242321]">No challenge submissions yet</h4>
            <p className="text-xs font-sans text-[#6E675D] max-w-md mx-auto leading-relaxed">
              Complete a daily challenge to see your submission here.
            </p>
            <Link
              to="/challenges"
              className="inline-block px-4 py-2 rounded-md bg-[#F2EBDD] hover:bg-[#DDD4C2] border border-[#DCD3C4] text-xs font-mono text-[#242321] transition-colors focus-ring-ivory"
            >
              View today's challenge
            </Link>
          </div>
        )}
      </section>
    </div>
  )
}
