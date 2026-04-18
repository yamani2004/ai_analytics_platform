// import express from "express";
// import multer from "multer";
// import csv from "csv-parser";
// import fs from "fs";

// const router = express.Router();
// const upload = multer({ dest: "uploads/" });

// // let dataset = [];
// // export { dataset };

// // router.post("/", upload.single("file"), (req, res) => {
// //   console.log("📂 FILE RECEIVED:", req.file);

// //   dataset.length = 0;

// //   if (!req.file) {
// //     console.log("❌ No file received");
// //     return res.status(400).json({ error: "No file uploaded" });
// //   }

// //   fs.createReadStream(req.file.path)
// //     .pipe(csv())
// //     .on("data", (row) => {
// //       console.log("ROW:", row);
// //       dataset.push(row);
// //     })
// //     .on("end", () => {
// //       console.log("✅ CSV LOADED:", dataset.length);
// //       console.log("🧪 SAMPLE:", dataset[0]);

// //       res.json({
// //         message: "File uploaded",
// //         rows: dataset.length
// //       });
// //     })
// //     .on("error", (err) => {
// //       console.error("❌ CSV ERROR:", err);
// //       res.status(500).json({ error: "CSV parsing failed" });
// //     });
// // });

// // export default router;

// // Change this at the top of the file
// // let dataset = []; <-- REMOVE THIS


import express from "express";
import multer from "multer";
import csv from "csv-parser";
import fs from "fs";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// This is what other files will now import
export const sessions = {}; 

router.post("/", upload.single("file"), (req, res) => {
  const sessionId = req.headers['session-id'] || 'default'; 
  const tempDataset = [];

  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on("data", (row) => {
      // Logic to sanitize numbers
      const cleanRow = {};
      for (let key in row) {
        const val = row[key].trim();
        cleanRow[key] = isNaN(val) || val === "" ? val : Number(val);
      }
      tempDataset.push(cleanRow);
    })
    .on("end", () => {
      sessions[sessionId] = tempDataset; 
      console.log(`✅ CSV LOADED for session: ${sessionId}`);
      res.json({ message: "File uploaded", rows: tempDataset.length });
    })
    .on("error", (err) => {
      res.status(500).json({ error: "CSV parsing failed" });
    });
});

export default router;
