import React from "react";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

function Navbar() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          React URL Shortener
        </Typography>
        <Button color="inherit" component={RouterLink} to="/">
          Shorten URL
        </Button>
        <Button color="inherit" component={RouterLink} to="/stats">
          Stats
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
