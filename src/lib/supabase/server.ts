import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { Database } from "@/types/supabase";

// Supabase client for server components and server actions
export const createServerSupabaseClient = async () => {
    const cookieStore = await cookies();

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
        throw new Error(
            "Missing Supabase environment variables. Please check your .env.local file."
        );
    }

    return createServerClient<Database>(supabaseUrl, supabaseAnonKey, {
        cookies: {
            get(name: string) {
                return cookieStore.get(name)?.value;
            },
            set(name: string, value: string, options: any) {
                try {
                    cookieStore.set({ name, value, ...options });
                } catch (error) {
                    // Handle cookie setting in edge runtime
                    console.error("Error setting cookie:", error);
                }
            },
            remove(name: string, options: any) {
                try {
                    cookieStore.set({ name, value: "", ...options });
                } catch (error) {
                    // Handle cookie removal in edge runtime
                    console.error("Error removing cookie:", error);
                }
            },
        },
    });
};

// Supabase admin client with service role (for privileged operations)
export const createAdminSupabaseClient = async () => {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseServiceKey) {
        throw new Error(
            "Missing Supabase service role credentials. Please check your .env.local file."
        );
    }

    const { createClient } = await import("@supabase/supabase-js");
    return createClient<Database>(supabaseUrl, supabaseServiceKey, {
        auth: {
            autoRefreshToken: false,
            persistSession: false,
        },
    });
};

// Server-side helper to get current user session
export const getServerSession = async () => {
    const supabase = await createServerSupabaseClient();
    const {
        data: { session },
    } = await supabase.auth.getSession();
    return session;
};

// Server-side helper to get current user
export const getServerUser = async () => {
    const supabase = await createServerSupabaseClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();
    return user;
};

// Server-side helper to check if user is authenticated
export const isServerAuthenticated = async () => {
    const session = await getServerSession();
    return !!session;
};

// Server-side helper to require authentication (throws if not authenticated)
export const requireServerAuth = async () => {
    const session = await getServerSession();
    if (!session) {
        throw new Error("Unauthorized: Please log in to access this resource");
    }
    return session;
};

// Server-side helper to require admin role (throws if not admin)
export const requireServerAdmin = async () => {
    const session = await requireServerAuth();
    const user = session.user;

    // Get user role from database
    const supabase = await createServerSupabaseClient();
    const { data: profile, error } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

    if (error || !profile || profile.role !== "admin") {
        throw new Error("Forbidden: Admin access required");
    }

    return { session, profile };
};