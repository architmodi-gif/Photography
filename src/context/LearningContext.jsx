import { createContext, useContext, useState, useEffect } from 'react'

const LearningContext = createContext(null)

const STORAGE_KEY = 'academy_learning_state_v1'

const DEFAULT_STATE = {
  completedLessons: [],
  quizResults: {},
  challengeSubmissions: {},
  galleryStudies: []
}

function isLegacyDemoSnapshot(savedState) {
  const demoLessons = [
    'vol-1/lesson-1', 'vol-1/lesson-2', 'vol-1/lesson-3', 'vol-1/lesson-4',
    'vol-2/lesson-1', 'vol-2/lesson-2', 'vol-3/lesson-1', 'vol-4/lesson-1'
  ]
  if (JSON.stringify(savedState.completedLessons) !== JSON.stringify(demoLessons)) return false

  const demoQuizResults = {
    'quiz-vol-1': { score: 100, passed: true, correctCount: 4, total: 4, date: '2026-11-20' },
    'quiz-vol-2': { score: 75, passed: true, correctCount: 3, total: 4, date: '2026-11-23' }
  }
  if (JSON.stringify(savedState.quizResults) !== JSON.stringify(demoQuizResults)) return false

  const demoChallenges = {
    Monday: ['Harsh Midday Shadows', '2026-11-27'],
    Tuesday: ['Leading Lines in Architecture', '2026-11-26'],
    Wednesday: ['Puddle Glass Symmetry', '2026-11-25'],
    Thursday: ['Micro Stone Fissures', '2026-11-24'],
    Saturday: ['Golden Hour Rim Lighting', '2026-11-22']
  }
  const challengeEntries = Object.entries(savedState.challengeSubmissions || {})
  if (challengeEntries.length !== Object.keys(demoChallenges).length) return false
  if (!challengeEntries.every(([day, record]) => (
    demoChallenges[day] && record?.title === demoChallenges[day][0] &&
    record.date === demoChallenges[day][1] && record.status === 'Verified'
  ))) return false

  const demoStudies = [
    ['study-1', 'Harsh Midday Shadow Geometry'],
    ['study-2', 'Natural Window Chiaroscuro Portrait'],
    ['study-3', 'Leading Lines & Wet Asphalt Reflection'],
    ['study-4', 'Golden Hour Rim Lighting']
  ]
  return Array.isArray(savedState.galleryStudies) && savedState.galleryStudies.length === demoStudies.length &&
    demoStudies.every(([id, title], index) => savedState.galleryStudies[index]?.id === id && savedState.galleryStudies[index]?.title === title)
}

function normalizeLearningState(savedState) {
  if (!savedState || typeof savedState !== 'object' || Array.isArray(savedState)) {
    return DEFAULT_STATE
  }
  if (isLegacyDemoSnapshot(savedState)) return { ...savedState, ...DEFAULT_STATE }

  const cleanTemporaryUrl = (entry, field) => {
    if (!entry || typeof entry !== 'object' || typeof entry[field] !== 'string') return entry
    if (/^(blob:|data:)/i.test(entry[field])) {
      const safeEntry = { ...entry }
      delete safeEntry[field]
      return safeEntry
    }
    return entry
  }

  const quizResults = savedState.quizResults && typeof savedState.quizResults === 'object' && !Array.isArray(savedState.quizResults)
    ? Object.fromEntries(Object.entries(savedState.quizResults).filter(([, value]) => value && typeof value === 'object' && !Array.isArray(value)))
    : {}

  const challengeSubmissions = savedState.challengeSubmissions && typeof savedState.challengeSubmissions === 'object' && !Array.isArray(savedState.challengeSubmissions)
    ? Object.fromEntries(Object.entries(savedState.challengeSubmissions)
      .filter(([, value]) => value && typeof value === 'object' && !Array.isArray(value))
      .map(([key, value]) => [key, cleanTemporaryUrl(value, 'photoUrl')]))
    : {}

  return {
    ...savedState,
    completedLessons: Array.isArray(savedState.completedLessons)
      ? savedState.completedLessons.filter((lessonKey) => typeof lessonKey === 'string')
      : [],
    quizResults,
    challengeSubmissions,
    galleryStudies: Array.isArray(savedState.galleryStudies)
      ? savedState.galleryStudies
        .filter((study) => study && typeof study === 'object' && !Array.isArray(study))
        .map((study) => cleanTemporaryUrl(study, 'imageUrl'))
      : []
  }
}

