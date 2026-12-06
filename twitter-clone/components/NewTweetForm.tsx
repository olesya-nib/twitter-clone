"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { CloseIcon, PlusIcon, SendIcon } from "@/app/ui/icons";
import { findHashtags } from "@/lib/hashtags";
import UserAvatar from "./UserAvatar";

const COLLAPSE_SCROLL_Y = 180;
const MAX_TWEET_LENGTH = 280;

function renderHighlightedContent(content: string): React.ReactNode[] {
  const matches = findHashtags(content);
  const parts: React.ReactNode[] = [];
  let cursor = 0;

  for (const match of matches) {
    parts.push(content.slice(cursor, match.start));
    parts.push(
      <span
        key={match.start}
        className="font-medium text-blue-600 dark:text-blue-400"
      >
        {match.text}
      </span>,
    );
    cursor = match.end;
  }

  parts.push(content.slice(cursor));
  return parts;
}

export default function NewTweetForm() {
  const { user } = useAuth();
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isCollapsedRef = useRef(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [reservedHeight, setReservedHeight] = useState(0);

  useEffect(() => {
    const updateCollapsedState = () => {
      const shouldCollapse = window.scrollY > COLLAPSE_SCROLL_Y;
      if (shouldCollapse === isCollapsedRef.current) return;

      isCollapsedRef.current = shouldCollapse;
      if (shouldCollapse) {
        setReservedHeight(containerRef.current?.offsetHeight ?? 0);
      } else {
        setIsExpanded(false);
      }
      setIsCollapsed(shouldCollapse);
    };

    updateCollapsedState();
    window.addEventListener("scroll", updateCollapsedState, { passive: true });
    return () => window.removeEventListener("scroll", updateCollapsedState);
  }, []);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.style.height = "auto";
    textarea.style.height = `${textarea.scrollHeight}px`;
  }, [content, isCollapsed, isExpanded]);

  const handleContentChange = (value: string) => {
    setContent(value);
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  };

  const handleTextareaScroll = () => {
    if (textareaRef.current && highlightRef.current) {
      highlightRef.current.scrollTop = textareaRef.current.scrollTop;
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
          author: user?.username ?? "Anonymous",
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to post tweet");
      }
      setContent("");
      setIsExpanded(false);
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

  const composerForm = (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <div className="flex items-center gap-3">
        <UserAvatar username={user?.username ?? "Anonymous"} />
        <div className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto] items-center rounded-lg border border-neutral-300 bg-white dark:border-neutral-700 dark:bg-neutral-900">
          <div className="relative min-w-0">
            <div
              ref={highlightRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden whitespace-pre-wrap break-words rounded-lg px-3 py-2 text-base leading-6 text-gray-900 dark:text-gray-100"
            >
              {renderHighlightedContent(content)}
            </div>
            <textarea
              ref={textareaRef}
              value={content}
              onChange={(e) => handleContentChange(e.target.value)}
              onScroll={handleTextareaScroll}
              placeholder="What's happening?"
              disabled={loading}
              maxLength={MAX_TWEET_LENGTH}
              className="relative z-10 block min-h-10 max-h-60 w-full resize-none overflow-y-auto rounded-lg bg-transparent px-3 py-2 text-base leading-6 text-transparent caret-gray-900 outline-none placeholder:text-gray-500 selection:bg-blue-200/50 disabled:opacity-50 dark:caret-gray-100 dark:placeholder:text-gray-400 dark:selection:bg-blue-500/30"
              rows={1}
            />
          </div>
          <button
            type="submit"
            aria-label={loading ? "Posting tweet" : "Post tweet"}
            title={loading ? "Posting..." : "Post tweet"}
            disabled={loading || !content.trim()}
            className="mr-2 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <SendIcon />
          </button>
        </div>
      </div>
      <p
        aria-label={`${content.length} of ${MAX_TWEET_LENGTH} characters used`}
        className="self-end text-xs text-gray-500 dark:text-gray-400"
      >
        {content.length}/{MAX_TWEET_LENGTH}
      </p>
      {error && <p className="text-red-500 text-sm">{error}</p>}
    </form>
  );

  return (
    <div
      ref={containerRef}
      className="mb-4"
      style={isCollapsed ? { height: reservedHeight } : undefined}
    >
      {!isCollapsed ? (
        composerForm
      ) : (
        <>
          {isExpanded ? (
            <section
              aria-label="Compose a tweet"
              className="fixed bottom-4 right-4 z-50 w-[min(28rem,calc(100vw-2rem))] rounded-xl border border-neutral-200 bg-white p-4 shadow-xl dark:border-neutral-700 dark:bg-neutral-900"
            >
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-semibold text-gray-900 dark:text-gray-100">
                  New tweet
                </h2>
                <button
                  type="button"
                  aria-label="Collapse tweet composer"
                  onClick={() => setIsExpanded(false)}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-neutral-800"
                >
                  <CloseIcon />
                </button>
              </div>
              {composerForm}
            </section>
          ) : (
            <button
              type="button"
              aria-label="Expand tweet composer"
              onClick={() => setIsExpanded(true)}
              className="fixed bottom-6 right-6 z-50 inline-flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-black text-white shadow-lg transition-colors hover:bg-neutral-800"
            >
              <PlusIcon size={1.2} />
            </button>
          )}
        </>
      )}
    </div>
  );
}
