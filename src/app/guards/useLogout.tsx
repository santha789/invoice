"use client";

import { useRouter } from "next/navigation";
import { supabase } from "@/app/guards/supabase/supabaseClient"; // pastikan ini ada

export const useLogout = () => {
  const router = useRouter();

  const logout = async () => {
    await supabase.auth.signOut();
    router.replace("/login");
  };

  return logout;
};
