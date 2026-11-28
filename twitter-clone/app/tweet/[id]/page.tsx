import Link from "next/link";
import { Suspense } from "react";
import type { Tweet } from "@/types/tweet";

async function getTweet(id: string): Promise<Tweet> {
  const res = await fetch(`https://dummyjson.com/posts/${id}`);
  if (!res.ok) throw new Error("Failed to fetch tweet");
  return res.json();
}

type TweetPageProps = {
  params: Promise<{
    id: string;
  }>;
};

async function TweetContent({ params }: TweetPageProps) {
  const { id } = await params;
  const tweet = await getTweet(id);
  return (
    <main>
      <h1 style={{ fontWeight: "bold" }}>{tweet.title}</h1>
      <p>{tweet.body}</p>
      <p>
        👍 {tweet.reactions.likes} | 👎 {tweet.reactions.dislikes}
      </p>
      <p>Tags: {tweet.tags.join(", ")}</p>
      <Link href="/" style={{ color: "blue", textDecoration: "underline" }}>
        ← Back to Home
      </Link>
    </main>
  );
}

export default function TweetPage({ params }: TweetPageProps) {
  return (
    <Suspense fallback={<p>Loading tweet...</p>}>
      <TweetContent params={params} />
    </Suspense>
  );
}
