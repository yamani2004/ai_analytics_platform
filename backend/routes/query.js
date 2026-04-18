// import express from "express";
// import { dataset } from "./upload.js";
// import { askAI } from "../utils/ai.js";

// const router = express.Router();

// router.post("/", async (req, res) => {
//   const { question } = req.body;

//   try {
//     console.log("DATA BEFORE AI:", dataset);

//     if (!dataset || dataset.length === 0) {
//       return res.status(400).json({ error: "No data available. Upload CSV first." });
//     }

//     const result = await askAI(dataset, question);
//     res.json(result);
//   } catch (err) {
//     console.error("QUERY ERROR:", err);
//     res.status(500).json({ error: "AI processing failed" });
//   }
// });

// export default router;


import express from "express";
// Change this line 👇
import { sessions } from "./upload.js"; 
import { askAI } from "../utils/ai.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { question } = req.body;
  const sessionId = req.headers['session-id'] || 'default';

  try {
    // Get the data specific to this session 👇
    const userDataset = sessions[sessionId];

    if (!userDataset || userDataset.length === 0) {
      return res.status(400).json({ error: "No data available. Upload CSV first." });
    }

    const result = await askAI(userDataset, question);
    res.json(result);
  } catch (err) {
    console.error("QUERY ERROR:", err);
    res.status(500).json({ error: "AI processing failed" });
  }
});

export default router;