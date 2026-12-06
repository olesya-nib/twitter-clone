"use client";

import { useSyncExternalStore } from "react";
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

  const author = (
    <h3 className="mb-2 flex items-center gap-2 pr-6 text-md font-bold">
      <UserAvatar username={tweet.author} />
      @{tweet.author}
      {tweet.createdAt && (
        <>
          <span
            aria-hidden="true"
            className="h-1 w-1 shrink-0 rounded-full bg-gray-500"
          />
          <span
            aria-label={relativeTime ? `Created ${relativeTime} ago` : undefined}
            className="min-w-6 font-normal text-sm text-gray-500"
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

  return (
    <div className="relative border rounded-lg p-4 bg-neutral-50  border-neutral-300 shadow-sm">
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
      <p className="text-gray-800 mb-3">{tweet.content}</p>
      <hr className="mb-3 border-neutral-200" />
      <div className="flex items-center gap-3">
        <button
          onClick={handleLike}
          className="w-15 px-3 py-1 rounded hover:bg-gray-100 flex items-center justify-center gap-1 cursor-pointer disabled:opacity-50"
        >
          {liked ? <HeartFilled /> : <HeartOutline />}
          {likeCount}
        </button>
        {/* <VoteButtons
          id={tweet._id}
          upvotes={tweet.upvotes}
          downvotes={tweet.downvotes}
        /> */}
      </div>
    </div>
  );
}
