"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function ProfilePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Wait until loading is over, otherwise logged-in users get bounced too
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  if (loading || !user) return <p className="text-gray-700 dark:text-gray-300">Loading…</p>;

  return (
    <main className="mx-auto mt-10 flex max-w-md flex-col gap-4 rounded border border-gray-300 bg-white p-6 text-gray-900 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white">
      <h1 className="text-xl font-bold">@{user.username}</h1>
      <p className="text-gray-600 dark:text-gray-400">
        Only logged-in users get to see this page.
      </p>
    </main>
  );
}
