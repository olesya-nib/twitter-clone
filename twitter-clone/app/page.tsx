import { Suspense } from "react";
import TweetCard from "@/components/TweetCard";
import { Tweet as TweetModel } from "@/models/Tweet";
import type { Tweet } from "@/types/tweet";
import { makeSureDbIsReady } from "@/lib/db";
import NewTweetForm from "@/components/NewTweetForm";
import { connection } from "next/server";
import { MessageTextIcon } from "@/app/ui/icons";

async function getTweets(): Promise<Tweet[]> {
  await connection();
  await makeSureDbIsReady();
  const docs = await TweetModel.find({}).sort({ createdAt: -1 }).lean();

  return docs.map((doc) => ({
    _id: String(doc._id),
    content: doc.content,
    author: doc.author,
    upvotes: doc.upvotes,
    downvotes: doc.downvotes,
    likedBy: doc.likedBy ?? [],
    createdAt: doc.createdAt?.toISOString(),
    updatedAt: doc.updatedAt?.toISOString(),
  }));
}

async function TweetList() {
  const posts = await getTweets();

  return (
    <div className="flex flex-col gap-3">
      {posts.map((tweet) => (
        <TweetCard key={tweet._id} tweet={tweet} />
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="flex flex-col gap-4 p-4">
      <NewTweetForm />
      <h1 className="mb-4 text-lg font-bold text-foreground flex items-center gap-2">
        <MessageTextIcon className="text-black-500" />
        Latest Tweets
      </h1>
      <Suspense fallback={<p>Loading tweets...</p>}>
        <TweetList />
      </Suspense>
    </main>
  );
}
