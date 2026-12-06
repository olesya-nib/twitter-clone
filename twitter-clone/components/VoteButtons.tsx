"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { ThumbUpIcon, ThumbDownIcon } from "@/app/ui/icons";

interface VoteButtonsProps {
  id: string;
  upvotes: number;
  downvotes: number;
}

export default function VoteButtons({
  id,
  upvotes,
  downvotes,
}: VoteButtonsProps) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { user } = useAuth();

  async function handleVote(type: "up" | "down") {
    if (!user) {
      router.push("/login");
      return;
    }
    if (loading) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/tweets/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type }),
      });
      if (res.ok) router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex gap-2">
      <button
        onClick={() => handleVote("up")}
        disabled={loading}
        className="w-15 px-3 py-1 border rounded hover:bg-gray-100 disabled:opacity-50 cursor-pointer"
      >
        <ThumbUpIcon className="inline-block mr-1" />
        {upvotes}
      </button>
      <button
        onClick={() => handleVote("down")}
        disabled={loading}
        className="w-15 px-3 py-1 border rounded hover:bg-gray-100 disabled:opacity-50 cursor-pointer"
      >
        <ThumbDownIcon className="inline-block mr-1" />
        {downvotes}
      </button>
    </div>
  );
}
