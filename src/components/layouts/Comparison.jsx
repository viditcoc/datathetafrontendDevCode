import React, { useEffect, useState } from "react";
import ChartOptions from "@components/common/ChartOptions";
import SubHeader from "@superComponents/SubHeader";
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
import { useUIStore } from "@store/uiStore";
import useFilteredBatchData from "@hooks/useFilteredBatchData";
import RightComparisonFrame from "@pages/RightComparisonFrame";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
  ChartDataLabels
);

const Comparison = ({
  handleFilterChange,
  equipmentId,
  urlType,
  fetchedData,
  selectedProductGroups,
  selectedReactors,
  selectedWeekGroups,
  selectedFrequency,
  selectedTimelineGroups,
}) => {
  // const [data, setData] = useState([]);
  const [dynamicLabel, setDynamicLabel] = useState("OEE Comparison");
  const seletHeaderTab = useUIStore((state) => state.seletHeaderTab);
  const data = useFilteredBatchData(
    fetchedData,
    selectedProductGroups,
    selectedReactors,
    selectedWeekGroups,
    selectedTimelineGroups
  );
  useEffect(() => {
    if(seletHeaderTab == "comparison"){
    const staticProductFilter = ['A']
    const staticWeekFilter = [
      "01 Week, 2025",
      "02 Week, 2025",
      "03 Week, 2025",
      "04 Week, 2025",
      "05 Week, 2025",
      "06 Week, 2025"
  ];
    selectedProductGroups = staticProductFilter;
    selectedWeekGroups = staticWeekFilter;
    handleFilterChange("productGroup", staticProductFilter, 'comparison');
    handleFilterChange("weekGroup", staticWeekFilter, 'comparison');        
  }
  },[seletHeaderTab]);

   

   

  const uniqueProductGroups = Array.from(
    new Set(data.map((d) => d.productgroup))
  );
  const aggregatedData = data.reduce((acc, row) => {
    
    const week = row.week;
    const productGroup = row.productgroup;
    const hours = parseFloat(row.oee) || 0;
  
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
    backgroundColor: groupColors[group] || "#999",  // fallback if group not in map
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
  
  const allHours = [...productAData, ...productBData, ...productCData].filter(Number.isFinite);
const yMax = allHours.length ? Math.max(...allHours) + 10 : 100;



  // Chart.js options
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
        max:yMax,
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
    <div className="flex h-full">
      <div className="w-[calc(40%)]">
        <SubHeader
          title="Comparison"
          isChangeEquipment={false}
          isChangeLocation={0}
          isRefresh={false}
        />
        <div className="flex">
          <div className="w-full">
            <h2 className="text-lg font-semibold mb-4">Left Comparison</h2>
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
              <div className="w-full">
                <Bar data={chartData} options={options} height={400} />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <iframe
        src={
          urlType === "equipment"
            ? `/rightComparison?equipmentId=${equipmentId}`
            : `/rightComparison?locationId=${equipmentId}`
        }
        className="h-[calc(100vh-80px)]  overflow-x-auto p-0 flex-1"
        style={{ margin: "-24px -20px 0 0" }}
      ></iframe> */}
      <RightComparisonFrame />
    </div>
  );
};

export default Comparison;
