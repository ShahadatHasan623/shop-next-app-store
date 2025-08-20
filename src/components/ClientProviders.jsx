"use client";

import { ThemeProvider, CssBaseline, createTheme, Box } from "@mui/material";
import Navbar from "./Navbar";
import Footer from "./Footer";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#ff5722" },
    secondary: { main: "#4caf50" },
  },
});

export default function ClientProviders({ children }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Navbar />
      <Box sx={{ minHeight: "calc(100vh - 120px)" }}> 
        {children}
      </Box>
      <Footer />
    </ThemeProvider>
  );
}
