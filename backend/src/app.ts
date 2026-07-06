import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import healthRoutes from "./routes/health.routes";
import problemRoutes from "./routes/problem.routes";
import reviewRoutes from "./routes/review.routes";
import { errorMiddleware } from "./errors/errorMiddleware";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/health", healthRoutes);
app.use("/problems", problemRoutes);
app.use("/reviews", reviewRoutes);

app.use(errorMiddleware);

export default app;
