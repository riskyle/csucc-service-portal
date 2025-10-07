import React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { Link } from "react-router";

const Navbar = () => {
  return (
    <Box sx={{ flexGrow: 0 }}>
      <AppBar position="static" sx={{ bgcolor: "green" }}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            CSUCC Service Portal
          </Typography>
          <Link to="/">
            <Button sx={{ color: "white" }}>Home</Button>
          </Link>
          <Link to="/requests">
            <Button sx={{ color: "white" }}>Requests</Button>
          </Link>
          <Link to="/about">
            <Button sx={{ color: "white" }}>About</Button>
          </Link>
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Navbar;
