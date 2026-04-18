// // import dotenv from "dotenv";
// // dotenv.config(); // ✅ ensure env loads here too

// // import OpenAI from "openai";

// // if (!process.env.OPENAI_API_KEY) {
// //   throw new Error("❌ OPENAI_API_KEY is missing. Check your .env file.");
// // }

// // const client = new OpenAI({
// //   apiKey: process.env.OPENAI_API_KEY,
// // });




// // export const askAI = async (data, question) => {
// //     console.log("DATA SAMPLE:", data[0]);
// //   question = question.toLowerCase();

// //   if (question.includes("top") || question.includes("highest")) {
// //     const sorted = [...data].sort((a, b) => b.sales - a.sales);

// //     return {
// //       type: "chart",
// //       data: sorted.slice(0, 5).map(item => ({
// //         name: item.product,
// //         value: item.sales
// //       })),
// //       summary: "Top performing products based on sales."
// //     };
// //   }

// //   if (question.includes("category")) {
// //     const map = {};

// //     data.forEach(item => {
// //       map[item.category] = (map[item.category] || 0) + item.sales;
// //     });

// //     return {
// //       type: "chart",
// //       data: Object.keys(map).map(key => ({
// //         name: key,
// //         value: map[key]
// //       })),
// //       summary: "Sales grouped by category."
// //     };
// //   }

// //   return {
// //     type: "text",
// //     data: [],
// //     summary: "Basic analysis completed (AI disabled due to quota)."
// //   };
// // };


// import OpenAI from "openai";
// import dotenv from "dotenv";
// dotenv.config();

// const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// export const askAI = async (data, question) => {
//   // 1. Get column names to help the AI understand the schema
//   const columns = Object.keys(data[0] || {});

//   // 2. The Prompt: Teaching the AI to act as a Data Analyst
//   const prompt = `
//     You are a Data Analyst. Given a dataset with these columns: ${columns.join(", ")}.
//     The user asks: "${question}"
    
//     Respond ONLY with a JSON object in this format:
//     {
//       "operation": "top" | "trend" | "distribution" | "summary",
//       "targetColumn": "the column name to analyze",
//       "labelColumn": "the column name for labels",
//       "limit": number,
//       "explanation": "a short text summary"
//     }
//   `;

//   const response = await client.chat.completions.create({
//     model: "gpt-4o",
//     messages: [{ role: "user", content: prompt }],
//     response_format: { type: "json_object" }
//   });

//   const queryPlan = JSON.parse(response.choices[0].message.content);

//   // 3. Logic to process data based on the AI's "Query Plan"
//   let processedData = [];
  
//   if (queryPlan.operation === "top") {
//     processedData = [...data]
//       .sort((a, b) => Number(b[queryPlan.targetColumn]) - Number(a[queryPlan.targetColumn]))
//       .slice(0, queryPlan.limit || 5)
//       .map(item => ({
//         name: item[queryPlan.labelColumn],
//         value: Number(item[queryPlan.targetColumn])
//       }));
//   } 
//   // Add other operations (trend, distribution) here similarly
  
//   return {
//     type: "chart",
//     data: processedData,
//     summary: queryPlan.explanation
//   };
// };





// 1. ADD THIS LINE AT THE VERY TOP
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

