import { createClient } from '@supabase/supabase-js';

function cleanUrl(raw?: string): string {
  const fallback = 'https://zxlikekhsqwercfbmxrz.supabase.co';
  if (!raw) return fallback;
  const cleaned = raw
    .trim()
    .replace(/^=+/, '')
    .trim()
    .replace(/\/rest\/v1\/?$/i, '')
    .replace(/\/+$/, '');
  return /^https?:\/\//i.test(cleaned) ? cleaned : fallback;
}

function cleanKey(raw?: string): string {
  if (!raw) return '';
  return raw.trim().replace(/^=+/, '').trim();
}

const supabaseUrl = cleanUrl(import.meta.env.VITE_SUPABASE_URL);
const supabaseAnonKey =
  cleanKey(import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY) ||
  cleanKey(import.meta.env.VITE_SUPABASE_ANON_KEY) ||
  'sb_publishable_FP0OxchsTQrK_u3mr1_oNw_4I1mPFKj';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
    detectSessionInUrl: false,
  },
});

// Limpa resíduos de sessão corrompida do localStorage se existirem
try {
  if (typeof window !== 'undefined') {
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const key = localStorage.key(i);
      if (key && key.includes('supabase.auth.token')) {
        localStorage.removeItem(key);
      }
    }
  }
} catch (e) {}