"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "./supabase/supabaseClient";

// ganti sesuai project key kamu
const STORAGE_KEY = "sb-keyqkrlhpxhcpfirwhfv-auth-token";

export const useAuthGuard = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // 1. Cek dulu dari localStorage
    const cached = localStorage.getItem(STORAGE_KEY);
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        if (parsed?.currentSession?.user) {
          setUser(parsed.currentSession.user);
          setLoading(false);
        }
      } catch (err) {
        console.error("Failed to parse Supabase cache:", err);
      }
    }

    // 2. Selalu fallback cek ke Supabase (biar kalau cache invalid → logout)
    const checkUser = async () => {
      const { data, error } = await supabase.auth.getUser();
      if (error || !data.user) {
        router.replace("/login");
      } else {
        setUser(data.user);
      }
      setLoading(false);
    };
    checkUser();

    // 3. Pasang listener biar kalau user logout langsung redirect
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session?.user) {
        setUser(null);
        router.replace("/login");
      } else {
        setUser(session.user);
      }
    });

    return () => {
      listener?.subscription?.unsubscribe();
    };
  }, [router]);

  return { user, loading };
};
