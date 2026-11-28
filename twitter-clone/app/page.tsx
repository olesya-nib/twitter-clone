import TweetCard from "@/components/TweetCard";
import type { TweetsResponse, Tweet } from "@/types/tweet";
import Link from "next/link";
import NewTweetForm from "@/components/NewTweetForm";

async function getLocalTweets(): Promise<Tweet[]> {
  const res = await fetch("http://localhost:3000/api/tweets", {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch tweets");
  const data = (await res.json()) as TweetsResponse;
  return data.posts;
}

async function getDummyTweets(): Promise<Tweet[]> {
  const res = await fetch("https://dummyjson.com/posts", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch tweets");
  const data = (await res.json()) as TweetsResponse;
  return data.posts;
}

export default async function HomePage() {
  const [localTweets, dummyTweets] = await Promise.all([
    // getLocalTweets(),
    Promise.resolve([]), // Temporarily return an empty array for local tweets
    getDummyTweets(),
  ]);
  const all = [...localTweets, ...dummyTweets];

  return (
    <main>
      <NewTweetForm />
      <h1 className="mb-4 text-lg font-bold text-foreground">
        📝 Latest Tweets
      </h1>
      <div className="flex flex-col gap-3">
        {all.map((tweet) => (
          <Link
            key={tweet.id}
            href={`/tweet/${tweet.id}`}
            className="no-underline"
          >
            <TweetCard tweet={tweet} />
          </Link>
        ))}
      </div>
    </main>
  );
}
