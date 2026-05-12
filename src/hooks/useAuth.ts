"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { showSuccessToast, showErrorToast } from "@/stores/uiStore";

interface UseAuthReturn {
    user: any;
    isLoading: boolean;
    isAuthenticated: boolean;
    role: string | null;
    login: (email: string, password: string) => Promise<void>;
    loginWithGoogle: () => Promise<void>;
    register: (email: string, password: string, name: string) => Promise<void>;
    logout: () => Promise<void>;
    updateProfile: (data: { full_name?: string; phone?: string }) => Promise<void>;
}

export function useAuth(): UseAuthReturn {
    const { data: session, status } = useSession();
    const router = useRouter();
    const supabase = createClient();
    const [isLoading, setIsLoading] = useState(false);

    const user = session?.user || null;
    const isAuthenticated = !!session;
    const role = (session?.user as any)?.role || null;

    const login = useCallback(
        async (email: string, password: string) => {
            setIsLoading(true);
            try {
                const result = await signIn("credentials", {
                    email,
                    password,
                    redirect: false,
                });

                if (result?.error) {
                    throw new Error(result.error);
                }

                showSuccessToast("Welcome back!");
                router.push("/");
                router.refresh();
            } catch (error) {
                showErrorToast(error instanceof Error ? error.message : "Login failed");
                throw error;
            } finally {
                setIsLoading(false);
            }
        },
        [router]
    );

    const loginWithGoogle = useCallback(async () => {
        setIsLoading(true);
        try {
            await signIn("google", { callbackUrl: "/" });
        } catch (error) {
            showErrorToast("Google login failed");
            throw error;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const register = useCallback(
        async (email: string, password: string, name: string) => {
            setIsLoading(true);
            try {
                // Sign up with Supabase
                const { data: authData, error: signUpError } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        data: {
                            full_name: name,
                        },
                    },
                });

                if (signUpError) {
                    throw new Error(signUpError.message);
                }

                if (authData.user) {
                    // Create profile
                    const { error: profileError } = await supabase.from("profiles").insert({
                        id: authData.user.id,
                        email: email,
                        full_name: name,
                        role: "customer",
                        is_active: true,
                    });

                    if (profileError) {
                        console.error("Profile creation error:", profileError);
                    }

                    // Auto-login after registration
                    await signIn("credentials", {
                        email,
                        password,
                        redirect: false,
                    });

                    showSuccessToast("Account created successfully!");
                    router.push("/");
                    router.refresh();
                }
            } catch (error) {
                showErrorToast(error instanceof Error ? error.message : "Registration failed");
                throw error;
            } finally {
                setIsLoading(false);
            }
        },
        [supabase, router]
    );

    const logout = useCallback(async () => {
        setIsLoading(true);
        try {
            await signOut({ redirect: false });
            await supabase.auth.signOut();
            showSuccessToast("Logged out successfully");
            router.push("/");
            router.refresh();
        } catch (error) {
            showErrorToast("Logout failed");
        } finally {
            setIsLoading(false);
        }
    }, [supabase, router]);

    const updateProfile = useCallback(
        async (data: { full_name?: string; phone?: string }) => {
            if (!user?.id) {
                showErrorToast("You must be logged in to update your profile");
                return;
            }

            setIsLoading(true);
            try {
                const { error } = await supabase
                    .from("profiles")
                    .update({
                        full_name: data.full_name,
                        phone: data.phone,
                        updated_at: new Date().toISOString(),
                    })
                    .eq("id", user.id);

                if (error) throw error;

                showSuccessToast("Profile updated successfully");
                router.refresh();
            } catch (error) {
                showErrorToast("Failed to update profile");
            } finally {
                setIsLoading(false);
            }
        },
        [user, supabase, router]
    );

    return {
        user,
        isLoading: isLoading || status === "loading",
        isAuthenticated,
        role,
        login,
        loginWithGoogle,
        register,
        logout,
        updateProfile,
    };
}