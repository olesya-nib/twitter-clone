import { isValidObjectId } from "mongoose";
import { getAuthUser } from "@/lib/auth";
import { makeSureDbIsReady } from "@/lib/db";
import { Tweet } from "@/models/Tweet";

type RouteContext = { params: Promise<{ id: string }> };

// GET /api/tweets/<id> → public
export async function GET(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  if (!isValidObjectId(id)) {
    return Response.json({ error: "Invalid tweet id" }, { status: 400 });
  }

  await makeSureDbIsReady();
  const tweet = await Tweet.findById(id);
  if (!tweet) {
    return Response.json({ error: "Tweet not found" }, { status: 404 });
  }
  return Response.json(tweet);
}
//PATCH /api/tweets/<id> → upvote / downvote (now requires login)
export async function PATCH(request: Request, { params }: RouteContext) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  if (!isValidObjectId(id)) {
    return Response.json({ error: "Invalid tweet id" }, { status: 400 });
  }

  const { type }: { type?: string } = await request.json();
  const field =
    type === "up" ? "upvotes" : type === "down" ? "downvotes" : null;
  if (!field) {
    return Response.json(
      { error: 'type must be "up" or "down"' },
      { status: 400 },
    );
  }

  await makeSureDbIsReady();
  try {
    const tweet = await Tweet.findByIdAndUpdate(
      id,
      { $inc: { [field]: 1 } },
      { new: true },
    );
    if (!tweet) {
      return Response.json({ error: "Tweet not found" }, { status: 404 });
    }
    return Response.json(tweet);
  } catch {
    return Response.json({ error: "Invalid tweet id" }, { status: 400 });
  }
}

// DELETE /api/tweets/<id> → logged in AND only my own tweets
export async function DELETE(_request: Request, { params }: RouteContext) {
  // 1. Who are you?
  const authUser = await getAuthUser();
  if (!authUser) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  if (!isValidObjectId(id)) {
    return Response.json({ error: "Invalid tweet id" }, { status: 400 });
  }

  await makeSureDbIsReady();

  // 2. Does it exist?
  const tweet = await Tweet.findById(id);
  if (!tweet) {
    return Response.json({ error: "Tweet not found" }, { status: 404 });
  }

  // 3. Is it yours?
  if (tweet.author !== authUser.username) {
    return Response.json(
      { error: "You can only delete your own tweets" },
      { status: 403 },
    );
  }

  await tweet.deleteOne();
  return Response.json({ message: "Tweet deleted successfully" });
}
