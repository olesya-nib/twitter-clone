"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { SendIcon } from "@/app/ui/icons";

export default function NewTweetForm() {
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleContentChange = (value: string) => {
    setContent(value);
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!content.trim() || loading) return;

    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/tweets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: content.trim(),
          author: author.trim(),
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to post tweet");
      }
      setContent("");
      setAuthor("");
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
      router.refresh();
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 mb-4">
      <div className="relative rounded-lg border border-neutral-300 bg-white">
        <textarea
          ref={textareaRef}
          value={content}
          onChange={(e) => handleContentChange(e.target.value)}
          placeholder="What's happening?"
          disabled={loading}
          maxLength={280}
          className="block min-h-20 max-h-60 w-full resize-none overflow-y-auto rounded-lg bg-transparent p-3 pb-14 text-gray-900 outline-none placeholder:text-gray-500 disabled:opacity-50"
          rows={1}
        />
        <button
          type="submit"
          aria-label={loading ? "Posting tweet" : "Post tweet"}
          title={loading ? "Posting..." : "Post tweet"}
          disabled={loading || !content.trim()}
          className="absolute bottom-2 right-2 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <SendIcon />
        </button>
      </div>
      {error && <p className="text-red-500 text-sm">{error}</p>}
    </form>
  );
}
