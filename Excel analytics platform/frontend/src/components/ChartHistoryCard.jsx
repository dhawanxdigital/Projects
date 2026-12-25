import React from "react";

/* ==============================
   SAFE DATE FORMATTER
============================== */
const formatDate = (timestamp) => {
  if (!timestamp) return "Unknown";

  if (timestamp.seconds) {
    return new Date(timestamp.seconds * 1000).toLocaleString();
  }

  if (timestamp._seconds) {
    return new Date(timestamp._seconds * 1000).toLocaleString();
  }

  return new Date(timestamp).toLocaleString();
};

const ChartHistoryCard = ({ chart }) => {
  if (!chart) return null;

  return (
    <div className="bg-[#1f293a] p-4 rounded-lg shadow-md hover:shadow-cyan-400/40 transition text-white">
      <h2 className="text-lg font-bold text-cyan-400 mb-2 capitalize">
        {chart.chartType} Chart
      </h2>

      <p><strong>X-Axis:</strong> {chart.xAxis}</p>
      <p><strong>Y-Axis:</strong> {chart.yAxis}</p>

      <p>
        <strong>Columns:</strong>{" "}
        {Array.isArray(chart.selectedColumns)
          ? chart.selectedColumns.join(", ")
          : "N/A"}
      </p>

      <p className="text-sm text-gray-400 mt-2">
        Saved on: {formatDate(chart.createdAt)}
      </p>
    </div>
  );
};

export default ChartHistoryCard;