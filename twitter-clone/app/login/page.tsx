"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { LockIcon, UserIcon } from "@/app/ui/icons";

export default function LoginPage() {
  const { login, register } = useAuth();
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{
    username?: string;
    password?: string;
  }>({});

  // action is either login or register from the context
  async function submit(
    action: (username: string, password: string) => Promise<void>,
    isRegister = false,
  ) {
    setError("");
    const errors: typeof fieldErrors = {};
    if (!username.trim()) {
      errors.username = "Enter your username.";
    }
    if (!password) {
      errors.password = "Enter your password.";
    } else if (isRegister && password.length < 8) {
      errors.password = "Password must be at least 8 characters.";
    }
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    try {
      await action(username, password);
      router.push("/profile");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <main className="mx-auto mt-10 flex max-w-md flex-col gap-4 rounded border border-gray-300 bg-white p-6 text-gray-900 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white">
      <h1 className="text-xl font-bold text-center">Sign in</h1>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          submit(login);
        }}
        className="flex flex-col gap-2"
      >
        <label className="block">
          <span className="sr-only">Username</span>
          <span className="relative block">
            <UserIcon
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              autoComplete="username"
              placeholder="Username"
              value={username}
              onChange={(event) => {
                setUsername(event.target.value);
                setFieldErrors((current) => ({
                  ...current,
                  username: undefined,
                }));
                setError("");
              }}
              aria-invalid={Boolean(fieldErrors.username)}
              aria-describedby={
                fieldErrors.username ? "username-error" : undefined
              }
              className="w-full cursor-text rounded border border-gray-300 bg-white py-2 pl-10 pr-3 text-gray-900 placeholder:text-gray-500 dark:border-neutral-600 dark:bg-neutral-800 dark:text-white dark:placeholder:text-gray-400"
            />
          </span>
          {fieldErrors.username && (
            <span
              id="username-error"
              className="mx-1 mt-1 block text-[0.7rem] text-red-500"
            >
              {fieldErrors.username}
            </span>
          )}
        </label>
        <label className="block">
          <span className="sr-only">Password</span>
          <span className="relative block">
            <LockIcon
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              autoComplete="current-password"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setFieldErrors((current) => ({
                  ...current,
                  password: undefined,
                }));
                setError("");
              }}
              aria-invalid={Boolean(fieldErrors.password)}
              aria-describedby={
                fieldErrors.password ? "password-error" : undefined
              }
              className="w-full cursor-text rounded border border-gray-300 bg-white py-2 pl-10 pr-3 text-gray-900 placeholder:text-gray-500 dark:border-neutral-600 dark:bg-neutral-800 dark:text-white dark:placeholder:text-gray-400"
            />
          </span>
          {fieldErrors.password && (
            <span
              id="password-error"
              className="mx-1 mt-1 block text-[0.7rem] text-red-500"
            >
              {fieldErrors.password}
            </span>
          )}
        </label>
        {error && (
          <p
            role="alert"
            className="rounded border border-red-900 bg-red-950 px-3 py-2 text-sm text-red-200"
          >
            {error}
          </p>
        )}
        <div className="flex gap-2 mt-2">
          <button
            type="submit"
            className="w-1/2 px-4 py-2 rounded-full font-medium cursor-pointer bg-[#ededed] text-black hover:bg-white transition"
          >
            Log in
          </button>
          <button
            type="button"
            onClick={() => submit(register, true)}
            className="w-1/2 px-4 py-2 rounded-full cursor-pointer bg-[#1f1f1f] text-white border border-[#ededed] hover:bg-[#2e2e2e] transition"
          >
            Register
          </button>
        </div>
      </form>
    </main>
  );
}
