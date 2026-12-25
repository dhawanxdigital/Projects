import React, { useState, useEffect, useCallback } from "react";
import { Bar, Line, Pie } from "react-chartjs-2";
import { Chart as ChartJS, registerables } from "chart.js";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { toast } from "react-toastify";
import { auth } from "../firebase";
import { motion } from "framer-motion";
import ThreeDColumnChart from "../components/ThreeDColumnChart";
import ChartHistoryCard from "../components/ChartHistoryCard";

ChartJS.register(...registerables);

const API_URL = "http://localhost:5000/api";

const ChartHistory = () => {
  const [excelData, setExcelData] = useState([]);
  const [savedCharts, setSavedCharts] = useState([]);
  const [xAxis, setXAxis] = useState("");
  const [yAxis, setYAxis] = useState("");
  const [chartType, setChartType] = useState("bar");
  const [showChart, setShowChart] = useState(false);

  /* ================= TOKEN ================= */

  const getToken = async () => {
    const user = auth.currentUser;
    if (!user) return null;
    return await user.getIdToken(true); // force refresh
  };

  /* ================= FETCH EXCEL ================= */

  const fetchExcelData = useCallback(async () => {
    try {
      const token = await getToken();
      if (!token) return;

      const res = await fetch(`${API_URL}/excel/data`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const result = await res.json();

      if (res.ok && result.data?.length) {
        setExcelData(result.data);
      } else {
        setExcelData([]);
      }
    } catch {
      toast.error("Failed to fetch Excel data");
    }
  }, []);

  /* ================= FETCH HISTORY ================= */

  const fetchChartHistory = useCallback(async () => {
    try {
      const token = await getToken();
      if (!token) return;

      const res = await fetch(`${API_URL}/charts`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const result = await res.json();

      if (res.ok) {
        setSavedCharts(result.history || []);
      }
    } catch {
      toast.error("Failed to fetch chart history");
    }
  }, []);

  /* ================= AUTO LOAD ================= */

  useEffect(() => {
    fetchExcelData();
    fetchChartHistory();
  }, [fetchExcelData, fetchChartHistory]);

  /* ================= NUMERIC DETECTION ================= */

  const numericColumns =
    excelData.length > 0
      ? Object.keys(excelData[0]).filter(
          (key) => !isNaN(Number(excelData[0][key]))
        )
      : [];

  /* ================= CHART DATA ================= */

  const chartData = {
    labels: excelData.map((item) => item[xAxis]),
    datasets: [
      {
        label: yAxis,
        data: excelData.map((item) => Number(item[yAxis]) || 0),
        backgroundColor: "rgba(59,130,246,0.4)",
        borderColor: "#3b82f6",
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
  };

  /* ================= RENDER CHART ================= */

  const renderChart = () => {
    switch (chartType) {
      case "bar":
        return <Bar data={chartData} options={chartOptions} />;
      case "line":
        return <Line data={chartData} options={chartOptions} />;
      case "pie":
        return <Pie data={chartData} options={chartOptions} />;
      case "3d":
        return (
          <div className="h-[350px]">
            <ThreeDColumnChart
              data={excelData.map((item) => Number(item[yAxis]) || 0)}
            />
          </div>
        );
      default:
        return null;
    }
  };

  /* ================= GENERATE ================= */

  const handleGenerate = () => {
    if (!xAxis || !yAxis) {
      toast.warn("Please select X and Y axis");
      return;
    }
    setShowChart(true);
  };

  /* ================= SAVE ================= */

  const handleSaveToHistory = async () => {
    try {
      const token = await getToken();
      if (!token) return;

      const res = await fetch(`${API_URL}/charts/save`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          chartType,
          xAxis,
          yAxis,
          selectedColumns: [xAxis, yAxis],
        }),
      });

      if (res.ok) {
        toast.success("Chart saved successfully");
        fetchChartHistory();
      } else {
        toast.error("Failed to save chart");
      }
    } catch {
      toast.error("Error saving chart");
    }
  };

  /* ================= DOWNLOAD PNG ================= */

  const handleDownloadPNG = async () => {
    const element = document.getElementById("chartCanvas");
    if (!element) return;

    const canvas = await html2canvas(element);
    const link = document.createElement("a");
    link.download = "chart.png";
    link.href = canvas.toDataURL();
    link.click();
  };

  /* ================= DOWNLOAD PDF ================= */

  const handleDownloadPDF = async () => {
    const element = document.getElementById("chartCanvas");
    if (!element) return;

    const canvas = await html2canvas(element);
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("landscape");
    pdf.addImage(imgData, "PNG", 10, 10, 260, 140);
    pdf.save("chart.pdf");
  };

  /* ================= UI ================= */

  return (
    <div className="min-h-screen pt-24 px-6 pb-12 bg-gradient-to-br from-[#f8fafc] to-[#e2e8f0]">

      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold text-center mb-10"
      >
        Chart Analytics
      </motion.h1>

      {excelData.length > 0 ? (
        <>
          {/* Controls */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 max-w-6xl mx-auto">
            <select
              value={xAxis}
              onChange={(e) => {
                setXAxis(e.target.value);
                setShowChart(false);
              }}
              className="p-3 border rounded-md"
            >
              <option value="">Select X-Axis</option>
              {Object.keys(excelData[0]).map((key, i) => (
                <option key={i} value={key}>{key}</option>
              ))}
            </select>

            <select
              value={yAxis}
              onChange={(e) => {
                setYAxis(e.target.value);
                setShowChart(false);
              }}
              className="p-3 border rounded-md"
            >
              <option value="">Select Y-Axis</option>
              {numericColumns.map((key, i) => (
                <option key={i} value={key}>{key}</option>
              ))}
            </select>

            <select
              value={chartType}
              onChange={(e) => setChartType(e.target.value)}
              className="p-3 border rounded-md"
            >
              <option value="bar">Bar Chart</option>
              <option value="line">Line Chart</option>
              <option value="pie">Pie Chart</option>
              <option value="3d">3D Column Chart</option>
            </select>

            <button
              onClick={handleGenerate}
              className="bg-blue-600 text-white rounded-md"
            >
              Generate
            </button>
          </div>

          {showChart && (
            <>
              {/* Chart */}
              <div className="bg-white p-6 rounded-xl shadow-md max-w-4xl mx-auto">
                <div id="chartCanvas" className="w-full h-[350px]">
                  {renderChart()}
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-center gap-4 mt-6 flex-wrap">
                <button
                  onClick={handleDownloadPNG}
                  className="bg-indigo-600 text-white px-5 py-2 rounded-md"
                >
                  Download PNG
                </button>

                <button
                  onClick={handleDownloadPDF}
                  className="bg-purple-600 text-white px-5 py-2 rounded-md"
                >
                  Download PDF
                </button>

                <button
                  onClick={handleSaveToHistory}
                  className="bg-green-600 text-white px-5 py-2 rounded-md"
                >
                  Save to History
                </button>
              </div>
            </>
          )}
        </>
      ) : (
        <p className="text-center text-gray-500">
          Upload Excel file first to generate charts.
        </p>
      )}

      {/* Saved History */}
      <div className="mt-14 max-w-6xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6">
          Saved Chart History
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedCharts.length > 0 ? (
            savedCharts.map((chart) => (
              <ChartHistoryCard key={chart.id} chart={chart} />
            ))
          ) : (
            <p className="text-gray-500">No saved charts yet.</p>
          )}
        </div>
      </div>

    </div>
  );
};

export default ChartHistory;