import { verifyToken } from "../../lib/auth";

export default function handler(req, res) {
  const { token } = req.cookies;

  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const user = verifyToken(token);

    if (user.role !== "admin") {
      return res.status(403).json({ message: "Forbidden" });
    }

    res.json({ message: "Welcome Admin" });
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
}
