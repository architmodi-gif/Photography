import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  Award,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  BookOpen,
  ArrowLeft,
  AlertCircle
} from 'lucide-react'
import { coursesData } from '../data/coursesData'
import { useLearning } from '../context'

export default function QuizPage() {
  const { courseId } = useParams()
  const { saveQuizResult } = useLearning()

  // Find course and its quiz
  const courseIndex = coursesData.findIndex((c) => c.id === courseId)
  const course = coursesData[courseIndex]
  const nextCourse = courseIndex < coursesData.length - 1 ? coursesData[courseIndex + 1] : null

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false)
  const [userAnswers, setUserAnswers] = useState([]) // array of { questionId, selectedIndex, isCorrect }
  const [isExamFinished, setIsExamFinished] = useState(false)

  if (!course || !course.quiz) {
    return (
      <section aria-labelledby="quiz-not-found-title" className="py-20 text-center space-y-4">
        <h1 id="quiz-not-found-title" className="text-2xl font-serif text-[#242321]">Quiz not found</h1>
        <p className="text-sm text-[#6E675D]">This quiz could not be found.</p>
        <Link
          to="/learn"
          className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-lg bg-[#242321] text-[#F2EBDD] font-mono text-xs uppercase tracking-wider focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C77B43] focus-visible:ring-offset-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to courses</span>
        </Link>
      </section>
    )
  }

  const quiz = course.quiz
  const totalQuestions = quiz.questions.length
  const currentQ = quiz.questions[currentQuestionIndex]

  // Calculate score
  const correctCount = userAnswers.filter((a) => a.isCorrect).length
  const scorePercent = Math.round((correctCount / totalQuestions) * 100)
  const hasPassed = scorePercent >= quiz.passingScore
  const questionProgress = Math.round((currentQuestionIndex / totalQuestions) * 100)

  const handleSelectOption = (idx) => {
    if (isAnswerSubmitted) return
    setSelectedOption(idx)
  }

  const handleSubmitAnswer = () => {
    if (selectedOption === null || isAnswerSubmitted) return

    const isCorrect = selectedOption === currentQ.correctIndex
    const answerRecord = {
      questionId: currentQ.id,
      questionText: currentQ.question,
      selectedIndex: selectedOption,
      correctIndex: currentQ.correctIndex,
      isCorrect,
      explanation: currentQ.explanation,
      options: currentQ.options
    }

    setUserAnswers((prev) => [...prev, answerRecord])
    setIsAnswerSubmitted(true)
  }

  const handleNextQuestion = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1)
      setSelectedOption(null)
      setIsAnswerSubmitted(false)
    } else {
      setIsExamFinished(true)
      saveQuizResult(quiz.id, scorePercent, hasPassed, correctCount, totalQuestions)
    }
  }

  const handleRetakeExam = () => {
    setCurrentQuestionIndex(0)
    setSelectedOption(null)
    setIsAnswerSubmitted(false)
    setUserAnswers([])
    setIsExamFinished(false)
  }

  return (
    <div className="space-y-8 sm:space-y-12 pb-24 max-w-3xl mx-auto min-w-0">
      {/* Editorial Header / Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs font-mono text-[#6E675D] border-b border-[#DCD3C4] pb-4">
        <Link
          to="/learn"
          className="hover:text-[#242321] transition-colors flex items-center space-x-1"
        >
          <BookOpen className="w-3.5 h-3.5 text-[#C77B43]" />
          <span>Courses</span>
        </Link>
        <span>/</span>
        <Link
          to={`/learn/${course.id}/${course.lessons[0].id}`}
          className="hover:text-[#242321] transition-colors truncate max-w-[150px] sm:max-w-none"
        >
          {course.volumeNumber}
        </Link>
        <span>/</span>
        <span aria-current="page" className="text-[#242321] font-semibold">Course quiz</span>
      </nav>

      {/* Main Examination Canvas */}
      {!isExamFinished ? (
        <section className="space-y-6 sm:space-y-8">
          {/* Examination Title Header */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[#C77B43] font-bold">
                {course.volumeNumber} &bull; FIELD EVALUATION
              </span>
              <span className="font-mono text-xs text-[#6E675D] bg-[#E8E0D0] px-2.5 py-1 rounded border border-[#DCD3C4]">
                PASS THRESHOLD: {quiz.passingScore}%
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-serif text-[#242321] font-bold tracking-tight">
              {quiz.title}
            </h1>

            {/* Progress Bar & Counter */}
            <div className="pt-2 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono text-[#6E675D]">
                <span>
                  Question {String(currentQuestionIndex + 1).padStart(2, '0')} of {String(totalQuestions).padStart(2, '0')}
                </span>
                <span>{questionProgress}% Completed</span>
              </div>
              <div
                role="progressbar"
                aria-label="Quiz progress"
                aria-valuemin={0}
                aria-valuemax={totalQuestions}
                aria-valuenow={currentQuestionIndex}
                aria-valuetext={`${currentQuestionIndex} of ${totalQuestions} questions completed`}
                className="w-full h-1.5 bg-[#DCD3C4] rounded-full overflow-hidden"
              >
                <div
                  className="h-full bg-[#C77B43] transition-all duration-300"
                  style={{ width: `${questionProgress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Test Paper Sheet */}
          <div className="bg-[#E8E0D0] p-5 sm:p-8 rounded-xl border border-[#DCD3C4] shadow-sm space-y-6">
            {/* Question Text */}
            <div className="space-y-2">
              <span className="font-mono text-[11px] text-[#6E675D] uppercase tracking-wider block">
                Technical Query #{currentQuestionIndex + 1}
              </span>
              <h2 id="current-question-title" className="text-lg sm:text-xl font-serif text-[#242321] font-bold leading-snug">
                {currentQ.question}
              </h2>
            </div>

            {/* Multiple Choice Options */}
            <div role="group" aria-labelledby="current-question-title" className="space-y-3 pt-2">
              {currentQ.options.map((optionText, idx) => {
                const optionLetter = String.fromCharCode(65 + idx) // 'A', 'B', 'C', 'D'
                const isSelected = selectedOption === idx
                const isCorrect = idx === currentQ.correctIndex

                // Determine border and background styles based on answered state
                let optionStyle = 'border-[#DCD3C4] bg-[#F2EBDD] text-[#242321] hover:bg-[#DDD4C3]'

                if (isAnswerSubmitted) {
                  if (isCorrect) {
                    optionStyle = 'border-[#166534] bg-[#DCFCE7] text-[#14532D] font-medium shadow-sm'
                  } else if (isSelected && !isCorrect) {
                    optionStyle = 'border-[#991B1B] bg-[#FEE2E2] text-[#7F1D1D]'
                  } else {
                    optionStyle = 'border-[#DCD3C4]/60 bg-[#F2EBDD]/60 text-[#8C8275] opacity-70'
                  }
                } else if (isSelected) {
                  optionStyle = 'border-[#242321] bg-[#242321] text-[#F2EBDD] shadow-sm'
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    aria-pressed={isSelected}
                    disabled={isAnswerSubmitted}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left p-3.5 sm:p-4 rounded-lg border transition-all flex items-start space-x-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#242321] ${optionStyle}`}
                  >
                    <span
                      className={`font-mono text-xs font-bold w-6 h-6 rounded flex items-center justify-center shrink-0 mt-0.5 ${
                        isSelected && !isAnswerSubmitted
                          ? 'bg-[#C77B43] text-[#242321]'
                          : isAnswerSubmitted && isCorrect
                          ? 'bg-[#166534] text-white'
                          : isAnswerSubmitted && isSelected && !isCorrect
                          ? 'bg-[#991B1B] text-white'
                          : 'bg-[#DCD3C4] text-[#242321]'
                      }`}
                    >
                      {optionLetter}
                    </span>
                    <span className="text-xs sm:text-sm leading-relaxed flex-1 pt-0.5">
                      {optionText}
                    </span>
                    {isAnswerSubmitted && isCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-[#166534] shrink-0 mt-0.5" />
                    )}
                    {isAnswerSubmitted && isSelected && !isCorrect && (
                      <XCircle className="w-5 h-5 text-[#991B1B] shrink-0 mt-0.5" />
                    )}
                  </button>
                )
              })}
            </div>

            {/* Pedagogical Explanation Rationale (Shown after submission) */}
            {isAnswerSubmitted && (
              <div
                role="status"
                aria-live="polite"
                aria-atomic="true"
                className={`p-4 rounded-lg border text-xs sm:text-sm space-y-1.5 transition-all ${
                  selectedOption === currentQ.correctIndex
                    ? 'border-[#166534] bg-[#DCFCE7] text-[#14532D]'
                    : 'border-[#991B1B] bg-[#FEE2E2] text-[#7F1D1D]'
                }`}
              >
                <div className="flex items-center space-x-1.5 font-mono text-[11px] font-bold uppercase tracking-wider">
                  {selectedOption === currentQ.correctIndex ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-[#166534]" />
                      <span>Answer explanation</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-4 h-4 text-[#991B1B]" />
                      <span>Review this point</span>
                    </>
                  )}
                </div>
                <p className="leading-relaxed">{currentQ.explanation}</p>
              </div>
            )}

            {/* Action Bar */}
            <div className="pt-2 flex items-center justify-end border-t border-[#DCD3C4]">
              {!isAnswerSubmitted ? (
                <button
                  type="button"
                  disabled={selectedOption === null}
                  onClick={handleSubmitAnswer}
                  className={`px-6 py-2.5 rounded-lg font-mono text-xs uppercase tracking-wider font-bold transition-colors shadow-sm focus:ring-2 focus:ring-[#242321] ${
                    selectedOption !== null
                      ? 'bg-[#C77B43] hover:bg-[#B36932] text-[#242321] cursor-pointer'
                      : 'bg-[#DCD3C4] text-[#8C8275] cursor-not-allowed'
                  }`}
                >
                  Confirm Answer
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="px-6 py-2.5 rounded-lg bg-[#242321] hover:bg-[#3D3A36] text-[#F2EBDD] font-mono text-xs uppercase tracking-wider font-semibold transition-colors flex items-center space-x-2 shadow-sm focus:ring-2 focus:ring-[#242321]"
                >
                  <span>
                    {currentQuestionIndex < totalQuestions - 1 ? 'Next question' : 'View results'}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#C77B43]" />
                </button>
              )}
            </div>
          </div>
        </section>
      ) : (
        /* Examination Completion & Grading Report Screen */
        <section className="space-y-8">
          {/* Certificate / Verdict Plate */}
          <section
            aria-labelledby="quiz-result-title"
            aria-live="polite"
            className={`p-6 sm:p-10 rounded-xl border text-center space-y-4 shadow-sm ${
              hasPassed
                ? 'bg-[#E8E0D0] border-[#166534]'
                : 'bg-[#E8E0D0] border-[#991B1B]'
            }`}
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#242321] border-2 border-[#C77B43] mx-auto shadow-md">
              <Award className="w-8 h-8 text-[#C77B43]" />
            </div>

            <div className="space-y-1">
              <span className="font-mono text-xs uppercase tracking-widest text-[#6E675D]">
                {course.volumeNumber} EXAMINATION RESULT
              </span>
              <h2 id="quiz-result-title" className="text-2xl sm:text-4xl font-serif font-bold text-[#242321]">
                {hasPassed ? 'Quiz passed' : 'Keep practising'}
              </h2>
            </div>

            {/* Score Ring / Pill */}
            <div className="inline-block py-2 px-6 rounded-full bg-[#242321] text-[#F2EBDD] font-mono text-sm sm:text-base border border-[#C77B43]">
              Your score: <span className="font-bold text-[#C77B43]">{scorePercent}%</span> ({correctCount}/{totalQuestions} correct)
            </div>

            <p className="max-w-md mx-auto text-xs sm:text-sm text-[#6E675D] leading-relaxed">
              {hasPassed
                ? `You passed this quiz with ${scorePercent}%. You can continue to the next course or try the quiz again.`
                : `You need ${quiz.passingScore}% to pass. Review the lessons and try again when you are ready.`}
            </p>

            {/* Navigation Actions */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              {hasPassed ? (
                <>
                  {nextCourse ? (
                    <Link
                      to={`/learn/${nextCourse.id}/${nextCourse.lessons[0].id}`}
                      className="w-full sm:w-auto px-6 py-3 rounded-lg bg-[#C77B43] hover:bg-[#B36932] text-[#242321] font-mono text-xs uppercase tracking-wider font-bold transition-colors shadow-sm flex items-center justify-center space-x-2"
                    >
                      <span>Continue to {nextCourse.title}</span>
                      <ArrowRight className="w-4 h-4 text-[#242321]" />
                    </Link>
                  ) : (
                    <Link
                      to="/learn"
                      className="w-full sm:w-auto px-6 py-3 rounded-lg bg-[#C77B43] hover:bg-[#B36932] text-[#242321] font-mono text-xs uppercase tracking-wider font-bold transition-colors shadow-sm"
                    >
                      Back to courses
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={handleRetakeExam}
                    className="w-full sm:w-auto px-5 py-3 rounded-lg border border-[#DCD3C4] bg-[#F2EBDD] hover:bg-[#DDD4C3] text-[#242321] font-mono text-xs uppercase tracking-wider transition-colors flex items-center justify-center space-x-2"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-[#6E675D]" />
                    <span>Try the quiz again</span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={handleRetakeExam}
                    className="w-full sm:w-auto px-6 py-3 rounded-lg bg-[#242321] hover:bg-[#3D3A36] text-[#F2EBDD] font-mono text-xs uppercase tracking-wider font-bold transition-colors flex items-center justify-center space-x-2 shadow-sm"
                  >
                    <RotateCcw className="w-4 h-4 text-[#C77B43]" />
                    <span>Try again</span>
                  </button>
                  <Link
                    to={`/learn/${course.id}/${course.lessons[0].id}`}
                    className="w-full sm:w-auto px-5 py-3 rounded-lg border border-[#DCD3C4] bg-[#F2EBDD] hover:bg-[#DDD4C3] text-[#242321] font-mono text-xs uppercase tracking-wider transition-colors flex items-center justify-center space-x-2"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-[#6E675D]" />
                    <span>Review Lessons</span>
                  </Link>
                </>
              )}
            </div>
          </section>

          {/* Detailed Question by Question Audit */}
          <div className="space-y-4 pt-4">
            <h3 className="font-serif font-bold text-lg sm:text-xl text-[#242321] border-b border-[#DCD3C4] pb-2">
              Your answers
            </h3>

            <div className="space-y-3">
              {userAnswers.map((record, idx) => (
                <div
                  key={record.questionId}
                  className="bg-[#E8E0D0] p-4 sm:p-5 rounded-lg border border-[#DCD3C4] space-y-2 text-xs sm:text-sm"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[#6E675D]">
                      #{idx + 1}
                    </span>
                    <span
                      className={`font-mono text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                        record.isCorrect
                          ? 'bg-[#DCFCE7] text-[#14532D]'
                          : 'bg-[#FEE2E2] text-[#7F1D1D]'
                      }`}
                    >
                      {record.isCorrect ? 'Correct' : 'Incorrect'}
                    </span>
                  </div>

                  <p className="font-serif font-semibold text-[#242321]">
                    {record.questionText}
                  </p>

                  <div className="space-y-1 text-xs">
                    <div className="text-[#6E675D]">
                    <span className="font-bold">Your answer:</span>{' '}
                      <span className={record.isCorrect ? 'text-[#14532D]' : 'text-[#7F1D1D]'}>
                        {record.options[record.selectedIndex]}
                      </span>
                    </div>
                    {!record.isCorrect && (
                      <div className="text-[#14532D]">
                        <span className="font-bold">Correct answer:</span>{' '}
                        {record.options[record.correctIndex]}
                      </div>
                    )}
                  </div>

                  <p className="text-[11px] sm:text-xs text-[#6E675D] border-t border-[#DCD3C4] pt-2 leading-relaxed">
                    <span className="font-bold text-[#242321]">Explanation:</span> {record.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
