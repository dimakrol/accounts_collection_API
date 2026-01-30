import express, { Request, Response, NextFunction } from "express";
import accountRoutes from "./routes/accountRoutes";

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/accounts", accountRoutes);

// Health check endpoint
app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({ status: "ok" });
});

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: "Route not found",
  });
});

// Global error handler
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error("Error:", err.message);
  res.status(500).json({
    success: false,
    error: "Internal server error",
  });
});

export default app;
