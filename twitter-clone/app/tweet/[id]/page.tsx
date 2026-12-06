// app/tweet/[id]/page.tsx
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { isValidObjectId } from "mongoose";
import Link from "next/link";
import { makeSureDbIsReady } from "@/lib/db";
import { Tweet } from "@/models/Tweet";
import TweetCard from "@/components/TweetCard";

async function TweetContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!isValidObjectId(id)) notFound();

  await makeSureDbIsReady();
  const tweet = await Tweet.findById(id).lean();
  if (!tweet) notFound();

  return (
    <div className="mt-4">
      <TweetCard
        linkToTweet={false}
        tweet={{
          _id: String(tweet._id),
          content: tweet.content,
          hashtags: tweet.hashtags ?? [],
          author: tweet.author,
          upvotes: tweet.upvotes,
          downvotes: tweet.downvotes,
          likedBy: tweet.likedBy ?? [],
          createdAt: tweet.createdAt?.toISOString(),
          updatedAt: tweet.updatedAt?.toISOString(),
        }}
      />
    </div>
  );
}

export default function TweetPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="max-w-2xl mx-auto p-6">
      <Link href="/" className="text-blue-500 hover:underline">
        ← Back to Feed
      </Link>
      <Suspense fallback={<p>Loading tweet...</p>}>
        <TweetContent params={params} />
      </Suspense>
    </main>
  );
}
