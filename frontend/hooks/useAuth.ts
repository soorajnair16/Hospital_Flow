"use client";

import { useEffect, useState } from "react";
import { fetchProfile } from "@/lib/auth";
import type { UserProfile } from "@/lib/appTypes";

export function useAuth() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProfile() {
      try {
        const response = await fetchProfile();
        setUser(response.data);
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    }
    loadProfile();
  }, []);

  return { user, loading };
}
