"use client";

import { useActionState } from "react";
import { login } from "../actions";

export function LoginForm() {
  const [state, action, pending] = useActionState<{ error?: string }, FormData>(login, {});
  return (
    <form action={action} className="mt-6 space-y-4">
      <label className="block">
        <span className="mb-1.5 block font-semibold">Password</span>
        <input type="password" name="password" autoComplete="current-password" required className="min-h-12 w-full rounded-xl border border-charcoal/15 px-4" />
      </label>
      {state.error && <p role="alert" className="text-sm font-semibold text-red-700">{state.error}</p>}
      <button disabled={pending} className="btn-primary min-h-12 w-full">Sign in</button>
    </form>
  );
}
