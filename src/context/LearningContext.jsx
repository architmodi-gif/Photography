import { useCallback, useEffect, useRef, useState } from 'react'
import { useAuth } from './authContextValue'
import { LearningContext } from './learningContextValue'
import {
  applyProgressOperation,
  fetchProgressRows,
  progressStateFromRows
} from '../services/progressSyncService'

const STORAGE_KEY = 'academy_learning_state_v1'
const USER_CACHE_PREFIX = `${STORAGE_KEY}:user:`
const GUEST_BASELINE_PREFIX = 'academy_learning_guest_baseline_v1:'
const GUEST_OWNER_KEY = 'academy_learning_guest_owner_v1'
const OUTBOX_PREFIX = 'academy_learning_outbox_v1:'

const DEFAULT_STATE = {
  completedLessons: [],
  quizResults: {},
  challengeSubmissions: {},
  galleryStudies: []
}

function userCacheKey(userId) {
  return `${USER_CACHE_PREFIX}${userId}`
}

function guestBaselineKey(userId) {
  return `${GUEST_BASELINE_PREFIX}${userId}`
}

function outboxKey(userId) {
  return `${OUTBOX_PREFIX}${userId}`
}

function cloneDefaultState() {
  return {
    ...DEFAULT_STATE,
    completedLessons: [],
    quizResults: {},
    challengeSubmissions: {},
    galleryStudies: []
  }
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
    return cloneDefaultState()
  }
  if (isLegacyDemoSnapshot(savedState)) return { ...savedState, ...cloneDefaultState() }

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

function readState(key) {
  try {
    const saved = localStorage.getItem(key)
    return saved ? normalizeLearningState(JSON.parse(saved)) : cloneDefaultState()
  } catch {
    return cloneDefaultState()
  }
}

function storageKeyExists(key) {
  try {
    return localStorage.getItem(key) !== null
  } catch {
    return false
  }
}

function readJson(key, fallback) {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    throw new Error('Saved sync data could not be read from this browser.')
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    throw new Error('Sync data could not be saved in this browser. Free some storage and retry.')
  }
}

function reportSyncError(setStatus, setError, message) {
  setStatus('error')
  setError(message)
}

