import React from "react";
import { Download } from "lucide-react";

const ExportCSVButton = ({ data, headers, filenamePrefix = "export" }) => {
  const handleExport = () => {
    if (!Array.isArray(data) || data.length === 0) return;

    const csvRows = data.map((row) =>
      headers
        .map((key) => {
          const value = row[key];
          if (typeof value === "string" && value.includes(",")) {
            return `"${value}"`; // quote if contains comma
          }
          return value ?? "";
        })
        .join(",")
    );

    const csv = [headers.join(","), ...csvRows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });

    const now = new Date();
    const pad = (n) => n.toString().padStart(2, "0");
    const timestamp = `${now.getFullYear()}_${pad(now.getMonth() + 1)}_${pad(
      now.getDate()
    )}_${pad(now.getHours())}_${pad(now.getMinutes())}`;
    const filename = `${filenamePrefix}_${timestamp}.csv`;

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <button
      onClick={handleExport}
      className="flex items-center space-x-1 bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
    >
      <Download size={20} />
      <span>Export CSV</span>
    </button>
  );
};

export default ExportCSVButton;
