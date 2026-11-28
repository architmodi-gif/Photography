import { createClient } from '@supabase/supabase-js'

/**
 * Supabase Client Initialization
 * 
 * In accordance with the V2.4 Architecture & Security plan:
 * - Only the public Anon key and project URL are exposed on the frontend.
 * - Service-role keys and AI secrets are NEVER included in client code.
 * - Row Level Security (RLS) protects all database tables and storage buckets.
 */

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder-project.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-anon-key'

export const isSupabaseConfigured = Boolean(
  import.meta.env.VITE_SUPABASE_URL && 
  import.meta.env.VITE_SUPABASE_ANON_KEY &&
  !import.meta.env.VITE_SUPABASE_URL.includes('placeholder')
)

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
