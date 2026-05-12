import { createBrowserClient } from "@supabase/ssr";
import { Database } from "@/types/supabase";

// Supabase client for browser usage (client components)
export const createClient = () => {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
        throw new Error(
            "Missing Supabase environment variables. Please check your .env.local file."
        );
    }

    return createBrowserClient<Database>(supabaseUrl, supabaseAnonKey);
};

// Singleton instance for client-side usage
let clientInstance: ReturnType<typeof createBrowserClient<Database>> | null = null;

export const getSupabaseClient = () => {
    if (typeof window === "undefined") {
        throw new Error("getSupabaseClient should only be called on the client side");
    }

    if (!clientInstance) {
        clientInstance = createClient();
    }

    return clientInstance;
};

// Helper function to check if user is authenticated
export const isAuthenticated = async () => {
    const supabase = getSupabaseClient();
    const {
        data: { session },
    } = await supabase.auth.getSession();
    return !!session;
};

// Helper function to get current user
export const getCurrentUser = async () => {
    const supabase = getSupabaseClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();
    return user;
};

// Helper function to get current session
export const getCurrentSession = async () => {
    const supabase = getSupabaseClient();
    const {
        data: { session },
    } = await supabase.auth.getSession();
    return session;
};