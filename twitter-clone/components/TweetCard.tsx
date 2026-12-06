"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useLikes } from "@/context/LikesContext";
import type { Tweet } from "@/types/tweet";
import VoteButtons from "./VoteButtons";
import DeleteTweetButton from "./DeleteTweetButton";

export default function TweetCard({ tweet }: { tweet: Tweet }) {
  const { user } = useAuth();
  const { likedTweetIds, toggleLike } = useLikes();
  const router = useRouter();

  const liked = likedTweetIds.includes(tweet._id);
  const isMine = user?.username === tweet.author;
  const othersCount = (tweet.likedBy ?? []).filter(
    (name) => name !== user?.username,
  ).length;
  const likeCount = othersCount + (liked ? 1 : 0);

  function handleLike() {
    if (!user) {
      router.push("/login");
      return;
    }
    toggleLike(tweet._id);
  }

  return (
    <div className="relative border rounded-lg p-4 bg-white shadow-sm">
      {isMine && (
        <div className="absolute top-2 right-2">
          <DeleteTweetButton id={tweet._id} />
        </div>
      )}

      <Link href={`/tweet/${tweet._id}`} className="no-underline text-inherit">
        <h3 className="font-bold text-lg mb-2 pr-6">@{tweet.author}</h3>
      </Link>
      <p className="text-gray-800 mb-3">{tweet.content}</p>
      <div className="flex items-center gap-3">
        <button
          onClick={handleLike}
          className="px-3 py-1 border rounded hover:bg-gray-100"
        >
          {liked ? "❤️" : "♡"} {likeCount}
        </button>
        <VoteButtons
          id={tweet._id}
          upvotes={tweet.upvotes}
          downvotes={tweet.downvotes}
        />
      </div>
    </div>
  );
}
