import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

export default function ChartView({ result }) {
  if (!result) return null;

  if (result.type === "text") {
    return <p>{result.summary}</p>;
  }

  return (
    <BarChart width={500} height={300} data={result.data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="value" />
    </BarChart>
  );
}