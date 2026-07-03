import { Box, Toolbar } from "@mui/material";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function MainLayout({ children }) {
  const drawerWidth = 260;

  return (
    <Box
      sx={{
        display: "flex",
        bgcolor: "#F4F7FE",
        minHeight: "100vh",
      }}
    >
      <Sidebar />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          ml: `${drawerWidth}px`,
        }}
      >
        <Navbar />

        <Toolbar />

        <Box
          sx={{
            p: 4,
            maxWidth: "1600px",
            mx: "auto",
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}