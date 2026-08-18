// Usage: requireRole("content_admin", "super_admin")
// Role hierarchy (spec section 21): student < moderator < content_admin < super_admin
const ROLE_RANK = {
  student: 0,
  moderator: 1,
  content_admin: 2,
  super_admin: 3,
};

export function requireRole(...allowedRoles) {
  const minRank = Math.min(...allowedRoles.map((r) => ROLE_RANK[r] ?? 99));

  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: "Not authenticated." });
    }
    const userRank = ROLE_RANK[req.user.role] ?? -1;
    if (userRank < minRank) {
      return res.status(403).json({ error: "You do not have permission to do this." });
    }
    next();
  };
}
