import { createClient } from '@supabase/supabase-js'
import type { Database } from '@/types/supabase'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
  },
  realtime: {
    params: {
      eventsPerSecond: 10,
    },
  },
})

// Helper functions for common operations
export const supabaseHelpers = {
  // Get current user profile
  async getCurrentProfile() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return null

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()

    if (error) throw error
    return data
  },

  // Create or update profile
  async upsertProfile(profile: Partial<Database['public']['Tables']['profiles']['Insert']>) {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('No authenticated user')

    const { data, error } = await supabase
      .from('profiles')
      .upsert({ id: user.id, ...profile })
      .select()
      .single()

    if (error) throw error
    return data
  },

  // Get user notes with optional filters
  async getNotes(filters?: {
    status?: Database['public']['Enums']['note_status']
    isPinned?: boolean
    tags?: string[]
    search?: string
    limit?: number
    offset?: number
  }) {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('No authenticated user')

    let query = supabase
      .from('notes')
      .select('*')
      .eq('user_id', user.id)

    if (filters?.status) {
      query = query.eq('status', filters.status)
    }

    if (filters?.isPinned !== undefined) {
      query = query.eq('is_pinned', filters.isPinned)
    }

    if (filters?.tags && filters.tags.length > 0) {
      query = query.overlaps('tags', filters.tags)
    }

    if (filters?.search) {
      query = query.or(`title.ilike.%${filters.search}%,content.ilike.%${filters.search}%`)
    }

    query = query.order('updated_at', { ascending: false })

    if (filters?.limit) {
      query = query.limit(filters.limit)
    }

    if (filters?.offset) {
      query = query.range(filters.offset, filters.offset + (filters.limit || 10) - 1)
    }

    const { data, error } = await query

    if (error) throw error
    return data
  },

  // Create a new note
  async createNote(note: Omit<Database['public']['Tables']['notes']['Insert'], 'user_id'>) {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('No authenticated user')

    const { data, error } = await supabase
      .from('notes')
      .insert({ ...note, user_id: user.id })
      .select()
      .single()

    if (error) throw error
    return data
  },

  // Update a note
  async updateNote(id: string, updates: Partial<Database['public']['Tables']['notes']['Update']>) {
    const { data, error } = await supabase
      .from('notes')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data
  },

  // Delete a note
  async deleteNote(id: string) {
    const { error } = await supabase
      .from('notes')
      .delete()
      .eq('id', id)

    if (error) throw error
  },

  // Get user tags
  async getTags() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('No authenticated user')

    const { data, error } = await supabase
      .from('tags')
      .select('*')
      .eq('user_id', user.id)
      .order('name')

    if (error) throw error
    return data
  },

  // Create a tag
  async createTag(tag: Omit<Database['public']['Tables']['tags']['Insert'], 'user_id'>) {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('No authenticated user')

    const { data, error } = await supabase
      .from('tags')
      .insert({ ...tag, user_id: user.id })
      .select()
      .single()

    if (error) throw error
    return data
  },

  // Log AI operation
  async logAIOperation(operation: Omit<Database['public']['Tables']['ai_operations']['Insert'], 'user_id'>) {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('No authenticated user')

    const { data, error } = await supabase
      .from('ai_operations')
      .insert({ ...operation, user_id: user.id })
      .select()
      .single()

    if (error) throw error
    return data
  },

  // Get user statistics
  async getUserStats() {
    const { data, error } = await supabase.rpc('get_user_stats')

    if (error) throw error
    return data
  },

  // Search notes using full-text search
  async searchNotes(searchTerm: string) {
    const { data, error } = await supabase.rpc('search_notes', {
      search_term: searchTerm
    })

    if (error) throw error
    return data
  },
}