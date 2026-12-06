"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import TwitterLogo from "@/app/ui/twitter-logo";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import UserAvatar from "./UserAvatar";
import {
  DarkModeIcon,
  LightModeIcon,
  LoginIcon,
  LogoutIcon,
  MenuIcon,
} from "@/app/ui/icons";

export default function Header() {
  const { user, loading, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 0);
    }

    function handleOutsideClick(event: PointerEvent) {
      if (!menuRef.current?.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsMenuOpen(false);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 shrink-0 border-b border-neutral-800 bg-neutral-900 px-6 transition-[padding] duration-200 ${
        isScrolled ? "py-0" : "py-4"
      }`}
    >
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
                <UserAvatar username={user.username} />@{user.username}
              </Link>
              <div ref={menuRef} className="relative">
                <button
                  onClick={() => setIsMenuOpen((open) => !open)}
                  type="button"
                  aria-label="Open account menu"
                  aria-haspopup="menu"
                  aria-expanded={isMenuOpen}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-white transition-colors hover:bg-neutral-800"
                >
                  <MenuIcon />
                </button>
                {isMenuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 z-50 mt-2 w-52 overflow-hidden rounded-lg border border-neutral-200 bg-white py-1 text-gray-900 shadow-lg dark:border-neutral-700 dark:bg-neutral-900 dark:text-gray-100"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        toggleTheme();
                        setIsMenuOpen(false);
                      }}
                      className="flex w-full cursor-pointer items-center gap-3 px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-neutral-800"
                    >
                      {theme === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
                      Toggle dark mode
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setIsMenuOpen(false);
                        void logout();
                      }}
                      className="flex w-full cursor-pointer items-center gap-3 px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-neutral-800"
                    >
                      <LogoutIcon />
                      Log out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                title="Toggle dark mode"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-white transition-colors hover:bg-neutral-800"
              >
                {theme === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
              </button>
              <Link
                href="/login"
                className="flex items-center gap-2 rounded-full border border-black px-3 py-1 text-white text-lg font-medium no-underline transition-colors hover:bg-neutral-800 hover:no-underline dark:border-white"
              >
                <LoginIcon />
                Sign in
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
