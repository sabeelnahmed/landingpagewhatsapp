import { createClient } from '@supabase/supabase-js';
import type { Lead } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function submitLead(lead: Omit<Lead, 'id' | 'created_at'>): Promise<{ success: boolean; error?: string }> {
  if (!supabaseUrl || !supabaseAnonKey) {
    console.warn('Supabase not configured, storing lead locally');
    const leads = JSON.parse(localStorage.getItem('leads') || '[]');
    leads.push({ ...lead, id: crypto.randomUUID(), created_at: new Date().toISOString() });
    localStorage.setItem('leads', JSON.stringify(leads));
    return { success: true };
  }

  const { error } = await supabase.from('leads').insert([lead]);

  if (error) {
    console.error('Error submitting lead:', error);
    return { success: false, error: error.message };
  }

  return { success: true };
}

export async function getLeads(): Promise<Lead[]> {
  if (!supabaseUrl || !supabaseAnonKey) {
    return JSON.parse(localStorage.getItem('leads') || '[]');
  }

  const { data, error } = await supabase
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching leads:', error);
    return [];
  }

  return data || [];
}
