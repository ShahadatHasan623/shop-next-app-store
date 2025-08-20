"use client";

import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import Link from "next/link";

export default function Navbar() {
  return (
    <AppBar
      position="sticky"
      sx={{ backgroundColor: "var(--secondary-color)", zIndex: 1100 }}
    >
      <Toolbar>
        {/* Brand Name */}
        <Typography
          variant="h6"
          sx={{ flexGrow: 1, color: "var(--background-color)" }}
        >
          SCIC Shop
        </Typography>

        {/* Navigation Buttons */}
        <Button sx={{ color: "var(--background-color)" }} component={Link} href="/">
          Home
        </Button>
        <Button sx={{ color: "var(--background-color)" }} component={Link} href="/products">
          Products
        </Button>
        <Button sx={{ color: "var(--background-color)" }} component={Link} href="/Login">
          Login
        </Button>
      </Toolbar>
    </AppBar>
  );
}
