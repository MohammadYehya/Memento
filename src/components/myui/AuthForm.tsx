"use client";

import { supabase } from "@/lib/myutils";
import { FormEvent, useState } from "react";

export default function AuthForm() {
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  async function handleSignUp(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const {data, error} = await supabase.auth.signUp({
        email, password
    })
    if (!error){
        setSubmitted(true)
    }
    else console.log(error)
  }

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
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
            Don't have an account?{" "}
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
      {!isSigningIn && submitted && "Email sent! Check your email to confirm signup!"}
    </form>
  );
}
