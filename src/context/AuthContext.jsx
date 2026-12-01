import { useEffect, useMemo, useRef, useState } from 'react'
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient'
import { AuthContext } from './authContextValue'

function messageFromError(error) {
  return error instanceof Error ? error.message : 'Something went wrong. Please try again.'
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(isSupabaseConfigured)
  const [authError, setAuthError] = useState('')
  const [profile, setProfile] = useState(null)
  const [profileError, setProfileError] = useState('')
  const activeProfileUserId = useRef(null)

  useEffect(() => {
    if (!isSupabaseConfigured) return undefined

    let active = true
    let receivedAuthEvent = false
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      receivedAuthEvent = true
      if (!active) return
      const nextUserId = nextSession?.user?.id || null
      if (activeProfileUserId.current !== nextUserId) {
        setProfile(null)
        setProfileError('')
      }
      activeProfileUserId.current = nextUserId
      setSession(nextSession)
      setLoading(false)
      setAuthError('')
    })

    supabase.auth.getSession()
      .then(({ data, error }) => {
        if (!active || receivedAuthEvent) return
        if (error) setAuthError(error.message)
        const nextUserId = data.session?.user?.id || null
        if (activeProfileUserId.current !== nextUserId) {
          setProfile(null)
          setProfileError('')
        }
        activeProfileUserId.current = nextUserId
        setSession(data.session)
        setLoading(false)
      })
      .catch((error) => {
        if (!active || receivedAuthEvent) return
        setAuthError(messageFromError(error))
        setLoading(false)
      })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  const user = session?.user
  const userId = user?.id
  const displayName = typeof user?.user_metadata?.display_name === 'string'
    ? user.user_metadata.display_name.trim()
    : ''

  useEffect(() => {
    if (!userId || !isSupabaseConfigured) return undefined

    let active = true
    const syncProfile = async () => {
      const { data: existingProfile, error: readError } = await supabase
        .from('profiles')
        .select('id, display_name, avatar_url, created_at, updated_at')
        .eq('id', userId)
        .maybeSingle()

      if (readError) throw readError

      const profileName = displayName
        ? displayName
        : existingProfile?.display_name
      const updatedAt = new Date().toISOString()
      let profileData

      if (existingProfile) {
        const values = { updated_at: updatedAt }
        if (profileName !== undefined && profileName !== existingProfile.display_name) {
          values.display_name = profileName
        }
        const { data, error } = await supabase
          .from('profiles')
          .update(values)
          .eq('id', userId)
          .select('id, display_name, avatar_url, created_at, updated_at')
          .single()
        if (error) throw error
        profileData = data
      } else {
        const { data, error } = await supabase
          .from('profiles')
          .insert({
            id: userId,
            display_name: profileName || null,
            updated_at: updatedAt
          })
          .select('id, display_name, avatar_url, created_at, updated_at')
          .single()

        if (error?.code !== '23505') {
          if (error) throw error
          profileData = data
        } else {
          const { data: racedProfile, error: racedReadError } = await supabase
            .from('profiles')
            .select('id, display_name, avatar_url, created_at, updated_at')
            .eq('id', userId)
            .single()
          if (racedReadError) throw racedReadError
          const values = { updated_at: updatedAt }
          if (displayName && displayName !== racedProfile.display_name) {
            values.display_name = displayName
          }
          const { data: updatedProfile, error: updateError } = await supabase
            .from('profiles')
            .update(values)
            .eq('id', userId)
            .select('id, display_name, avatar_url, created_at, updated_at')
            .single()
          if (updateError) throw updateError
          profileData = updatedProfile
        }
      }

      if (active) {
        setProfile(profileData)
        setProfileError('')
      }
    }

    syncProfile().catch((error) => {
      if (active) setProfileError(messageFromError(error))
    })

    return () => {
      active = false
    }
  }, [userId, displayName])

  const signUp = async ({ email, password, displayName }) => {
    setAuthError('')
    if (!isSupabaseConfigured) {
      const error = new Error('Authentication is not configured for this application.')
      setAuthError(error.message)
      return { data: null, error }
    }

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: displayName ? { display_name: displayName } : {}
        }
      })
      if (error) throw error
      return { data, error: null }
    } catch (error) {
      setAuthError(messageFromError(error))
      return { data: null, error }
    }
  }

  const signIn = async ({ email, password }) => {
    setAuthError('')
    if (!isSupabaseConfigured) {
      const error = new Error('Authentication is not configured for this application.')
      setAuthError(error.message)
      return { data: null, error }
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) throw error
      return { data, error: null }
    } catch (error) {
      setAuthError(messageFromError(error))
      return { data: null, error }
    }
  }

  const signOut = async () => {
    setAuthError('')
    try {
      const { error } = await supabase.auth.signOut()
      if (error) throw error
      return { error: null }
    } catch (error) {
      setAuthError(messageFromError(error))
      return { error }
    }
  }

  const value = useMemo(() => ({
    user,
    session,
    loading,
    authError,
    clearAuthError: () => setAuthError(''),
    profile: profile?.id === user?.id ? profile : null,
    profileError,
    signUp,
    signIn,
    signOut,
    isSupabaseConfigured
  }), [session, loading, authError, profile, profileError, user])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F2EBDD] text-[#6E675D]" role="status">
        <span className="font-mono text-xs uppercase tracking-wider">Restoring your session…</span>
      </div>
    )
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
