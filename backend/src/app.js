import express from "express";
import cors from "cors";
import weatherRoutes from "./routes/weatherRoutes.js";
import cityRoutes from "./routes/cityRoutes.js";
import { errorHandler } from "./middleware/errorMiddleware.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Weather Monitoring API with Open-Meteo is running...");
});

app.use("/api/weather", weatherRoutes);
app.use("/api/cities", cityRoutes);

app.use(errorHandler);

export default app;
