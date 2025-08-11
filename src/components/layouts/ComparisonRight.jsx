import React, { useEffect, useState } from "react";
import ChartOptions from "@components/common/ChartOptions";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";
import { Bar } from "react-chartjs-2";
import useFilteredBatchData from "@hooks/useFilteredBatchData";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
  ChartDataLabels
);

const ComparisonRight = ({
  equipmentId,
  fetchedData,
  selectedProductGroups,
  selectedReactors,
  selectedWeekGroups,
  selectedFrequency,
  selectedTimelineGroups,
}) => {
   

  const data = useFilteredBatchData(
    fetchedData,
    selectedProductGroups,
    selectedReactors,
    selectedWeekGroups,
    selectedTimelineGroups
  );  
  const uniqueProductGroups = Array.from(
    new Set(data.map((d) => d.productgroup))
  );
  const aggregatedData = data.reduce((acc, row) => {
    const week = row.week;
    const productGroup = row.productgroup;
    const hours = parseFloat(row.activehours) || 0;

    if (!acc[week]) acc[week] = {};
    acc[week][productGroup] = (acc[week][productGroup] || 0) + hours;

    return acc;
  }, {});

  // Extract weeks and sort them numerically
  const weeks = Object.keys(aggregatedData).sort((a, b) => {
    const weekA = parseInt(a.split(" ")[0], 10); // Extract week number, e.g., "23" from "23 Week, 2024"
    const weekB = parseInt(b.split(" ")[0], 10);
    return weekA - weekB;
  });

  // Prepare data for each product group
  const productAData = weeks.map((week) => aggregatedData[week].A ?? null);
  const productBData = weeks.map((week) => aggregatedData[week].B ?? null);
  const productCData = weeks.map((week) => aggregatedData[week].C ?? null);

  const groupColors = {
    A: "#00008B",
    B: "#4169E1",
    C: "#B0C4DE",
  };

  const datasets = uniqueProductGroups.map((group, index) => ({
    label: `Product ${group}`,
    data: weeks.map((week) => aggregatedData[week]?.[group] ?? null),
    backgroundColor: groupColors[group] || "#999", // fallback if group not in map
    borderColor: groupColors[group] || "#999",
    borderWidth: 1,
    barPercentage: 0.95,
    categoryPercentage: 0.6,
  }));

  // Chart.js data configuration
  const chartData = {
    labels: weeks.map((week) => `Week ${week.split(" ")[0]}`),
    datasets,
  };

  const allHours = [...productAData, ...productBData, ...productCData].filter(
    Number.isFinite
  );
  const yMax = allHours.length ? Math.max(...allHours) + 10 : 100;

  const options = {
    responsive: true,
    maintainAspectRatio: false, // Allow the chart to stretch without maintaining aspect ratio
    plugins: {
      datalabels: {
        display: false,
      },
      legend: {
        position: "top",
      },
      title: {
        display: false,
      },
    },
    scales: {
      x: {
        title: {
          display: false,
          text: "Week No.",
        },
        ticks: {
          autoSkip: false, // Show all week labels
          maxRotation: 45, // Rotate labels for better readability
          minRotation: 45,
        },
      },
      y: {
        title: {
          display: false,
          text: "Total Active Hours",
        },
        beginAtZero: true,
        max: yMax,
        ticks: {
          stepSize: 10, // Adjust step size for hours
        },
      },
    },
    layout: {
      padding: 20,
    },
    barPercentage: 2,
    categoryPercentage: 5.6,
  };

  return (
    <>
      <div className="mb-4 flex justify-between border-b border-blue-700 py-3">
        <h1 className="text-3xl font-semibold flex items-center gap-5 text-blue-900 justify-between  opacity-0">
          Reactor Comparison
        </h1>
        <div className="flex gap-3"></div>
      </div>
      <div className="flex px-4">
        {/* Left Panel */}
        <div className="w-full">
          <h2 className="text-lg font-semibold mb-4">Right Comparison</h2>
          <div className="bg-white p-3 rounded shadow">
            <h3 className="text-xl font-bold mb-2">
              OEE:{" "}
              {(
                (data.reduce((sum, d) => sum + d.oee, 0) / data.length || 0) *
                100
              ).toFixed(2)}
              %
            </h3>
            <h4 className="text-md font-semibold mb-2">OEE by Week</h4>
            <div className="w-full h-[400px] ">
              <Bar data={chartData} options={options} height={400} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ComparisonRight;
