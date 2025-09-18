import NextAuth from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import CredentialsProvider from "next-auth/providers/credentials"
import { compare } from "bcryptjs"
import { prisma } from "@/lib/db"
import { env } from "@/lib/env"

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  pages: {
    signIn: "/auth/signin",
    signUp: "/auth/signup",
    error: "/auth/error",
  },
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "email@example.com",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        const user = await prisma.user.findUnique({
          where: {
            email: credentials.email as string,
          },
        })

        if (!user) {
          return null
        }

        const isPasswordValid = await compare(
          credentials.password as string,
          user.password
        )

        if (!isPasswordValid) {
          return null
        }

        // Log successful login
        await prisma.auditLog.create({
          data: {
            userId: user.id,
            action: "LOGIN",
            resource: "auth",
            metadata: {
              method: "credentials",
              timestamp: new Date().toISOString(),
            },
          },
        })

        return {
          id: user.id,
          email: user.email,
          name: user.name,
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
      }
      return token
    },
    async session({ session, token }) {
      if (token.id) {
        session.user.id = token.id as string
      }
      return session
    },
    async signIn({ user, account, profile }) {
      // Allow all sign-ins for credentials provider
      if (account?.provider === "credentials") {
        return true
      }

      // For OAuth providers, create audit log
      if (user?.id) {
        await prisma.auditLog.create({
          data: {
            userId: user.id,
            action: "LOGIN",
            resource: "auth",
            metadata: {
              provider: account?.provider,
              method: "oauth",
              timestamp: new Date().toISOString(),
            },
          },
        })
      }

      return true
    },
    async signOut({ token }) {
      // Log sign out
      if (token?.id) {
        await prisma.auditLog.create({
          data: {
            userId: token.id as string,
            action: "LOGOUT",
            resource: "auth",
            metadata: {
              timestamp: new Date().toISOString(),
            },
          },
        })
      }
      return true
    },
  },
  events: {
    async signIn({ user, account, profile, isNewUser }) {
      if (isNewUser && user?.id) {
        // Create welcome health memory for new users
        await prisma.healthMemory.create({
          data: {
            userId: user.id,
            type: "OTHER",
            title: "Welcome to Health AI",
            content: "Welcome to your personal health tracking journey! This AI-powered platform will help you manage your health data, track symptoms, and get personalized health insights.",
            relevantDates: [new Date()],
            tags: ["welcome", "getting-started"],
            confidence: 1.0,
            source: "system",
          },
        })
      }
    },
  },
  secret: env.NEXTAUTH_SECRET,
  debug: env.NODE_ENV === "development",
})

// Types augmentation for NextAuth
declare module "next-auth" {
  interface Session {
    user: {
      id: string
      email: string
      name?: string
    }
  }

  interface User {
    id: string
    email: string
    name?: string
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string
  }
}