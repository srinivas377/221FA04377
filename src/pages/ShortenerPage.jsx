import React, { useState, useEffect } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Alert,
  Box,
  Stack,
} from "@mui/material";
import { Repo } from "../core/repo";
import { Logger } from "../core/logger";
import { isValidUrl, isValidShortcode } from "../core/utils";

function ShortenerPage() {
  const [originalUrl, setOriginalUrl] = useState("");
  const [expiryMinutes, setExpiryMinutes] = useState(30);
  const [shortcode, setShortcode] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [urls, setUrls] = useState([]);

  useEffect(() => {
    setUrls(Repo.getAllUrls());
  }, []);

  const handleSubmit = () => {
    setError("");
    setSuccess("");

    if (!isValidUrl(originalUrl)) {
      setError("Please enter a valid URL.");
      return;
    }

    if (expiryMinutes < 1 || expiryMinutes > 43200) {
      setError("Expiry must be between 1 and 43200 minutes (30 days).");
      return;
    }

    if (!isValidShortcode(shortcode)) {
      setError(
        "Shortcode must be 3-20 characters, alphanumeric, underscore or hyphen."
      );
      return;
    }

    // Check shortcode uniqueness
    if (shortcode && Repo.findByCode(shortcode)) {
      setError("Shortcode already in use. Please choose another.");
      return;
    }

    // Generate shortcode if not provided
    let code = shortcode;
    if (!code) {
      do {
        code = Math.random().toString(36).substring(2, 8);
      } while (Repo.findByCode(code));
    }

    const expiresAt = new Date(Date.now() + expiryMinutes * 60000).toISOString();

    const urlObj = {
      code,
      longUrl: originalUrl,
      createdAt: new Date().toISOString(),
      expiresAt,
      shortcodeProvided: !!shortcode,
    };

    Repo.addUrl(urlObj);
    Logger.info("URL_SHORTENED", urlObj);

    setSuccess(`Short URL created: ${window.location.origin}/r/${code}`);
    setUrls(Repo.getAllUrls());

    // Reset form
    setOriginalUrl("");
    setExpiryMinutes(30);
    setShortcode("");
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        URL Shortener
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {success}
        </Alert>
      )}

      <Stack spacing={2} maxWidth={600}>
        <TextField
          label="Original URL"
          value={originalUrl}
          onChange={(e) => setOriginalUrl(e.target.value)}
          fullWidth
          required
        />
        <TextField
          label="Expiry (minutes)"
          type="number"
          value={expiryMinutes}
          onChange={(e) => setExpiryMinutes(Number(e.target.value))}
          inputProps={{ min: 1, max: 43200 }}
          fullWidth
          required
        />
        <TextField
          label="Preferred Shortcode (optional)"
          value={shortcode}
          onChange={(e) => setShortcode(e.target.value)}
          fullWidth
          helperText="3-20 chars, alphanumeric, underscore or hyphen"
        />
        <Button variant="contained" onClick={handleSubmit}>
          Shorten URL
        </Button>
      </Stack>
    </Container>
  );
}

export default ShortenerPage;
