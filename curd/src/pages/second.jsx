// pages/LoginPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  setUsername,
  setPassword,
  setError,
} from "../features/auth/authSlice";
import {
  Container,TextField,

  Button,
  Typography,
  Box,
  Alert,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";


export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const username = useSelector((state) => state.auth.username);
  const password = useSelector((state) => state.auth.password);
  const error = useSelector((state) => state.auth.error);

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(setError(""));
    try {
      const res = await fetch(`https://dummyjson.com/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, expiresInMins: 30 }),
        withCredentials: "include", 
      });
      const data = await res.json();

      if (!data.accessToken || !data.id) {
        throw new Error(data.message || "Login failed");
      }

      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("userId", data.id);

      const userRes = await fetch(`https://dummyjson.com/users/${data.id}`, {
        headers: { Authorization: `Bearer ${data.accessToken}` },
      });
      const user = await userRes.json();

      localStorage.setItem("userRole", user.role);

      navigate(user.role === "admin" ? "/admin" : "/user");
    } catch (err) {
      dispatch(setError(err.message));
    }
  };

  return (
    <Container maxWidth="xs">
      <Box
        sx={{
          boxShadow: "0px 0px 4px 2px white",
          color: "white",
          mt: 10,
          padding: 6,
          borderRadius: "16px",
          backgroundColor: "#AE75DA",
        }}
        display="flex"
        flexDirection="column"
        alignItems="center"
      >
        <Typography variant="h5">Login</Typography>
        {error && <Alert severity="error">{error}</Alert>}
        <Box component="form" onSubmit={handleSubmit} mt={1}>
          <PersonIcon sx={{ mt: 3, mb: 4 }} />
          <TextField
  fullWidth
  label="Username"
  type="text"
  margin="normal"
  required
  value={username}
  onChange={(e) => dispatch(setUsername(e.target.value))}   // ✅ fixed
/>
<TextField
  fullWidth
  label="Password"
  type="password"
  margin="normal"
  required
  value={password}
  onChange={(e) => dispatch(setPassword(e.target.value))}   // ✅ fixed
/>
         <Button fullWidth type="submit" variant="contained" sx={{ mt: 3, mb: 2 }}>
            Login
          </Button>
        </Box>
      </Box>
    </Container>
  );
}
