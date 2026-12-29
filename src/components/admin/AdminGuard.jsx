"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { getAccessToken } from "@/lib/api/client";
import { authService } from "@/lib/auth/api/api";

const subscribeToAuth = (callback) => {
  window.addEventListener("storage", callback);
  window.addEventListener("authChange", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("authChange", callback);
  };
};

const getAdminTokenSnapshot = () => Boolean(localStorage.getItem("adminToken"));
const getServerSnapshot = () => false;

const RETRY_DELAYS = [1000, 2000];

// Сервер мог не ответить с первого раза — пробуем ещё
const getProfile = async (attempt = 0) => {
  try {
    return await authService.getMe();
  } catch (error) {
    const status = error.response?.status;
    const isFinal = status === 403 || !getAccessToken();
    if (isFinal || attempt >= RETRY_DELAYS.length) throw error;
    await new Promise((resolve) => setTimeout(resolve, RETRY_DELAYS[attempt]));
    return getProfile(attempt + 1);
  }
};

export default function AdminGuard({ children }) {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const hasAdminToken = useSyncExternalStore(
    subscribeToAuth,
    getAdminTokenSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    // Сразу после обновления страницы hasAdminToken ещё серверный (false):
    // ждём настоящего значения, иначе админа уводит на главную
    if (hasAdminToken !== getAdminTokenSnapshot()) return;

    let isMounted = true;

    const verifyAdminAccess = async () => {
      if (!hasAdminToken) {
        if (isMounted) {
          setIsAuthorized(false);
          setIsChecking(false);
        }
        router.replace("/");
        return;
      }

      try {
        const profile = await getProfile();
        const role = profile?.role || profile?.user?.role || "";
        const isAdmin =
          role === "admin" ||
          profile?.user?.is_staff === true ||
          profile?.user?.is_superuser === true;

        if (!isMounted) return;

        if (isAdmin) {
          localStorage.setItem("userRole", role || "admin");
          setIsAuthorized(true);
          setIsChecking(false);
          return;
        }

        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminRefreshToken");
        localStorage.removeItem("isAdmin");
        localStorage.setItem("userRole", "user");
        setIsAuthorized(false);
        setIsChecking(false);
        router.replace("/");
      } catch (error) {
        if (!isMounted) return;

        // Недействительный вход уже сбросил клиент API. Сбой сервера —
        // не повод выходить из аккаунта
        if (error.response?.status === 403) {
          localStorage.removeItem("adminToken");
          localStorage.removeItem("adminRefreshToken");
          localStorage.removeItem("isAdmin");
          localStorage.setItem("userRole", "user");
        }
        setIsAuthorized(false);
        setIsChecking(false);
        router.replace("/");
      }
    };

    verifyAdminAccess();

    return () => {
      isMounted = false;
    };
  }, [hasAdminToken, router]);

  if (isChecking || !isAuthorized) return null;

  return children;
}
