import React from "react";
import { keyframes } from "@emotion/react";
import { Box } from "@mui/material";

const gradientAnimation = keyframes`
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
`;

function Background() {
  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "linear-gradient(-45deg, #ee7752, #e73c7e, #23d5ab, #23a6d5)",
        backgroundSize: "400% 400%",
        animation: `${gradientAnimation} 15s ease infinite`,
        zIndex: -1,
      }}
    />
  );
}

export default Background;
