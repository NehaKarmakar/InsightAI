
import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const authenticateUser = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Token is required",
    });
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
  return res.status(401).json({
    success: false,
    message: "Token is missing",
  });
}

  try {
    const tokenData = jwt.verify(
      token,
      process.env.JWT_SECRET as string
    );

    if (
      typeof tokenData === "string" ||
      typeof tokenData.userId !== "string"
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid token payload",
      });
    }

    res.locals.userId = tokenData.userId;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

export default authenticateUser;