function makeOperationId() {
  return globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

function guestProgressChanges(previousState, currentState) {
  const previous = previousState || cloneDefaultState()
  const operations = []
  const previousLessons = new Set(previous.completedLessons)
  const currentLessons = new Set(currentState.completedLessons)
  const allLessonKeys = new Set([...previousLessons, ...currentLessons])

  for (const key of allLessonKeys) {
    const wasCompleted = previousLessons.has(key)
    const isCompleted = currentLessons.has(key)
    if (wasCompleted === isCompleted) continue
    const separator = key.indexOf('/')
    if (separator < 1) continue
    operations.push({
      id: makeOperationId(),
      type: 'lesson',
      courseId: key.slice(0, separator),
      lessonId: key.slice(separator + 1),
      completed: isCompleted
    })
  }

  const previousResults = previous.quizResults || {}
  const currentResults = currentState.quizResults || {}
  for (const [quizId, result] of Object.entries(currentResults)) {
    if (JSON.stringify(previousResults[quizId]) === JSON.stringify(result)) continue
    operations.push({
      id: makeOperationId(),
      type: 'quiz',
      quizId,
      result
    })
  }

  return operations
}

function readOutbox(userId) {
  const operations = readJson(outboxKey(userId), [])
  if (!Array.isArray(operations)) throw new Error('Saved progress sync queue is invalid.')
  return operations
}

function appendOutbox(userId, operations) {
  if (!operations.length) return
  const existing = readOutbox(userId)
  writeJson(outboxKey(userId), [...existing, ...operations])
}

export function LearningProvider({ children }) {
  const { user } = useAuth()
  const userId = user?.id || null
  return <LearningSession key={userId || 'guest'} userId={userId}>{children}</LearningSession>
}

function LearningSession({ children, userId }) {
  const [hadUserCache] = useState(() => userId ? storageKeyExists(userCacheKey(userId)) : false)
  const [state, setState] = useState(() => readState(userId ? userCacheKey(userId) : STORAGE_KEY))
  const stateRef = useRef(state)
  const activeUserIdRef = useRef(userId)
  const drainPromiseRef = useRef(Promise.resolve())
  const [syncStatus, setSyncStatus] = useState(userId ? 'syncing' : 'local')
  const [syncError, setSyncError] = useState('')

  const commitState = useCallback((update) => {
    const nextState = typeof update === 'function' ? update(stateRef.current) : update
    stateRef.current = nextState
    setState(nextState)
  }, [])

  const drainOutboxWorker = useCallback(async (targetUserId) => {
    if (!targetUserId || activeUserIdRef.current !== targetUserId) return

    setSyncStatus('syncing')
    setSyncError('')

    try {
      while (activeUserIdRef.current === targetUserId) {
        const operations = readOutbox(targetUserId)
        const operation = operations[0]
        if (!operation) break

        const result = await applyProgressOperation(targetUserId, operation)
        if (result.outcome === 'conflict') {
          setSyncStatus('conflict')
          setSyncError('A same-day quiz result could not be safely ordered against another device. Your local result is retained; no result was overwritten.')
          return
        }

        writeJson(outboxKey(targetUserId), operations.slice(1))
      }

      if (activeUserIdRef.current !== targetUserId) return
      const rows = await fetchProgressRows(targetUserId)
      if (activeUserIdRef.current !== targetUserId) return
      commitState((current) => progressStateFromRows(rows, current))
      setSyncStatus('synced')
      setSyncError('')
    } catch (error) {
      if (activeUserIdRef.current !== targetUserId) return
      setSyncStatus('error')
      setSyncError(error instanceof Error ? error.message : 'Progress could not be synced. Your local changes are retained.')
    }
  }, [commitState])

  const drainOutbox = useCallback((targetUserId) => {
    const nextRun = drainPromiseRef.current
      .catch(() => undefined)
      .then(() => drainOutboxWorker(targetUserId))
    drainPromiseRef.current = nextRun
    return nextRun
  }, [drainOutboxWorker])

  useEffect(() => {
    let active = true
    activeUserIdRef.current = userId
    if (!userId) {
      return undefined
    }

    const initializeAccount = async () => {
      try {
        await Promise.resolve()
        if (!active || activeUserIdRef.current !== userId) return
        const guestOwner = localStorage.getItem(GUEST_OWNER_KEY)
        const canMigrateGuest = !guestOwner || guestOwner === userId
        if (canMigrateGuest) {
          if (!guestOwner) localStorage.setItem(GUEST_OWNER_KEY, userId)
          const guestState = readState(STORAGE_KEY)
          if (!hadUserCache) {
            commitState((current) => ({
              ...current,
              challengeSubmissions: guestState.challengeSubmissions,
              galleryStudies: guestState.galleryStudies
            }))
          }
          const baseline = readJson(guestBaselineKey(userId), null)
          const operations = guestProgressChanges(baseline, guestState)
          appendOutbox(userId, operations)
          writeJson(guestBaselineKey(userId), guestState)
        }

        const rows = await fetchProgressRows(userId)
        if (!active || activeUserIdRef.current !== userId) return
        if (rows.length) commitState((current) => progressStateFromRows(rows, current))

        await drainOutbox(userId)
        if (!active || activeUserIdRef.current !== userId) return
      } catch (error) {
        if (!active || activeUserIdRef.current !== userId) return
        setSyncStatus('error')
        setSyncError(error instanceof Error ? error.message : 'Progress could not be loaded. Local progress is still available.')
      }
    }

    initializeAccount()
    return () => {
      active = false
      activeUserIdRef.current = null
    }
  }, [userId, hadUserCache, commitState, drainOutbox])

  useEffect(() => {
    try {
      localStorage.setItem(userId ? userCacheKey(userId) : STORAGE_KEY, JSON.stringify(state))
    } catch {
      if (userId) {
        reportSyncError(
          setSyncStatus,
          setSyncError,
          'Progress could not be cached in this browser. Remote progress remains available.'
        )
      }
    }
  }, [state, userId])

  const queueProgressOperation = useCallback((operation) => {
    if (!userId) return
    const queuedOperation = { ...operation, id: operation.id || makeOperationId() }
    try {
      appendOutbox(userId, [queuedOperation])
      void drainOutbox(userId)
    } catch (error) {
      setSyncStatus('error')
      setSyncError(error instanceof Error ? error.message : 'Progress is saved locally but could not be queued for sync.')
    }
  }, [userId, drainOutbox])

  const markLessonComplete = (courseId, lessonId) => {
    const key = `${courseId}/${lessonId}`
    const completed = !stateRef.current.completedLessons.includes(key)
    commitState((previous) => ({
      ...previous,
      completedLessons: completed
        ? [...previous.completedLessons, key]
        : previous.completedLessons.filter((item) => item !== key)
    }))
    queueProgressOperation({ type: 'lesson', courseId, lessonId, completed })
  }

  const isLessonCompleted = (courseId, lessonId) => {
    const key = `${courseId}/${lessonId}`
    return state.completedLessons.includes(key)
  }

  const saveQuizResult = (quizId, score, passed, correctCount, total) => {
    const attemptedAt = new Date().toISOString()
    const result = {
      score,
      passed,
      correctCount,
      total,
      date: attemptedAt.split('T')[0],
      attemptedAt
    }
    commitState((previous) => ({
      ...previous,
      quizResults: { ...previous.quizResults, [quizId]: result }
    }))
    queueProgressOperation({ type: 'quiz', quizId, result })
  }

  const getQuizResult = (quizId) => state.quizResults[quizId] || null

  const recordChallengeSubmission = (day, submission) => {
    const safeSubmission = { ...submission }
    if (typeof safeSubmission.photoUrl === 'string' && /^(blob:|data:)/i.test(safeSubmission.photoUrl)) {
      delete safeSubmission.photoUrl
    }
    commitState((previous) => ({
      ...previous,
      challengeSubmissions: {
        ...previous.challengeSubmissions,
        [day]: {
          ...safeSubmission,
          date: new Date().toISOString().split('T')[0],
          status: submission.status || 'Recorded locally'
        }
      }
    }))
  }

  const addGalleryStudy = (study) => {
    const safeStudy = { ...study }
    if (typeof safeStudy.imageUrl === 'string' && /^(blob:|data:)/i.test(safeStudy.imageUrl)) {
      delete safeStudy.imageUrl
    }
    commitState((previous) => ({
      ...previous,
      galleryStudies: [safeStudy, ...previous.galleryStudies]
    }))
  }

  const removeGalleryStudy = (id) => {
    commitState((previous) => ({
      ...previous,
      galleryStudies: previous.galleryStudies.filter((study) => study.id !== id)
    }))
  }

  const resetAllProgress = () => commitState(cloneDefaultState())
  const loadSampleProgress = () => commitState(cloneDefaultState())

  const retrySync = async () => {
    if (!userId) return
    await drainOutbox(userId)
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
        loadSampleProgress,
        syncStatus,
        syncError,
        retrySync,
        isAuthenticated: Boolean(userId)
      }}
    >
      {children}
    </LearningContext.Provider>
  )
}
