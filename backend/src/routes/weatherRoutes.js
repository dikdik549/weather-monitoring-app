import express from "express";
import {
  getWeatherByCity,
  getWeatherHistory,
  deleteWeatherLog
} from "../controllers/weatherController.js";

const router = express.Router();

router.get("/current", getWeatherByCity);
router.get("/history", getWeatherHistory);
router.delete("/history/:id", deleteWeatherLog);

export default router;
