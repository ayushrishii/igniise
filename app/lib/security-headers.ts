export const securityHeaders = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy":
    "geolocation=(), camera=(), microphone=(), accelerometer=()",
  "Cross-Origin-Opener-Policy": "same-origin-allow-popups",
  "Cache-Control": "public, max-age=0, must-revalidate",
  Vary: "Cookie",
};
