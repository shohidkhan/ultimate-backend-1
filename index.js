import express from "express";
import cors from "cors";
import dns from "dns";
import dotenv from "dotenv";
import dbConnect from "./config/db.js";
import userRouter from "./routes/user.route.js";
const PORT = process.env.PORT || 3000;
const app = express();

dotenv.config();

app.use(cors());
app.use(express.json());
dns.setServers(["0.0.0.0", "8.8.8.8"]);

app.use("/api", userRouter);

app.listen(PORT, () => {
  dbConnect();
  console.log("server running on this port " + PORT);
});
