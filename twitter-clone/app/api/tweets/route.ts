import { NextResponse, NextRequest } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import type { Tweet } from "@/types/tweet";

const FILE = path.join(process.cwd(), "data", "tweets.json");

async function readTweets(): Promise<Tweet[]> {
  try {
    const raw = await fs.readFile(FILE, "utf-8");
    return JSON.parse(raw);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }
    throw error;
  }
}

async function writeTweets(tweets: Tweet[]): Promise<void> {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(tweets, null, 2), "utf-8");
}

export async function GET() {
  const tweets = await readTweets();
  return NextResponse.json({
    posts: tweets,
    total: tweets.length,
    skip: 0,
    limit: tweets.length,
  });
}

export async function POST(request: NextRequest) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
    return NextResponse.json(
      { error: "Request body must be an object" },
      { status: 400 },
    );
  }

  const { title, body, tags } = raw as {
    title?: unknown;
    body?: unknown;
    tags?: unknown;
  };

  if (typeof body !== "string" || !body.trim()) {
    return NextResponse.json(
      { error: "Missing or invalid 'body' field" },
      { status: 400 },
    );
  }

  const text = body.trim();
  const newTweet: Tweet = {
    id: Date.now(),
    title:
      typeof title === "string" && title.trim()
        ? title.trim()
        : text.slice(0, 30),
    body: text,
    tags: Array.isArray(tags)
      ? tags.filter((tag) => typeof tag === "string")
      : [],
    reactions: {
      likes: 0,
      dislikes: 0,
    },
    views: 0,
    userId: 1,
  };

  const tweets = await readTweets();
  await writeTweets([newTweet, ...tweets]);
  return NextResponse.json(newTweet, { status: 201 });
}
