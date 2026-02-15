import { verifyToken } from "../../lib/auth";
import cookie from "cookie";

export default function handler(req, res) {
  const { token } = cookie.parse(req.headers.cookie || "");
  if (!token) return res.status(401).json({ message: "Unauthorized" });

  try {
    const decoded = verifyToken(token);
    if (decoded.role !== "admin") return res.status(403).json({ message: "Forbidden" });
    res.status(200).json({ message: "Access granted", user: decoded });
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
}
