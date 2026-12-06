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

  if (loading || !user) return <p>Loading…</p>;

  return (
    <main className="max-w-md mx-auto mt-10 flex flex-col gap-4 rounded border border-neutral-600 bg-neutral-900 p-6 text-white">
      <h1 className="text-xl font-bold">@{user.username}</h1>
      <p className="text-gray-400">
        Only logged-in users get to see this page.
      </p>
    </main>
  );
}
