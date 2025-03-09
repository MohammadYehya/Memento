"use client";

import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function AuthForm() {
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const router = useRouter();

  async function handleSignUp(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });
    // Sends a confirmation email to the email provided
    // To configure redirecting to the proper page, we have to change the email template on Supabase
    // {{ .SiteURL }}/api/auth/confirm?token_hash={{ .TokenHash }}&type=email&next={{ .SiteURL }}
    console.log({ error, data });
    if (!error) {
      setSubmitted(true);
    } else console.log(error);
  }

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    console.log({ error, data });
    if (!error) {
      router.push("/Photos");
    } else {
      setIsSigningIn(false);
    }
  }

  return (
    <form onSubmit={isSigningIn ? handleLogin : handleSignUp} className="space-y-8">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="appearance-none rounded relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
        placeholder="Email"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="appearance-none rounded relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
        placeholder="Password"
      />
      <button
        type="submit"
        className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
      >
        {isSigningIn ? 'Sign In' : 'Sign Up'}
      </button>
      <p>
        {isSigningIn ? (
          <>
            Dont have an account?{" "}
            <button type="button" onClick={() => setIsSigningIn(false)}>
              Sign Up
            </button>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <button type="button" onClick={() => setIsSigningIn(true)}>
              Sign In
            </button>
          </>
        )}
      </p>
      {!isSigningIn &&
        submitted &&
        "Email sent! Check your email to confirm signup!"}
    </form>
  );
}
