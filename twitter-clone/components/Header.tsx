"use client";

import Link from "next/link";
import TwitterLogo from "@/app/ui/twitter-logo";
import { useAuth } from "@/context/AuthContext";
import UserAvatar from "./UserAvatar";
import { LogoutIcon } from "@/app/ui/icons";

export default function Header() {
  const { user, loading, logout } = useAuth();

  return (
    <header className="shrink-0 border-b border-neutral-800 bg-neutral-900 px-6 py-4">
      <div className="flex items-center justify-between">
        <Link href="/" aria-label="On Home Page">
          <TwitterLogo />
        </Link>

        <nav className="flex items-center gap-4">
          {loading ? null : user ? (
            <>
              <Link
                href="/profile"
                className="flex items-center gap-2 text-white text-lg font-medium no-underline hover:underline"
              >
                <UserAvatar username={user.username} />
                @{user.username}
              </Link>
              <button
                onClick={logout}
                type="button"
                aria-label="Log out"
                title="Log out"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-white transition-colors hover:bg-neutral-800"
              >
                <LogoutIcon />
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="text-white text-lg font-medium no-underline hover:no-underline"
            >
              Sign in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
