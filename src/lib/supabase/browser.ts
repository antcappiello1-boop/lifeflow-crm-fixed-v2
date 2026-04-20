import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { env, hasSupabaseEnv } from "@/lib/env";

let client: SupabaseClient<any> | null = null;

export function getSupabaseBrowserClient() {
  if (!hasSupabaseEnv) return null;
  if (!client) {
    client = createClient<any>(env.supabaseUrl, env.supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
  }
  return client;
}
