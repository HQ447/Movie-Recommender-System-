import express from "express";
import { login, register } from "../controllers/authController.js";
import {
  addMovie,
  rateMovie,
  getMovies,
} from "../controllers/movieController.js";

import { getRecommendations } from "../controllers/recommendationController.js";
import jwt from "jsonwebtoken";

const router = express.Router();

const authenticate = (req, res, next) => {
  const token = req.header("Authorization")?.replace("Bearer ", "");
  if (!token) return res.status(401).json({ error: "Access denied" });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: "Invalid token" });
  }
};

router.post("/register", register);
router.post("/login", login);
router.post("/movies", authenticate, addMovie);
router.post("/ratings", authenticate, rateMovie);
router.get("/movies", authenticate, getMovies);
router.get("/recommendations", authenticate, getRecommendations);

export default router;
