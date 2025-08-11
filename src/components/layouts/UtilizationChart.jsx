import React, { useEffect } from "react";
import { Bar } from "react-chartjs-2";
import { colorPalette } from "@constants/color";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const UtilizationChart = ({ data , targetOEE}) => {
  const productGroups = [...new Set(data.map((row) => row.productgroup))].sort();


  const aggregatedData = {};
  const countMap = {};

  data.forEach((row) => {
    const { week, productgroup, oee } = row;
    const value = parseFloat(oee) || 0;
    if (!aggregatedData[week]) aggregatedData[week] = {};
    if (!countMap[week]) countMap[week] = {};

    if (!aggregatedData[week][productgroup]) {
      aggregatedData[week][productgroup] = 0;
      countMap[week][productgroup] = 0;
    }

    aggregatedData[week][productgroup] += value;
    countMap[week][productgroup] += 1;
  });

  const weeks = Object.keys(aggregatedData).sort((a, b) => {
    const [wa, ya] = a.match(/(\d+)\s+Week,?\s+(\d{4})/).slice(1).map(Number);
    const [wb, yb] = b.match(/(\d+)\s+Week,?\s+(\d{4})/).slice(1).map(Number);
    return yb - ya || wb - wa;
  });

  useEffect(()=>{
    console.log("xx data",countMap)
  },[countMap])

  const datasets = productGroups.map((group, i) => ({
    label: `Product ${group}`,
    data: weeks.map((week) => {
      const sum = aggregatedData[week]?.[group] ?? 0;
      const count = countMap[week]?.[group] ?? 0;
      return count ; 
    }),
    backgroundColor: colorPalette[i % colorPalette.length],
    barPercentage: 0.95,
    categoryPercentage: 0.6,
  }));

  const allValues = datasets.flatMap((d) => d.data.filter((v) => v !== null));
   
  const computedMax = Math.max(...allValues);   
  console.log("computedMax",computedMax)
  const maxY = computedMax+1;
  const stepSize = 1;

  const chartData = {
    labels: weeks,
    datasets,
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      datalabels: { display: false },
      legend: {
        labels: {
          usePointStyle: true,
          pointStyle: "rect",
          boxWidth: 20,
          boxHeight: 20,
        },
        position: "top",
      },
    },
    scales: {
      x: {
        ticks: {
          autoSkip: false,
          maxRotation: 45,
          minRotation: 45,
        },
      },
      y: {
        beginAtZero: true,
        max: maxY,
        ticks: {
          stepSize,
          callback: (val) => `${val}`,
        },
      },
    },
    layout: {
      padding: 20,
    },
  };

  const minChartWidth = weeks.length * 60;

  return (
    <div className="mt-4">
      <div style={{ width: "calc(100vw - 350px)", overflowX: "auto", maxHeight: "500px" }}>
        <div style={{ minWidth: `${minChartWidth}px`, height: "400px" }}>
          <Bar data={chartData} options={options} />
        </div>
      </div>
    </div>
  );
};

export default UtilizationChart;
