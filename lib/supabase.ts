import { Database } from "@/types/database.types";
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

// This is now a standard function, not a React Hook!
export const createClerkSupabaseClient = (clerkToken: string | null) => {
    return createClient<Database>(supabaseUrl, supabaseAnonKey, {
        global: {
            // Inject the token directly into the headers upfront
            headers: {
                Authorization: clerkToken ? `Bearer ${clerkToken}` : '',
            },
        },
        auth: {
            persistSession: false,
            autoRefreshToken: false,
            detectSessionInUrl: false,
        }
    });
}