"use client";
import { useState, useEffect } from "react";
import { supabase } from "@/app/guards/supabase/supabaseClient";
import { Box, Typography, TextField, Button, Alert } from "@mui/material";
import { useRouter } from "next/navigation";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleReset = async () => {
    setError(null);
    setMessage(null);

    const { error } = await supabase.auth.updateUser({ password });

    if (error) {
      setError(error.message);
    } else {
      setMessage("Your password has been updated. You can now login.");
      // redirect otomatis setelah 3 detik
      setTimeout(() => {
        router.push("/login");
      }, 3000);
    }
  };

  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      height="100vh"
      px={3}
    >
      <Box
        width="100%"
        maxWidth="400px" // ⬅️ biar nggak kepanjangan
        textAlign="center"
      >
        <Typography variant="h4" fontWeight="700" mb={3}>
          Reset Password
        </Typography>

        {message && (
          <Alert severity="success" sx={{ mb: 2, fontWeight: "bold" }}>
            {message}
          </Alert>
        )}
        {error && (
          <Alert severity="error" sx={{ mb: 2, fontWeight: "bold" }}>
            {error}
          </Alert>
        )}

        <TextField
          label="New Password"
          type="password"
          variant="outlined"
          fullWidth
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          sx={{ mb: 2 }}
        />

        <Button
          variant="contained"
          color="primary"
          fullWidth
          size="large"
          onClick={handleReset}
        >
          Update Password
        </Button>
      </Box>
    </Box>
  );
}
