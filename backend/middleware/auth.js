// import jwt from "jsonwebtoken";

// export function requireAuth(req, res, next) {
//   const header = req.headers.authorization;
//   if (!header) return res.status(401).json({ message: "Missing token" });

//   const token = header.split(" ")[1];
//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     req.user = decoded;
//     next();
//   } catch {
//     return res.status(401).json({ message: "Invalid token" });
//   }
// }

// export function requireAdmin(req, res, next) {
//   requireAuth(req, res, () => {
//     if (req.user.role !== "admin") {
//       return res.status(403).json({ message: "Admin access required" });
//     }
//     next();
//   });
// }
// export function requireSuperAdmin(req, res, next) {
//   if (!req.user || req.user.role !== "superadmin") {
//     return res.status(403).json({ message: "Superadmin access required" });
//   }
//   next();
// }
import jwt from "jsonwebtoken";

/**
 * Base authentication — checks token and attaches req.user
 */
export function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ success: false, message: "Authentication token missing" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { id, username, role, ... }
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
}

/**
 * Checks authentication + user.role includes admin OR superadmin
 */
export function requireAdmin(req, res, next) {
  requireAuth(req, res, () => {
    if (!req.user) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    if (req.user.role === "admin" || req.user.role === "superadmin") {
      return next();
    }

    return res.status(403).json({ success: false, message: "Admin access required" });
  });
}

/**
 * Checks authentication + user.role === superadmin
 */
export function requireSuperAdmin(req, res, next) {
  requireAuth(req, res, () => {
    if (!req.user) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    if (req.user.role === "superadmin") {
      return next();
    }

    return res.status(403).json({ success: false, message: "Superadmin access required" });
  });
}
