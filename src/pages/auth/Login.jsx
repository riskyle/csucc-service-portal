import {
  Box,
  MenuItem,
  Select,
  TextField,
  FormControl,
  InputLabel,
  Button,
} from "@mui/material";
import React from "react";
import { useNavigate } from "react-router";

const Login = () => {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const admin_email = "admin@gmail.com";
    const admin_password = "admin123";

    const user_email = "john@gmail.com";
    const user_password = "user123";

    if (email === admin_email && password === admin_password) {
      alert("Login successful!");
      localStorage.setItem(
        "user",
        JSON.stringify({
          name: "Admin Administrator",
          email: "admin@gmail.com",
          role: "admin",
          password: "admin123",
        })
      );
      navigate("/");
    }

    if (email === user_email && password === user_password) {
      alert("Login successful!");
      localStorage.setItem(
        "user",
        JSON.stringify({
          name: "John Doe",
          email: "john@gmail.com",
          role: "user",
          password: "user123",
        })
      );
      navigate("/");
    }
  };

  return (
    <>
      <Box
        sx={{
          m: 2,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "row",
        }}
      >
        <Box sx={{ width: "20%", textAlign: "center" }}>
          <h1>Login Form</h1>
          <form onSubmit={handleSubmit}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <TextField
                id="outlined-basic"
                label="Email Address"
                variant="outlined"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <TextField
                id="outlined-basic"
                label="Password"
                variant="outlined"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <Button variant="contained" color="primary" type="submit">
                Login
              </Button>
            </Box>
          </form>
        </Box>
      </Box>
    </>
  );
};

export default Login;
