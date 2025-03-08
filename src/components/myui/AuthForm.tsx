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
    <form onSubmit={isSigningIn ? handleLogin : handleSignUp}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
      />
      <button type="submit">{isSigningIn ? "Sign In" : "Sign Up"}</button>
      <p>
        {isSigningIn ? (
          <>
            Dont have an account?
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
