"use client";

import type { ReactNode } from "react";
import { AuthProvider } from "@/context/AuthContext";
import { LikesProvider } from "@/context/LikesContext";
import { ThemeProvider } from "@/context/ThemeContext";

// LikesProvider uses useAuth(), so it has to sit INSIDE AuthProvider
export default function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <LikesProvider>{children}</LikesProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
