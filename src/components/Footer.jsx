"use client";

import { Box, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box sx={{ backgroundColor: "var(--primary-color)", p: 2, mt: 4 }}>
      <Typography sx={{ color: "var(--background-color)", textAlign: "center" }}>
        © 2025 Food Shop. All rights reserved.
      </Typography>
    </Box>
  );
}