export function LearningProvider({ children }) {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        return normalizeLearningState(JSON.parse(saved))
      }
    } catch {
      // Fallback if local storage read fails
    }
    return DEFAULT_STATE
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Fallback if local storage quota exceeded
    }
  }, [state])

  // Lesson tracking
  const markLessonComplete = (courseId, lessonId) => {
    const key = `${courseId}/${lessonId}`
    setState((prev) => {
      const exists = prev.completedLessons.includes(key)
      const nextList = exists
        ? prev.completedLessons.filter((k) => k !== key)
        : [...prev.completedLessons, key]
      return { ...prev, completedLessons: nextList }
    })
  }

  const isLessonCompleted = (courseId, lessonId) => {
    const key = `${courseId}/${lessonId}`
    return state.completedLessons.includes(key)
  }

  // Quiz tracking
  const saveQuizResult = (quizId, score, passed, correctCount, total) => {
    setState((prev) => ({
      ...prev,
      quizResults: {
        ...prev.quizResults,
        [quizId]: {
          score,
          passed,
          correctCount,
          total,
          date: new Date().toISOString().split('T')[0]
        }
      }
    }))
  }

  const getQuizResult = (quizId) => state.quizResults[quizId] || null

  // Challenge tracking
  const recordChallengeSubmission = (day, submission) => {
    const safeSubmission = { ...submission }
    if (typeof safeSubmission.photoUrl === 'string' && /^(blob:|data:)/i.test(safeSubmission.photoUrl)) {
      delete safeSubmission.photoUrl
    }
    setState((prev) => ({
      ...prev,
      challengeSubmissions: {
        ...prev.challengeSubmissions,
        [day]: {
          ...safeSubmission,
          date: new Date().toISOString().split('T')[0],
          status: submission.status || 'Recorded locally'
        }
      }
    }))
  }

  // Gallery study management
  const addGalleryStudy = (study) => {
    const safeStudy = { ...study }
    if (typeof safeStudy.imageUrl === 'string' && /^(blob:|data:)/i.test(safeStudy.imageUrl)) {
      delete safeStudy.imageUrl
    }
    setState((prev) => ({
      ...prev,
      galleryStudies: [safeStudy, ...prev.galleryStudies]
    }))
  }

  const removeGalleryStudy = (id) => {
    setState((prev) => ({
      ...prev,
      galleryStudies: prev.galleryStudies.filter((s) => s.id !== id)
    }))
  }

  const resetAllProgress = () => {
    setState(DEFAULT_STATE)
  }

  const loadSampleProgress = () => {
    setState(DEFAULT_STATE)
  }

  return (
    <LearningContext.Provider
      value={{
        completedLessons: state.completedLessons,
        quizResults: state.quizResults,
        challengeSubmissions: state.challengeSubmissions,
        galleryStudies: state.galleryStudies,
        markLessonComplete,
        isLessonCompleted,
        saveQuizResult,
        getQuizResult,
        recordChallengeSubmission,
        addGalleryStudy,
        removeGalleryStudy,
        resetAllProgress,
        loadSampleProgress
      }}
    >
      {children}
    </LearningContext.Provider>
  )
}

export function useLearning() {
  const context = useContext(LearningContext)
  if (!context) {
    throw new Error('useLearning must be used within a LearningProvider')
  }
  return context
}
