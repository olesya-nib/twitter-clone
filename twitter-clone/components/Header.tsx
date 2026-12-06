"use client";

import Link from "next/link";
import TwitterLogo from "@/app/ui/twitter-logo";
import { useAuth } from "@/context/AuthContext";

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
                className="text-white text-lg font-medium no-underline hover:underline"
              >
                @{user.username}
              </Link>
              <button
                onClick={logout}
                className="text-white text-lg font-medium border border-neutral-600 px-4 py-2 rounded hover:bg-neutral-800"
              >
                Log out
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="text-white text-lg font-medium no-underline hover:no-underline"
            >
              Log in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
