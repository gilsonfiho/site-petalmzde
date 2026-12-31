import { PostgrestClient } from '@supabase/postgrest-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!url || !anonKey) {
  // Ajuda a diagnosticar deploy sem variáveis de ambiente configuradas
  console.error('Supabase: VITE_SUPABASE_URL ou VITE_SUPABASE_ANON_KEY não definidos.');
}

/* Cliente só de leitura das páginas públicas. O cliente completo do Supabase
   (login e upload) fica em supabase.js e é baixado apenas em /admin. */
export const leitura = new PostgrestClient(`${url}/rest/v1`, {
  headers: { apikey: anonKey, Authorization: `Bearer ${anonKey}` },
});
