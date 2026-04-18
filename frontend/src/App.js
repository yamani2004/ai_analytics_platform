import { useState } from "react";
import axios from "axios";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer
} from "recharts";

export default function App() {
  const [file, setFile] = useState(null);
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append("file", file);

    await axios.post("http://localhost:5000/upload", formData);
    alert("File uploaded!");
  };

  const handleAsk = async () => {
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/query", {
        question,
      });
      console.log("FULL RESPONSE:", res);        // 👈 ADD THIS
      console.log("DATA ONLY:", res.data);       // 👈 ADD THIS
      setResult(res.data);
    } catch (err) {
        console.error("ERROR:", err);              // 👈 ADD THIS
      alert("Error fetching response");
    }
    setLoading(false);
  };

  const fixedData = result?.data?.map((item) => {
  const rawValue =
    item.value ?? item.sales ?? item.count ?? item.amount;

  return {
    name: item.name || item.product || item.category || "Unknown",
    value: isNaN(Number(rawValue)) ? 0 : Number(rawValue),
  };
});

console.log("FIXED DATA:", fixedData);

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 to-purple-100 p-6">
      
      {/* Header */}
      <h1 className="text-4xl font-bold text-center mb-8">
        🚀 AI Analytics Dashboard
      </h1>

      {/* Upload Card */}
      <div className="bg-white p-6 rounded-2xl shadow-lg mb-6 hover:shadow-xl transition">
        <h2 className="text-xl font-semibold mb-3">Upload Dataset</h2>
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="mb-3"
        />
        <br />
        <button
          onClick={handleUpload}
          className="bg-blue-500 text-white px-5 py-2 rounded-lg hover:bg-blue-600"
        >
          Upload
        </button>
      </div>

      {/* Query Card */}
      <div className="bg-white p-6 rounded-2xl shadow-lg mb-6 hover:shadow-xl transition">
        <h2 className="text-xl font-semibold mb-3">Ask AI</h2>
        <input
          type="text"
          placeholder="e.g. Show top products"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="w-full border p-3 rounded-lg mb-3"
        />
        <button
          onClick={handleAsk}
          className="bg-green-500 text-white px-5 py-2 rounded-lg hover:bg-green-600"
        >
          Ask
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <p className="text-center text-lg animate-pulse">⏳ Analyzing data...</p>
      )}

      {/* Results */}
      {/* Results */}
{result && result.type === "chart" && (
  <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
    <h2 className="text-xl font-semibold mb-4">📊 Results</h2>

    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={fixedData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="value" fill="#3b82f6" radius={[10, 10, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>

    <p className="mt-4 text-gray-700">{result.summary}</p>
  </div>
)}
    </div>
  );
}