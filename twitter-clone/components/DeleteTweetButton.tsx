"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { TrashIcon } from "@/app/ui/icons";

export default function DeleteTweetButton({ id }: { id: string }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleDelete() {
    if (!confirm("Delete this tweet?")) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/tweets/${id}`, { method: "DELETE" });
      if (res.ok) {
        router.refresh();
      } else {
        const data = await res.json().catch(() => ({}));
        alert(data.error || "Could not delete tweet");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      aria-label="Delete tweet"
      title="Delete tweet"
      className="text-gray-400 hover:text-red-500 transition-colors disabled:opacity-50 text-lg leading-none"
    >
      <TrashIcon />
    </button>
  );
}
