import { getAuthUser } from "@/lib/auth";
import { makeSureDbIsReady } from "@/lib/db";
import { extractHashtags } from "@/lib/hashtags";
import { Tweet } from "@/models/Tweet";

export async function GET() {
  await makeSureDbIsReady();
  try {
    const tweets = await Tweet.find({}).sort({ createdAt: -1 });
    return Response.json(tweets);
  } catch {
    return Response.json({ error: "Error fetching tweets" }, { status: 500 });
  }
}

// POST /api/tweets  →  now requires a login
export async function POST(request: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  await makeSureDbIsReady();
  const body: { content?: string } = await request.json();
  try {
    const tweet = await Tweet.create({
      content: body.content,
      hashtags: extractHashtags(body.content ?? ""),
      // The author comes from the verified token, NOT from the request body.
      author: authUser.username,
    });
    return Response.json(tweet, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Error creating tweet";
    return Response.json({ error: message }, { status: 400 });
  }
}
