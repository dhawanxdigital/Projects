import React, { useState, useEffect, useCallback } from "react";
import { toast } from "react-toastify";
import { auth } from "../firebase";
import { motion } from "framer-motion";

const API_URL = "http://localhost:5000/api";

const SalesInsights = () => {
  const [insights, setInsights] = useState([]);
  const [reportType, setReportType] = useState("");
  const [loading, setLoading] = useState(true);

  const getToken = async () => {
    const user = auth.currentUser;
    if (!user) return null;
    return await user.getIdToken();
  };

  const fetchInsights = useCallback(async () => {
    try {
      const token = await getToken();
      if (!token) return;

      const response = await fetch(`${API_URL}/excel/data`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const result = await response.json();
      const rawData = result.data || [];

      if (!rawData.length) {
        setInsights([]);
        return;
      }

      const columns = Object.keys(rawData[0]);

      /* ===============================
         🔥 DETECTION LOGIC
      =============================== */

      // 🟢 GST REPORT
      if (columns.includes("Invoice No") && columns.includes("GST Amount")) {
        setReportType("GST Report");

        const gstInsights = rawData.map((item, index) => {
          const finalAmount = Number(item["Final Amount"] || 0);

          let level = "Normal";
          if (finalAmount > 100000) level = "High Revenue";
          else if (finalAmount < 30000) level = "Low Revenue";

          return {
            id: item["Invoice No"] || index + 1,
            col1: item["Total Amount"],
            col2: item["GST Amount"],
            col3: item["Final Amount"],
            performance: level,
          };
        });

        setInsights(gstInsights);
      }

      // 🔵 STUDENT REPORT
      else if (columns.includes("Marks")) {
        setReportType("Student Report");

        const studentInsights = rawData.map((item, index) => {
          const marks = Number(item["Marks"] || 0);

          let grade = "Average";
          if (marks >= 85) grade = "Excellent";
          else if (marks < 40) grade = "Fail";

          return {
            id: item["Roll No"] || index + 1,
            col1: item["Department"] || "-",
            col2: marks,
            col3: item["Attendance"] || "-",
            performance: grade,
          };
        });

        setInsights(studentInsights);
      }

      // 🟣 EMPLOYEE REPORT
      else if (columns.includes("Work Hours")) {
        setReportType("Employee Report");

        const employeeInsights = rawData.map((item, index) => {
          const hours = Number(item["Work Hours"] || 0);
          const quality = Number(item["Work Quality (%)"] || 0);

          let level = "Average";
          if (quality > 80 && hours > 40) level = "High";
          else if (quality < 50) level = "Low";

          return {
            id: item["Employee ID"] || index + 1,
            col1: hours,
            col2: quality,
            col3: "-",
            performance: level,
          };
        });

        setInsights(employeeInsights);
      }

      // 🟡 GENERIC NUMERIC REPORT
      else {
        setReportType("Generic Data Report");

        const numericColumns = columns.filter(
          (key) => !isNaN(Number(rawData[0][key]))
        );

        const genericInsights = rawData.map((item, index) => ({
          id: index + 1,
          col1: numericColumns[0]
            ? item[numericColumns[0]]
            : "-",
          col2: numericColumns[1]
            ? item[numericColumns[1]]
            : "-",
          col3: numericColumns[2]
            ? item[numericColumns[2]]
            : "-",
          performance: "Analyzed",
        }));

        setInsights(genericInsights);
      }
    } catch (error) {
      toast.error("Failed to fetch insights!");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchInsights();
  }, [fetchInsights]);

  if (loading) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        Loading Insights...
      </div>
    );
  }

  if (insights.length === 0) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        No insights available.
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 px-6 pb-10 bg-gradient-to-br from-[#f8fafc] to-[#e2e8f0]">
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-3xl font-bold text-center mb-8"
      >
        {reportType}
      </motion.h2>

      <div className="overflow-x-auto max-w-5xl mx-auto">
        <table className="min-w-full bg-white shadow-md rounded-lg border">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Column 1</th>
              <th className="px-4 py-3">Column 2</th>
              <th className="px-4 py-3">Column 3</th>
              <th className="px-4 py-3">Result</th>
            </tr>
          </thead>

          <tbody>
            {insights.map((item, index) => (
              <tr key={index} className="border-b hover:bg-gray-50">
                <td className="px-4 py-2">{item.id}</td>
                <td className="px-4 py-2">{item.col1}</td>
                <td className="px-4 py-2">{item.col2}</td>
                <td className="px-4 py-2">{item.col3}</td>
                <td className="px-4 py-2 font-semibold">
                  {item.performance}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SalesInsights;