import { coursesData } from '../data/coursesData'
import { supabase } from '../lib/supabaseClient'

const PROGRESS_COLUMNS = 'user_id, course_id, completed_lesson_ids, quiz_id, quiz_score, quiz_passed, quiz_correct_count, quiz_total, quiz_date, created_at, updated_at'
const COURSE_BY_ID = new Map(coursesData.map((course) => [course.id, course]))
const QUIZ_BY_ID = new Map(coursesData.filter((course) => course.quiz).map((course) => [course.quiz.id, course]))

function nextUpdatedAt(previousValue) {
  const now = Date.now()
  const previous = Date.parse(previousValue || '')
  return new Date(Math.max(now, Number.isNaN(previous) ? 0 : previous + 1)).toISOString()
}

function quizResultFromRow(row) {
  if (!row.quiz_id || row.quiz_score === null || row.quiz_passed === null ||
      row.quiz_correct_count === null || row.quiz_total === null || !row.quiz_date) {
    return null
  }
  return {
    score: row.quiz_score,
    passed: row.quiz_passed,
    correctCount: row.quiz_correct_count,
    total: row.quiz_total,
    date: row.quiz_date
  }
}

export function progressStateFromRows(rows, baseState) {
  const completedLessons = new Set(baseState?.completedLessons || [])
  const quizResults = { ...(baseState?.quizResults || {}) }

  for (const row of rows) {
    const course = COURSE_BY_ID.get(row.course_id)
    if (!course) continue

    const validLessonIds = new Set(course.lessons.map((lesson) => lesson.id))
    for (const lessonId of Array.isArray(row.completed_lesson_ids) ? row.completed_lesson_ids : []) {
      if (validLessonIds.has(lessonId)) completedLessons.add(`${course.id}/${lessonId}`)
    }

    const remoteResult = quizResultFromRow(row)
    if (!remoteResult || course.quiz?.id !== row.quiz_id) continue
    const localResult = quizResults[row.quiz_id]
    if (!localResult || remoteResult.date > localResult.date) {
      quizResults[row.quiz_id] = remoteResult
    }
  }

  return {
    ...(baseState || {}),
    completedLessons: [...completedLessons],
    quizResults
  }
}

export async function fetchProgressRows(userId) {
  const { data, error } = await supabase
    .from('course_progress')
    .select(PROGRESS_COLUMNS)
    .eq('user_id', userId)

  if (error) throw error
  return data || []
}

function validateOperation(operation) {
  if (operation?.type === 'lesson') {
    const course = COURSE_BY_ID.get(operation.courseId)
    if (!course || !course.lessons.some((lesson) => lesson.id === operation.lessonId) ||
        typeof operation.completed !== 'boolean') {
      throw new Error('The lesson progress update is invalid.')
    }
    return { course, quiz: null }
  }

  if (operation?.type === 'quiz') {
    const course = QUIZ_BY_ID.get(operation.quizId)
    const result = operation.result
    if (!course || !result ||
        !Number.isInteger(result.score) || result.score < 0 || result.score > 100 ||
        typeof result.passed !== 'boolean' ||
        !Number.isInteger(result.correctCount) || result.correctCount < 0 ||
        !Number.isInteger(result.total) || result.total < 1 ||
        result.correctCount > result.total ||
        !/^\d{4}-\d{2}-\d{2}$/.test(result.date)) {
      throw new Error('The quiz progress update is invalid.')
    }
    return { course, quiz: course.quiz }
  }

  throw new Error('The progress update type is not supported.')
}

function sameQuizResult(row, result, quizId) {
  return row.quiz_id === quizId &&
    row.quiz_score === result.score &&
    row.quiz_passed === result.passed &&
    row.quiz_correct_count === result.correctCount &&
    row.quiz_total === result.total &&
    row.quiz_date === result.date
}

function quizConflictOutcome(row, operation) {
  const result = operation.result
  if (!row.quiz_id || row.quiz_score === null || row.quiz_date === null) return 'apply'
  if (sameQuizResult(row, result, operation.quizId)) return 'unchanged'
  if (row.quiz_date > result.date) return 'remote-newer'
  if (row.quiz_date < result.date) return 'apply'

  const localAttempt = Date.parse(result.attemptedAt || '')
  const remoteUpdate = Date.parse(row.updated_at || '')
  if (!Number.isNaN(localAttempt) && !Number.isNaN(remoteUpdate) && localAttempt > remoteUpdate) {
    return 'apply'
  }
  return 'conflict'
}

function rowForOperation(row, userId, courseId, operation, nextTimestamp) {
  const nextRow = {
    ...(row || {}),
    user_id: userId,
    course_id: courseId,
    completed_lesson_ids: Array.isArray(row?.completed_lesson_ids) ? [...row.completed_lesson_ids] : [],
    quiz_id: row?.quiz_id ?? null,
    quiz_score: row?.quiz_score ?? null,
    quiz_passed: row?.quiz_passed ?? null,
    quiz_correct_count: row?.quiz_correct_count ?? null,
    quiz_total: row?.quiz_total ?? null,
    quiz_date: row?.quiz_date ?? null,
    updated_at: nextTimestamp
  }

  if (operation.type === 'lesson') {
    const ids = new Set(nextRow.completed_lesson_ids)
    if (operation.completed) ids.add(operation.lessonId)
    else ids.delete(operation.lessonId)
    nextRow.completed_lesson_ids = [...ids]
  } else {
    nextRow.quiz_id = operation.quizId
    nextRow.quiz_score = operation.result.score
    nextRow.quiz_passed = operation.result.passed
    nextRow.quiz_correct_count = operation.result.correctCount
    nextRow.quiz_total = operation.result.total
    nextRow.quiz_date = operation.result.date
  }

  return nextRow
}

export async function applyProgressOperation(userId, operation) {
  const { course } = validateOperation(operation)

  for (let attempt = 0; attempt < 8; attempt += 1) {
    const { data: current, error: readError } = await supabase
      .from('course_progress')
      .select(PROGRESS_COLUMNS)
      .eq('user_id', userId)
      .eq('course_id', course.id)
      .maybeSingle()

    if (readError) throw readError

    if (operation.type === 'quiz' && current) {
      const outcome = quizConflictOutcome(current, operation)
      if (outcome !== 'apply') return { outcome, row: current }
    }

    const updated = rowForOperation(current, userId, course.id, operation, nextUpdatedAt(current?.updated_at))

    if (!current) {
      const { data, error } = await supabase
        .from('course_progress')
        .insert(updated)
        .select(PROGRESS_COLUMNS)
        .single()

      if (error?.code === '23505') continue
      if (error) throw error
      return { outcome: 'applied', row: data }
    }

    const values = {
      completed_lesson_ids: updated.completed_lesson_ids,
      quiz_id: updated.quiz_id,
      quiz_score: updated.quiz_score,
      quiz_passed: updated.quiz_passed,
      quiz_correct_count: updated.quiz_correct_count,
      quiz_total: updated.quiz_total,
      quiz_date: updated.quiz_date,
      updated_at: updated.updated_at
    }
    const { data, error } = await supabase
      .from('course_progress')
      .update(values)
      .eq('user_id', userId)
      .eq('course_id', course.id)
      .eq('updated_at', current.updated_at)
      .select(PROGRESS_COLUMNS)
      .maybeSingle()

    if (error) throw error
    if (data) return { outcome: 'applied', row: data }
  }

  throw new Error('Progress changed repeatedly on another device. Please retry sync.')
}
