"use client";

import { useState } from "react";
import { Button, Stack, Alert } from "@mui/material";
import CustomTextField from "@/app/(DashboardLayout)/components/forms/theme-elements/CustomTextField";
import CustomFormLabel from "@/app/(DashboardLayout)/components/forms/theme-elements/CustomFormLabel";
import { supabase } from "@/app/guards/supabase/supabaseClient";
export default function AuthForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleResetPassword = async () => {
    setError(null);
    setMessage(null);

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: "http://localhost:3000/reset-password", // ganti sesuai domain kamu
    });

    if (error) {
      setError(error.message);
    } else {
      setMessage("Check your email inbox for the password reset link.");
    }
  };

  return (
    <Stack mt={4} spacing={2}>
      <CustomFormLabel htmlFor="reset-email">Email Address</CustomFormLabel>
      <CustomTextField
        id="reset-email"
        variant="outlined"
        fullWidth
        value={email}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
      />

      {error && <Alert severity="error">{error}</Alert>}
      {message && <Alert severity="success">{message}</Alert>}

      <Button
        color="primary"
        variant="contained"
        size="large"
        fullWidth
        onClick={handleResetPassword} // ⬅️ bukan lagi Link
      >
        Forgot Password
      </Button>
      <Button
        color="primary"
        size="large"
        fullWidth
        href="/login"
      >
        Back to Login
      </Button>
    </Stack>
  );
}
