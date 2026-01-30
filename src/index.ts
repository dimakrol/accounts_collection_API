import dotenv from "dotenv";
import app from "./app";
import { connectToDatabase, closeDatabaseConnection } from "./database/connection";

dotenv.config();

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017";
const DB_NAME = process.env.DB_NAME || "accounts_collection";

const startServer = async (): Promise<void> => {
  try {
    await connectToDatabase(MONGODB_URI, DB_NAME);

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

// Graceful shutdown
const shutdown = async (): Promise<void> => {
  console.log("\nShutting down gracefully...");
  await closeDatabaseConnection();
  process.exit(0);
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

void startServer();
