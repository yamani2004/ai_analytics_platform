import dotenv from "dotenv";

// 🔥 FORCE PATH (this fixes 99% Windows issues)
dotenv.config({ path: "./.env" });

console.log("API KEY:", process.env.GEMINI_API_KEY);

import express from "express";
import cors from "cors";

import uploadRoute from "./routes/upload.js";
import queryRoute from "./routes/query.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/upload", uploadRoute);
app.use("/query", queryRoute);

app.listen(process.env.PORT || 5000, () => {
  console.log("Server running on port", process.env.PORT);
});