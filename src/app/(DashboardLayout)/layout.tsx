"use client";

import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import { styled, useTheme } from "@mui/material/styles";
import React from "react";
import Header from "./layout/vertical/header/Header";
import Sidebar from "./layout/vertical/sidebar/Sidebar";
import Customizer from "./layout/shared/customizer/Customizer";
import Navigation from "./layout/horizontal/navbar/Navigation";
import HorizontalHeader from "./layout/horizontal/header/Header";
import { useSelector } from "@/store/hooks";
import { AppState } from "@/store/store";
import { useAuthGuard } from "@/app/guards/useAuthGuard";

const MainWrapper = styled("div")(() => ({
  display: "flex",
  minHeight: "100vh",
  width: "100%",
}));

const PageWrapper = styled("div")(() => ({
  display: "flex",
  flexGrow: 1,
  paddingBottom: "60px",
  flexDirection: "column",
  zIndex: 1,
  width: "100%",
  backgroundColor: "transparent",
}));

interface Props {
  children: React.ReactNode;
}

export default function RootLayout({ children }: Props) {
  const customizer = useSelector((state: AppState) => state.customizer);
  const theme = useTheme();
  const { user, loading } = useAuthGuard();

  // kalau masih loading → tampilkan loader tengah layar
  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        Loading...
      </Box>
    );
  }

  // kalau tidak ada user, langsung null (AuthGuard sudah redirect)
  if (!user) return null;

  return (
    <MainWrapper>
      {/* Sidebar hanya kalau vertical */}
      {!customizer.isHorizontal && <Sidebar />}

      <PageWrapper
        className="page-wrapper"
        sx={{
          ...(customizer.isCollapse && {
            [theme.breakpoints.up("lg")]: {
              ml: `${customizer.MiniSidebarWidth}px`,
            },
          }),
        }}
      >
        {/* Header & Navigation */}
        {customizer.isHorizontal ? <HorizontalHeader /> : <Header />}
        {customizer.isHorizontal && <Navigation />}

        {/* Konten utama */}
        <Container
          sx={{
            maxWidth: customizer.isLayout === "boxed" ? "lg" : "100%!important",
          }}
        >
          <Box sx={{ minHeight: "calc(100vh - 170px)" }}>
            {/* optional: welcome bisa dipindah ke header */}
            <div style={{ marginBottom: "1rem" }}>
              Welcome, {user.email}
            </div>
            {children}
          </Box>
        </Container>

        <Customizer />
      </PageWrapper>
    </MainWrapper>
  );
}
