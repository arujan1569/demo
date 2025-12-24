import { useState } from "react";
import { Box, Button, Divider, TextField, Typography } from "@mui/material";
import GoogleIcon from "@mui/icons-material/Google";

// 1. Import Firebase functions
import { initializeApp } from "firebase/app";
import { getAuth, signInWithPopup, GoogleAuthProvider } from "firebase/auth";

// 2. Your Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyB3rn8s-jdQM1kXKT6QZbKP7Bh9P9IJVcw",
  authDomain: "fir-c65e5.firebaseapp.com",
  projectId: "fir-c65e5",
  storageBucket: "fir-c65e5.firebasestorage.app",
  messagingSenderId: "652282650318",
  appId: "1:652282650318:web:5389f51df509c4d28eba9f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [accessToken, setAccessToken] = useState(""); // State for assignment requirement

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

  // 3. Google Login Handler
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      
      // Get the Access Token for the assignment
      const credential = GoogleAuthProvider.credentialFromResult(result);
      const token = credential.accessToken;
      
      setAccessToken(token); // Update UI with token
      console.log("Access Token:", token);
    } catch (err) {
      console.error("Login Error:", err.message);
      setError("Google Login failed. Please try again.");
    }
  };

  return (
    <Box
      sx={{
        width: 380,
        p: 4,
        borderRadius: 3,
        backgroundColor: "#fff",
        boxShadow: 3,
        textAlign: "center",
        margin: "auto",
        mt: 5
      }}
    >
      <Box mb={2}>
        <Typography variant="h6" fontWeight="bold">ThinkGPT</Typography>
      </Box>

      <Typography variant="h5" fontWeight="bold">Welcome to ThinkGPT</Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Your Gateway to Intelligent Interaction
      </Typography>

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
          sx={{ mt: 2, py: 1.2, background: "linear-gradient(90deg, #8b5cf6, #06b6d4)" }}
        >
          Submit
        </Button>
      </Box>

      <Divider sx={{ my: 3 }}>or continue with</Divider>

      {/* 4. Connected Google Button */}
      <Button
        fullWidth
        variant="outlined"
        startIcon={<GoogleIcon />}
        sx={{ py: 1.2 }}
        onClick={handleGoogleLogin}
      >
        Google account
      </Button>

      {/* 5. Display Access Token (Assignment Priority) */}
      {accessToken && (
        <Box mt={3} p={2} sx={{ backgroundColor: "#f0f4f8", borderRadius: 2, wordBreak: "break-all" }}>
          <Typography variant="caption" fontWeight="bold" color="primary">
            Access Token:
          </Typography>
          <Typography variant="body2" sx={{ mt: 1, fontSize: "0.75rem", color: "#333" }}>
            {accessToken}
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default LoginForm;