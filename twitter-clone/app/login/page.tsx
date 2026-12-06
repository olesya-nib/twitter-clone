"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const { login, register } = useAuth();
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // action is either login or register from the context
  async function submit(
    action: (username: string, password: string) => Promise<void>,
  ) {
    setError("");
    try {
      await action(username, password);
      router.push("/profile");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <main className="max-w-md mx-auto mt-10 flex flex-col gap-4 rounded border border-neutral-600 bg-neutral-900 p-6 text-white">
      <h1 className="text-xl font-bold">Log in or register</h1>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          submit(login);
        }}
        className="flex flex-col gap-2"
      >
        <input
          placeholder="Username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="password"
          placeholder="Password (min. 8 characters)"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="border p-2 rounded"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Log in
        </button>
        <button
          type="button"
          onClick={() => submit(register)}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Register
        </button>
      </form>
      {error && (
        <p role="alert" className="text-red-500">
          {error}
        </p>
      )}
    </main>
  );
}
