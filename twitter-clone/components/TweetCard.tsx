"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useLikes } from "@/context/LikesContext";
import type { Tweet } from "@/types/tweet";
{
  /* import VoteButtons from "./VoteButtons";*/
}
import DeleteTweetButton from "./DeleteTweetButton";
import UserAvatar from "./UserAvatar";
import { HeartFilled, HeartOutline } from "@/app/ui/icons";
import { formatRelativeTime } from "@/lib/formatTime";
import { findHashtags } from "@/lib/hashtags";

function subscribeToNothing() {
  return () => {};
}

export default function TweetCard({
  tweet,
  linkToTweet = true,
}: {
  tweet: Tweet;
  linkToTweet?: boolean;
}) {
  const { user } = useAuth();
  const { likedTweetIds, toggleLike } = useLikes();
  const router = useRouter();
  const [isLikersOpen, setIsLikersOpen] = useState(false);
  const likersRef = useRef<HTMLDivElement>(null);
  const relativeTime = useSyncExternalStore(
    subscribeToNothing,
    () => (tweet.createdAt ? formatRelativeTime(tweet.createdAt) : null),
    () => null,
  );

  const liked = likedTweetIds.includes(tweet._id);
  const isMine = user?.username === tweet.author;
  const othersCount = (tweet.likedBy ?? []).filter(
    (name) => name !== user?.username,
  ).length;
  const likeCount = othersCount + (liked ? 1 : 0);
  const hashtagMatches = findHashtags(tweet.content);
  const likerUsernames = Array.from(new Set(tweet.likedBy ?? [])).filter(
    (username) => username && username !== user?.username,
  );
  if (
    liked &&
    user?.username &&
    !likerUsernames.includes(user.username)
  ) {
    likerUsernames.push(user.username);
  }

  useEffect(() => {
    if (!isLikersOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !likersRef.current?.contains(event.target)
      ) {
        setIsLikersOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsLikersOpen(false);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isLikersOpen]);

  const author = (
    <h3 className="mb-2 flex items-center gap-2 pr-6 text-md font-bold text-gray-900 dark:text-gray-100">
      <UserAvatar username={tweet.author} />
      @{tweet.author}
      {isMine && (
        <span className="rounded-full bg-gray-200 px-2 py-0.5 text-xs font-medium text-gray-700 dark:bg-neutral-700 dark:text-gray-200">
          you
        </span>
      )}
      {tweet.createdAt && (
        <>
          <span
            aria-hidden="true"
            className="h-1 w-1 shrink-0 rounded-full bg-gray-500"
          />
          <span
            aria-label={relativeTime ? `Created ${relativeTime} ago` : undefined}
            className="min-w-6 font-normal text-sm text-gray-500 dark:text-gray-400"
          >
            {relativeTime ?? ""}
          </span>
        </>
      )}
    </h3>
  );

  function handleLike() {
    if (!user) {
      router.push("/login");
      return;
    }
    toggleLike(tweet._id);
  }

  function renderTweetContent() {
    let cursor = 0;
    const parts = hashtagMatches.map((match) => {
      const before = tweet.content.slice(cursor, match.start);
      cursor = match.end;
      return (
        <span key={match.start}>
          {before}
          <Link
            href={`/?hashtag=${encodeURIComponent(match.hashtag)}`}
            className="text-blue-600 hover:underline dark:text-blue-400"
          >
            {match.text}
          </Link>
        </span>
      );
    });

    return (
      <>
        {parts}
        {tweet.content.slice(cursor)}
      </>
    );
  }

  return (
    <div className="relative rounded-lg border border-neutral-300 bg-neutral-50 p-4 text-gray-900 shadow-sm dark:border-neutral-700 dark:bg-neutral-900 dark:text-gray-100">
      {isMine && (
        <div className="absolute top-2 right-2">
          <DeleteTweetButton id={tweet._id} />
        </div>
      )}

      {linkToTweet ? (
        <Link href={`/tweet/${tweet._id}`} className="no-underline text-inherit">
          {author}
        </Link>
      ) : (
        author
      )}
      <p className="mb-3 text-gray-800 dark:text-gray-200">
        {renderTweetContent()}
      </p>
      <hr className="mb-3 border-neutral-200 dark:border-neutral-700" />
      <div className="flex flex-wrap items-center gap-1">
        <button
          onClick={handleLike}
          className="flex w-15 cursor-pointer items-center justify-center gap-1 rounded px-3 py-1 text-gray-900 hover:bg-gray-100 disabled:opacity-50 dark:text-gray-100 dark:hover:bg-neutral-800"
        >
          {liked ? <HeartFilled /> : <HeartOutline />}
          {likeCount}
        </button>
        {likeCount > 0 && (
          <div ref={likersRef} className="relative">
            <button
              type="button"
              aria-expanded={isLikersOpen}
              aria-controls={`tweet-likers-${tweet._id}`}
              aria-label={`Show all ${likerUsernames.length} users who liked this tweet`}
              onClick={() => setIsLikersOpen((open) => !open)}
              className="flex cursor-pointer flex-wrap items-center gap-0.5 rounded-md p-0.5 text-left hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:hover:bg-neutral-800"
            >
              {likerUsernames.slice(0, 2).map((username) => (
                <span
                  key={username}
                  className="inline-flex items-center gap-0.5 rounded-full border border-neutral-200 bg-white py-0 pr-1 pl-0.5 text-xs text-gray-700 dark:border-neutral-700 dark:bg-neutral-800 dark:text-gray-200"
                >
                  <UserAvatar username={username} size="small" />
                  <span className="max-w-20 truncate">@{username}</span>
                </span>
              ))}
              {likerUsernames.length > 2 && (
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  +{likerUsernames.length - 2} more
                </span>
              )}
            </button>
            {isLikersOpen && (
              <div
                id={`tweet-likers-${tweet._id}`}
                className="absolute top-full left-0 z-20 mt-2 max-h-60 w-64 overflow-y-auto rounded-lg border border-neutral-200 bg-white p-2 shadow-lg dark:border-neutral-700 dark:bg-neutral-900"
              >
                <p className="px-2 py-1 text-xs font-semibold text-gray-500 dark:text-gray-400">
                  Liked by
                </p>
                <ul className="flex flex-col">
                  {likerUsernames.map((username) => (
                    <li
                      key={username}
                      className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-gray-800 dark:text-gray-200"
                    >
                      <UserAvatar username={username} />
                      @{username}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
        {/* <VoteButtons
          id={tweet._id}
          upvotes={tweet.upvotes}
          downvotes={tweet.downvotes}
        /> */}
      </div>
    </div>
  );
}
