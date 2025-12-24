import LoginForm from "./LoginForm";
import { Box } from "@mui/material";

const App = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f9fafb",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <LoginForm />
    </Box>
  );
};

export default App;
