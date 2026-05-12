import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { createClient } from "@/lib/supabase/client";

export const authOptions: NextAuthOptions = {
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID || "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
        }),
        CredentialsProvider({
            name: "credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    throw new Error("Please enter your email and password");
                }

                const supabase = createClient();

                const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
                    email: credentials.email,
                    password: credentials.password,
                });

                if (authError || !authData.user) {
                    throw new Error(authError?.message || "Invalid credentials");
                }

                // Get user profile
                const { data: profile } = await supabase
                    .from("profiles")
                    .select("*")
                    .eq("id", authData.user.id)
                    .single();

                return {
                    id: authData.user.id,
                    email: authData.user.email,
                    name: profile?.full_name || authData.user.user_metadata?.full_name,
                    role: profile?.role || "customer",
                };
            },
        }),
    ],
    callbacks: {
        async jwt({ token, user, account }) {
            if (user) {
                token.id = user.id;
                token.role = (user as any).role || "customer";
            }

            // Handle Google sign-in
            if (account?.provider === "google" && user?.email) {
                const supabase = createClient();

                // Check if user exists in Supabase
                const { data: existingUser } = await supabase
                    .from("profiles")
                    .select("*")
                    .eq("email", user.email)
                    .single();

                if (!existingUser) {
                    // Create new user in Supabase
                    const { data: newUser, error: createError } = await supabase
                        .from("profiles")
                        .insert({
                            email: user.email,
                            full_name: user.name,
                            role: "customer",
                            is_active: true,
                        })
                        .select()
                        .single();

                    if (!createError && newUser) {
                        token.id = newUser.id;
                        token.role = newUser.role;
                    }
                } else {
                    token.id = existingUser.id;
                    token.role = existingUser.role;
                }
            }

            return token;
        },
        async session({ session, token }) {
            if (session.user) {
                session.user.id = token.id as string;
                session.user.role = token.role as string;
            }
            return session;
        },
    },
    pages: {
        signIn: "/login",
        signUp: "/register",
        error: "/login",
    },
    session: {
        strategy: "jwt",
        maxAge: 30 * 24 * 60 * 60, // 30 days
    },
    secret: process.env.NEXTAUTH_SECRET,
    debug: process.env.NODE_ENV === "development",
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };