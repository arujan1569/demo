import { useState } from "react";
import {
  Box,
  Button,
  Divider,
  TextField,
  Typography
} from "@mui/material";
import GoogleIcon from "@mui/icons-material/Google";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const validateEmail = (value) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setError("");
    alert("Form submitted successfully!");
  };

  return (
    <Box
      sx={{
        width: 380,
        p: 4,
        borderRadius: 3,
        backgroundColor: "#fff",
        boxShadow: 3,
        textAlign: "center"
      }}
    >
      {/* Logo */}
      <Box mb={2}>
        <Typography variant="h6" fontWeight="bold">
          ThinkGPT
        </Typography>
      </Box>

      <Typography variant="h5" fontWeight="bold">
        Welcome to ThinkGPT
      </Typography>

      <Typography variant="body2" color="text.secondary" mb={3}>
        Your Gateway to Intelligent Interaction
      </Typography>

      {/* Email Field */}
      <Box component="form" onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Email"
          placeholder="Email address"
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={Boolean(error)}
          helperText={error}
        />

        <Button
          type="submit"
          fullWidth
          variant="contained"
          sx={{
            mt: 2,
            py: 1.2,
            background: "linear-gradient(90deg, #8b5cf6, #06b6d4)"
          }}
        >
          Submit
        </Button>
      </Box>

      <Typography variant="body2" mt={2}>
        Already have an account?{" "}
        <Typography
          component="span"
          color="primary"
          sx={{ cursor: "pointer", fontWeight: 500 }}
        >
          Login
        </Typography>
      </Typography>

      <Divider sx={{ my: 3 }}>or continue with</Divider>

      {/* Google Button (UI ONLY) */}
      <Button
        fullWidth
        variant="outlined"
        startIcon={<GoogleIcon />}
        sx={{ py: 1.2 }}
      >
        Google account
      </Button>
    </Box>
  );
};

export default LoginForm;
