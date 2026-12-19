
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.js";
import authMiddleware from "./middleware/auth.js";
import aiRoutes from "./routes/ai.js";
import User from "./models/User.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("InsightAI Backend is Running!");
});

// Health check API
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "InsightAI API is working",
  });
});

// Dashboard Stats API
app.get("/api/dashboard/stats",authMiddleware, (req, res) => {
  res.json({
    success: true,
    data: {
      totalRevenue: 52450,
      totalUsers: 2450,
      growthRate: 24.8,
    },
  });
});
app.use("/api/auth", authRoutes);
app.use("/api/ai", aiRoutes);
app.get("/api/auth/profile", authMiddleware, (req, res) => {
  res.json({
    success: true,
    message: "Protected route accessed successfully",
    userId: res.locals.userId,
  });
});

app.get("/api/users", authMiddleware, async (req, res) => {
  try {
    const search = (req.query.search as string) || "";
    const sort = (req.query.sort as string) || "newest";
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 5));
    const filter = (req.query.filter as string) || "all";

    const query: Record<string, any> = {};

    // Search by name or email
    if (search.trim()) {
      query.$or = [
        { name: { $regex: search.trim(), $options: "i" } },
        { email: { $regex: search.trim(), $options: "i" } },
      ];
    }

    // Registration date filter
    const now = new Date();
    const cutoff = new Date();

    if (filter === "7days") {
      cutoff.setDate(now.getDate() - 7);
    } else if (filter === "30days") {
      cutoff.setDate(now.getDate() - 30);
    } else if (filter === "year") {
      cutoff.setFullYear(now.getFullYear() - 1);
    }

    if (filter !== "all") {
      query.createdAt = { $gte: cutoff };
    }

    // Sorting
    let sortOption: Record<string, 1 | -1> = {
      createdAt: -1,
    };

    if (sort === "oldest") {
      sortOption = { createdAt: 1 };
    } else if (sort === "name") {
      sortOption = { name: 1 };
    }

    // Pagination
    const totalUsers = await User.countDocuments(query);

    const users = await User.find(query)
      .select("-password")
      .sort(sortOption)
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({
      success: true,
      users,
      pagination: {
        totalUsers,
        currentPage: page,
        totalPages: Math.ceil(totalUsers / limit),
        limit,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch users",
    });
  }
});

// Start server after database connection
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Backend running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
};

startServer()