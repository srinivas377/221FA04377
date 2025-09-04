import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Alert,
} from "@mui/material";
import { Repo } from "../core/repo";
import { isExpired } from "../core/utils";

function StatsPage() {
  const [urls, setUrls] = useState([]);

  useEffect(() => {
    setUrls(Repo.getAllUrls());
  }, []);

  if (urls.length === 0) {
    return (
      <Container sx={{ mt: 4 }}>
        <Alert severity="info">No shortened URLs found.</Alert>
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        URL Shortener Statistics
      </Typography>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Short URL</TableCell>
            <TableCell>Original URL</TableCell>
            <TableCell>Created At</TableCell>
            <TableCell>Expires At</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {urls.map((url) => (
            <TableRow key={url.code}>
              <TableCell>
                <a href={`/r/${url.code}`} target="_blank" rel="noopener noreferrer">
                  {window.location.origin}/r/{url.code}
                </a>
              </TableCell>
              <TableCell>
                <a href={url.longUrl} target="_blank" rel="noopener noreferrer">
                  {url.longUrl}
                </a>
              </TableCell>
              <TableCell>{new Date(url.createdAt).toLocaleString()}</TableCell>
              <TableCell>{new Date(url.expiresAt).toLocaleString()}</TableCell>
              <TableCell>
                {isExpired(url.expiresAt) ? (
                  <span style={{ color: "red" }}>Expired</span>
                ) : (
                  <span style={{ color: "green" }}>Active</span>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Container>
  );
}

export default StatsPage;
