import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export function getSupabaseAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceRole) {
    throw new Error("Missing Supabase admin environment variables.");
  }
  return createClient<any>(url, serviceRole, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
