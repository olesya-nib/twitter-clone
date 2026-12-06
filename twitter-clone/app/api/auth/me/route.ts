import { getAuthUser } from "@/lib/auth";
import { makeSureDbIsReady } from "@/lib/db";
import { User } from "@/models/User";

export async function GET() {
  const authUser = await getAuthUser();
  if (!authUser) {
    return Response.json({ user: null });
  }

  await makeSureDbIsReady();
  const exists = await User.exists({ _id: authUser.id });

  // Token is valid but the user record is gone — treat as logged out
  if (!exists) {
    return Response.json({ user: null });
  }

  return Response.json({ user: { username: authUser.username } });
}
