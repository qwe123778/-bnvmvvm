// Never leak raw server errors / stack traces to the client (spec section 34).
export function notFound(req, res) {
  res.status(404).json({ error: "Route not found." });
}

export function errorHandler(err, req, res, _next) {
  console.error("[error]", err);

  const status = err.statusCode || 500;
  const message =
    status === 500 ? "Something went wrong. Please try again." : err.message || "Request failed.";

  res.status(status).json({ error: message });
}
