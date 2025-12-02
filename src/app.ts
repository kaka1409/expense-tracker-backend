import dotenv from "dotenv";
dotenv.config();
import express from "express";
import { Request, Response, NextFunction } from 'express';

import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger";

import authRoutes from './routes/auth';
import categoryRoutes from './routes/category';
import expenseRoutes from './routes/expense';
import userRoutes from './routes/user';

const app = express();

// Global error handling middleware
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Server error' });
});

// CORS configuration
app.use(cors({
  origin: ['http://localhost:5000', 'http://localhost:3000'], 
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true 
}));

app.use(express.json());

// Swagger setup
app.use("/swagger", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Health check route
app.get("/api/health", (req: Request, res: Response) => {
  res.json({ status: "OK", message: "Backend is running 🚀" });
});

// routes
const apiPrefix = '/api/v1';
app.use(`${apiPrefix}/auth`, authRoutes);
app.use(`${apiPrefix}/category`, categoryRoutes);
app.use(`${apiPrefix}/expense`, expenseRoutes);
app.use(`${apiPrefix}/user`, userRoutes);

export default app;