export const askAI = async (data, question) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("Missing GEMINI_API_KEY");

  const ai = new GoogleGenAI({ apiKey });

  const columns = Object.keys(data[0] || {});

  // ✅ Stronger prompt (forces correct logic)
  const prompt = `
You are a data analysis assistant.

Dataset columns: ${columns.join(", ")}

User question: "${question}"

IMPORTANT RULES:
- If question involves categories, totals, grouping → use "groupBy"
- For groupBy → aggregation MUST be "sum"

Return ONLY JSON:

{
  "operation": "top | groupBy",
  "targetColumn": "column_name",
  "labelColumn": "column_name",
  "groupBy": "column_name (if grouping)",
  "aggregation": "sum (if grouping)",
  "limit": 5,
  "explanation": "short explanation"
}
`;

  // ✅ Models fallback
  const MODELS = [
    "gemini-2.5-flash",
    "gemini-2.0-flash",
    "gemini-flash-latest"
  ];

  const MAX_RETRIES = 3;
  let response = null;

  try {
    // 🔥 Retry + fallback
    for (const modelName of MODELS) {
      for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
        try {
          const timeout = new Promise((_, reject) =>
            setTimeout(() => reject(new Error("Timeout")), 5000)
          );

          const aiCall = ai.models.generateContent({
            model: modelName,
            contents: prompt,
          });

          response = await Promise.race([aiCall, timeout]);

          console.log(`✅ Success with ${modelName}`);
          break;
        } catch (err) {
          console.log(`❌ ${modelName} failed (attempt ${attempt})`);

          if ((err.status === 503 || err.message === "Timeout") && attempt < MAX_RETRIES) {
            await new Promise(res => setTimeout(res, 1000 * attempt));
            continue;
          } else {
            break;
          }
        }
      }
      if (response) break;
    }

    if (!response) throw new Error("All AI models failed");

    const text = response.text;

    // ✅ Extract JSON
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      console.error("Raw AI:", text);
      throw new Error("No JSON found");
    }

    let plan = JSON.parse(jsonMatch[0]);

    console.log("🧠 AI PLAN:", plan);

    // 🔥 RULE-BASED OVERRIDE (VERY IMPORTANT)
    // 🔥 RULE-BASED OVERRIDE (VERY IMPORTANT)
const q = question.toLowerCase();

// ✅ Force grouping when needed
if (
  q.includes("category") ||
  q.includes("group") ||
  q.includes("total") ||
  q.includes("sum")
) {
  plan.operation = "groupBy";
  plan.groupBy = plan.groupBy || "Category";
  plan.targetColumn = plan.targetColumn || "Sales";
}

// ✅ 🔥 FIX: FORCE SORT ORDER (CRITICAL)
if (
  q.includes("lowest") ||
  q.includes("bottom") ||
  q.includes("least") ||
  q.includes("smallest")
) {
  plan.sortOrder = "asc";
} else {
  plan.sortOrder = "desc";
}

// 🔥 LIMIT FIX (CRITICAL)
if (
  q.includes("least") ||
  q.includes("lowest") ||
  q.includes("highest") ||
  q.includes("most") ||
  q.includes("best") ||
  q.includes("worst")
) {
  plan.limit = 1;
}

// ✅ Validate columns
if (!columns.includes(plan.targetColumn)) {
  throw new Error("Invalid target column");
}

let processedData = [];

// 🔥 GROUP BY LOGIC
if (plan.operation === "groupBy") {
  const grouped = {};

  data.forEach(item => {
    const key = item[plan.groupBy];
    const value = Number(item[plan.targetColumn]) || 0;

    grouped[key] = (grouped[key] || 0) + value;
  });

  processedData = Object.entries(grouped)
    .map(([key, value]) => ({
      name: key,
      value
    }))
    .sort((a, b) => {
      if (plan.sortOrder === "asc") {
        return a.value - b.value;
      } else {
        return b.value - a.value;
      }
    })
    .slice(0, plan.limit || 5);

} else {
  // 🔥 NORMAL TOP/BOTTOM LOGIC
  processedData = [...data]
    .filter(item => !isNaN(Number(item[plan.targetColumn])))
    .sort((a, b) => {
      if (plan.sortOrder === "asc") {
        return Number(a[plan.targetColumn]) - Number(b[plan.targetColumn]);
      } else {
        return Number(b[plan.targetColumn]) - Number(a[plan.targetColumn]);
      }
    })
    .slice(0, plan.limit || 5)
    .map(item => ({
      name: String(item[plan.labelColumn]),
      value: Number(item[plan.targetColumn])
    }));
}

    console.log("FINAL DATA:", processedData);

    return {
      type: "chart",
      data: processedData,
      summary: plan.explanation || "Analysis generated",
    };

  } catch (error) {
    console.error("AI ERROR:", error);

    // 🔥 HARD FALLBACK (no AI)
    const fallbackData = [...data]
      .sort((a, b) => Number(b[columns[1]]) - Number(a[columns[1]]))
      .slice(0, 5)
      .map(item => ({
        name: String(item[columns[0]]),
        value: Number(item[columns[1]])
      }));

    return {
      type: "chart",
      data: fallbackData,
      summary: "Fallback result (AI unavailable)",
    };
  }
};