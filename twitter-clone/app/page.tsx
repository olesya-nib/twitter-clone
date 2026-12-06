import { Suspense } from "react";
import TweetCard from "@/components/TweetCard";
import { Tweet as TweetModel } from "@/models/Tweet";
import type { Tweet } from "@/types/tweet";
import { makeSureDbIsReady } from "@/lib/db";
import NewTweetForm from "@/components/NewTweetForm";
import { connection } from "next/server";
import Link from "next/link";
import { CloseIcon, MessageTextIcon } from "@/app/ui/icons";
import { normalizeHashtag } from "@/lib/hashtags";

async function getTweets(hashtag?: string): Promise<Tweet[]> {
  await connection();
  await makeSureDbIsReady();
  const filter = hashtag ? { hashtags: hashtag } : {};
  const docs = await TweetModel.find(filter).sort({ createdAt: -1 }).lean();

  return docs.map((doc) => ({
    _id: String(doc._id),
    content: doc.content,
    hashtags: doc.hashtags ?? [],
    author: doc.author,
    upvotes: doc.upvotes,
    downvotes: doc.downvotes,
    likedBy: doc.likedBy ?? [],
    createdAt: doc.createdAt?.toISOString(),
    updatedAt: doc.updatedAt?.toISOString(),
  }));
}

async function TweetList({ hashtag }: { hashtag?: string }) {
  const posts = await getTweets(hashtag);

  return (
    <div className="flex flex-col gap-3">
      {posts.map((tweet) => (
        <TweetCard key={tweet._id} tweet={tweet} />
      ))}
    </div>
  );
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ hashtag?: string | string[] }>;
}) {
  const { hashtag: queryHashtag } = await searchParams;
  const hashtag =
    typeof queryHashtag === "string" ? normalizeHashtag(queryHashtag) : null;

  return (
    <main className="flex flex-col gap-4 p-4">
      <NewTweetForm />
      <hr className="border-gray-300 dark:border-neutral-700" />
      <h1 className="flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-gray-100">
        <MessageTextIcon className="text-gray-700 dark:text-gray-300" />
        Latest Tweets
        {hashtag && (
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2.5 py-1 text-sm font-medium text-blue-800 dark:bg-blue-950 dark:text-blue-200">
            #{hashtag}
            <Link
              href="/"
              aria-label="Remove hashtag filter"
              className="rounded-full hover:bg-blue-200 dark:hover:bg-blue-900"
            >
              <CloseIcon size={0.65} />
            </Link>
          </span>
        )}
      </h1>
      <Suspense fallback={<p>Loading tweets...</p>}>
        <TweetList hashtag={hashtag ?? undefined} />
      </Suspense>
    </main>
  );
}
