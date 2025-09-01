import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

// Dummy users for development (replace with database in production)
const DUMMY_USERS = [
  {
    id: "1",
    email: "parent@example.com",
    password: "password123",
    name: "Jean Dupont",
    role: "parent",
  },
  {
    id: "2",
    email: "test@test.com",
    password: "test123",
    name: "Test User",
    role: "parent",
  },
];

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        // Find user in dummy users
        const user = DUMMY_USERS.find(
          (u) =>
            u.email === credentials.email && u.password === credentials.password
        );

        if (user) {
          // Return user object (without password)
          return {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
          };
        }

        // For development: Accept any email/password and create a dummy user
        // Remove this in production!
        if (credentials.email && credentials.password.length >= 6) {
          return {
            id: Math.random().toString(36).substr(2, 9),
            email: credentials.email,
            name: credentials.email.split("@")[0],
            role: "parent",
          };
        }

        return null;
      },
    }),
  ],
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  pages: {
    signIn: "/signin",
    error: "/signin",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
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
  secret: process.env.NEXTAUTH_SECRET,
};