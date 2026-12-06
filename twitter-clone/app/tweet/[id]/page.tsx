// app/tweet/[id]/page.tsx
import { notFound } from "next/navigation";
import { isValidObjectId } from "mongoose";
import Link from "next/link";
import { makeSureDbIsReady } from "@/lib/db";
import { Tweet } from "@/models/Tweet";

export default async function TweetPage({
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
    <main className="max-w-2xl mx-auto p-6">
      <Link href="/" className="text-blue-500 hover:underline">
        ← Back to Feed
      </Link>
      <div className="border rounded-lg p-6 mt-4 bg-white shadow-sm">
        <h1 className="font-bold text-xl mb-2 text-gray-900">
          @{tweet.author}
        </h1>
        <p className="text-gray-800 mb-4">{tweet.content}</p>
        <p className="text-sm text-gray-600">
          👍 {tweet.upvotes} | 👎 {tweet.downvotes} | ❤️{" "}
          {tweet.likedBy?.length ?? 0} likes
        </p>
      </div>
    </main>
  );
}
