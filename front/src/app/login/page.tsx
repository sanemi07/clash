import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-fuchsia-50 to-white">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-10 flex flex-col items-center border border-gray-100">
        <h1 className="text-5xl font-extrabold mb-1 text-center bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent drop-shadow-sm tracking-tight">
          Clash
        </h1>
        <p className="text-lg font-medium text-gray-500 mb-8 text-center tracking-wide">
          Sign in to your account
        </p>
        <form className="w-full flex flex-col gap-5">
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
              Email address
            </label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@email.com"
              required
              className="w-full rounded-lg border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              required
              className="w-full rounded-lg border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition"
            />
          </div>
          <div className="flex justify-between items-center mt-1">
            <div className="flex items-center">
              <input
                id="remember"
                type="checkbox"
                className="h-4 w-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
              <label htmlFor="remember" className="ml-2 block text-sm text-gray-600">
                Remember me
              </label>
            </div>
            <Link href="/forgot-password" className="text-sm text-purple-600 hover:underline font-medium">
              Forgot password?
            </Link>
          </div>
          <Button
            type="submit"
            className="w-full text-lg mt-2 bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500 text-white font-bold shadow-md hover:scale-[1.02] transition-transform"
          >
            Login
          </Button>
        </form>
        <div className="mt-8 text-sm text-gray-600 text-center">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="text-purple-600 hover:underline font-semibold">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}