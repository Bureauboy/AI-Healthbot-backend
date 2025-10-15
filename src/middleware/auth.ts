import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { User } from "../models/user";

// Extend Express request type to include user
declare global {
  namespace Express {
    interface Request {
      user?: any;
    }
  }
}

export const auth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.header("Authorization");

    if (!authHeader) {
      console.error("Authorization header missing");
      return res.status(401).json({ message: "Authorization header missing" });
    }

    // Expecting format: "Bearer <token>"
    const token = authHeader.replace("Bearer ", "").trim();
    if (!token) {
      console.error("Token missing in Authorization header");
      return res.status(401).json({ message: "Token missing" });
    }

    let decoded: any;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET || "your-secret-key");
      console.log("Decoded token:", decoded);
    } catch (err) {
      console.error("Token verification failed:", err);
      return res.status(401).json({ message: "Invalid or expired token" });
    }

    const user = await User.findById(decoded.userId);
    if (!user) {
      console.error("User not found for token:", decoded.userId);
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user;
    console.log("Authenticated user:", user.email || user._id);
    next();
  } catch (error) {
    console.error("Unexpected auth middleware error:", error);
    return res.status(500).json({ message: "Internal server error in auth middleware" });
  }
};
