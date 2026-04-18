import React, { useState } from "react";
import { askQuery } from "../api";

export default function QueryBox({ setResult }) {
  const [question, setQuestion] = useState("");

  const handleAsk = async () => {
    const res = await askQuery(question);
    setResult(res.data);
  };

  return (
    <>
      <input
        placeholder="Ask your question..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />
      <button onClick={handleAsk}>Ask</button>
    </>
  );
}