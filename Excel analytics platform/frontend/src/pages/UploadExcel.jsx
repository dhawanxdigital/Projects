import React, { useState } from "react";
import { toast } from "react-toastify";
import { auth } from "../firebase";
import { motion } from "framer-motion";

const UploadExcel = () => {
  const [file, setFile] = useState(null);
  const [parsedData, setParsedData] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      toast.error("Please select an Excel file!");
      return;
    }

    try {
      setLoading(true);
      const user = auth.currentUser;

      if (!user) {
        toast.error("User not authenticated. Please login again.");
        return;
      }

      const token = await user.getIdToken();

      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("http://localhost:5000/api/excel/upload", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Excel uploaded successfully!");
        setParsedData(data.data || []);
      } else {
        toast.error(data.message || "Upload failed");
      }

    } catch (error) {
      toast.error("An error occurred while uploading.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 px-6 pb-10 bg-gradient-to-br from-[#f8fafc] to-[#e2e8f0]">

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-3xl font-bold mb-10 text-center text-[#0f172a]"
      >
        Upload Excel File
      </motion.h1>

      {/* Upload Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: [0, -5, 0] }}
        transition={{
          duration: 2,
          ease: "easeInOut",
          repeat: Infinity
        }}
        className="bg-white max-w-md mx-auto p-6 rounded-xl shadow-md border border-gray-200"
      >
        <form onSubmit={handleUpload} className="flex flex-col items-center space-y-4">

          <input
            type="file"
            accept=".xlsx, .xls"
            onChange={handleFileChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-600"
          />

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={loading}
            className="bg-[#2563eb] text-white font-semibold px-6 py-2 rounded-md hover:bg-[#1d4ed8] hover:shadow-md transition disabled:opacity-50"
          >
            {loading ? "Uploading..." : "Upload & Preview"}
          </motion.button>

        </form>
      </motion.div>

      {/* Table Preview */}
      {Array.isArray(parsedData) && parsedData.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mt-12 overflow-x-auto"
        >
          <table className="min-w-full bg-white rounded-lg overflow-hidden shadow border border-gray-200">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                {Object.keys(parsedData[0]).map((key, idx) => (
                  <th key={idx} className="py-2 px-4 text-sm text-left">
                    {key}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {parsedData.map((row, idx) => (
                <tr key={idx} className="border-b hover:bg-gray-50">
                  {Object.values(row).map((val, i) => (
                    <td key={i} className="py-2 px-4 text-sm text-gray-700">
                      {val}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      )}

    </div>
  );
};

export default UploadExcel;