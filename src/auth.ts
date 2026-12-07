import NextAuth, { CredentialsSignin } from "next-auth";
import Google from "next-auth/providers/google";
import Facebook from "next-auth/providers/facebook";
import GitHub from "next-auth/providers/github";
import Credentials from "next-auth/providers/credentials";
import { envConfig } from "@/lib/config/env";
import { connectToDatabase } from "@/lib/db/mongodb";
import { UserModel } from "@/lib/db/models/user.model";
import { authenticateWithCredentials } from "@/lib/services/auth.service";

class UnverifiedAccountError extends CredentialsSignin {
  code = "UNVERIFIED_ACCOUNT";
}

class InvalidCredentialsError extends CredentialsSignin {
  code = "INVALID_CREDENTIALS";
}

const googleConfigured = Boolean(
  process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET
);
const facebookConfigured = Boolean(
  process.env.AUTH_FACEBOOK_ID && process.env.AUTH_FACEBOOK_SECRET
);
const githubConfigured = Boolean(
  process.env.AUTH_GITHUB_ID && process.env.AUTH_GITHUB_SECRET
);

export const configuredProviders = {
  google: googleConfigured,
  facebook: facebookConfigured,
  github: githubConfigured,
};

export const { handlers, signIn, signOut, auth } = NextAuth({
  secret: envConfig.authSecret,
  trustHost: true,
  pages: {
    signIn: "/",
  },
  providers: [
    ...(googleConfigured
      ? [
          Google({
            clientId: process.env.AUTH_GOOGLE_ID!,
            clientSecret: process.env.AUTH_GOOGLE_SECRET!,
          }),
        ]
      : []),
    ...(facebookConfigured
      ? [
          Facebook({
            clientId: process.env.AUTH_FACEBOOK_ID!,
            clientSecret: process.env.AUTH_FACEBOOK_SECRET!,
          }),
        ]
      : []),
    ...(githubConfigured
      ? [
          GitHub({
            clientId: process.env.AUTH_GITHUB_ID!,
            clientSecret: process.env.AUTH_GITHUB_SECRET!,
          }),
        ]
      : []),
    Credentials({
      id: "credentials",
      name: "Email & Mật khẩu",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Mật khẩu", type: "password" },
      },
      async authorize(credentials) {
        const email =
          typeof credentials?.email === "string" ? credentials.email.trim() : "";
        const password =
          typeof credentials?.password === "string" ? credentials.password : "";

        if (!email || !password) {
          throw new InvalidCredentialsError();
        }

        const result = await authenticateWithCredentials({ email, password });
        if (!result.ok) {
          if (result.code === "UNVERIFIED_ACCOUNT") {
            throw new UnverifiedAccountError();
          }
          throw new InvalidCredentialsError();
        }

        return result.user;
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (account && account.provider !== "credentials" && user.email) {
        await connectToDatabase();
        const normalizedEmail = user.email.toLowerCase().trim();
        await UserModel.findOneAndUpdate(
          { email: normalizedEmail },
          {
            $setOnInsert: {
              name: user.name || normalizedEmail.split("@")[0],
              email: normalizedEmail,
              isVerified: true,
              verifiedAt: new Date(),
              acceptedPolicyAt: new Date(),
            },
            $addToSet: {
              providers: account.provider,
            },
          },
          { upsert: true, new: true }
        );
      }
      return true;
    },
    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub;
      }
      return session;
    },
  },
});
