import { useEffect, useState } from "react";
import { authApi } from "../api/auth";
import type { UserPublic } from "../api/authTypes";

type Role = "user" | "admin";

function getStoredUser(): UserPublic | null {
  const email = localStorage.getItem("user_email");
  const role = localStorage.getItem("user_role") as Role | null;

  if (!email) return null;

  return {
    id: 0,
    email,
    phone: null,
    role: role || "user",
  };
}

export function useMe() {
  const [me, setMe] = useState<UserPublic | null>(getStoredUser);
  const [loading, setLoading] = useState(() => !!localStorage.getItem("access_token"));

  useEffect(() => {
    const onStorage = () => {
      const token = localStorage.getItem("access_token");

      if (!token) {
        setMe(null);
        setLoading(false);
        return;
      }

      setMe(getStoredUser());
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) return;

    authApi.me()
      .then(setMe)
      .catch(() => setMe(null))
      .finally(() => setLoading(false));
  }, []);

  return { me, loading };
}