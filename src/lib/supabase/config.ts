/**
 * Supabase environment configuration placeholder.
 * Authentication, enrollments, and progress tracking are NOT active in this release.
 * Add @supabase/supabase-js and @supabase/ssr when connecting a live project.
 */
export const supabaseConfig = {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL ?? '',
  anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '',
  isConfigured: Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  ),
} as const;
