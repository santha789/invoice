"use client";

import { useState } from "react";
import { Box, Typography, Button, Divider } from "@mui/material";
import { Stack } from "@mui/system";
import CustomTextField from "@/app/(DashboardLayout)/components/forms/theme-elements/CustomTextField";
import CustomFormLabel from "@/app/(DashboardLayout)/components/forms/theme-elements/CustomFormLabel";
import { registerType } from "@/app/(DashboardLayout)/types/auth/auth";
import AuthSocialButtons from "./AuthSocialButtons";
import { supabase } from "@/app/guards/supabase/supabaseClient";
import { useRouter } from "next/navigation";

const AuthRegister = ({ title, subtitle, subtext }: registerType) => {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!name || !email || !password || !phone || !address) {
      setError("All fields are required");
      setLoading(false);
      return;
    }


    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
          phone_number: phone,
          address: address,
        },
      },
    });


    setLoading(false);

    if (error) {
      setError(error.message);
    } else {
      router.push("/login?message=confirm-email");
    }
  };

  return (
    <>
      {title && <Typography fontWeight="700" variant="h3" mb={1}>{title}</Typography>}
      {subtext}
      <AuthSocialButtons title="Sign up with" />

      <Box mt={3}>
        <Divider>
          <Typography component="span" color="textSecondary" variant="h6" fontWeight="400" position="relative" px={2}>
            or sign up with
          </Typography>
        </Divider>
      </Box>

      <form onSubmit={handleRegister}>
        <Stack mb={3}>
          <CustomFormLabel htmlFor="name">Name</CustomFormLabel>
          <CustomTextField id="name" variant="outlined" fullWidth value={name} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)} />

          <CustomFormLabel htmlFor="email">Email</CustomFormLabel>
          <CustomTextField id="email" variant="outlined" fullWidth value={email} oonChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)} />

          <CustomFormLabel htmlFor="phone">Phone</CustomFormLabel>
          <CustomTextField id="phone" variant="outlined" fullWidth value={phone} onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            let val = e.target.value;
            if (!val.startsWith("+62")) {
              val = "+62" + val.replace(/^0/, "");
            }
            setPhone(val);
          }} />

          <CustomFormLabel htmlFor="address">Address</CustomFormLabel>
          <CustomTextField id="address" variant="outlined" fullWidth value={address} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAddress(e.target.value)} />

          <CustomFormLabel htmlFor="password">Password</CustomFormLabel>
          <CustomTextField id="password" type="password" variant="outlined" fullWidth value={password} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)} />
        </Stack>

        {error && <Typography color="error" mt={2}>{error}</Typography>}

        <Button color="primary" variant="contained" size="large" fullWidth type="submit" disabled={loading}>
          {loading ? "Signing Up..." : "Sign Up"}
        </Button>
      </form>

      {subtitle}
    </>
  );
};

export default AuthRegister;
