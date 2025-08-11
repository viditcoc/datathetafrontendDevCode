import React, { useEffect, useState } from "react";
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
import { colorPalette } from "@constants/color";
import useFilteredBatchData from "@hooks/useFilteredBatchData";
import UtilizationChart from "./UtilizationChart";

import SubHeader from "@superComponents/SubHeader";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
  ChartDataLabels
);

const TargetActual = ({
  fetchedData,
  selectedProductGroups,
  selectedReactors,
  selectedWeekGroups,
  selectedFrequency,
  selectedTimelineGroups,
}) => {
  const [actualOEE, setActualOEE] = useState(0);

  const data = useFilteredBatchData(
    fetchedData,
    selectedProductGroups,
    selectedReactors,
    selectedWeekGroups,
    selectedTimelineGroups
  );

  const productGroups = [...new Set(data.map((d) => d.productgroup))].sort();

  const groupColors = productGroups.reduce((acc, group, index) => {
    acc[group] = colorPalette[index % colorPalette.length];
    return acc;
  }, {});

  const parseYearWeek = (str) => {
    const [, wk, yr] = str.match(/(\d+)\s+Week,\s+(\d{4})/) || [];
    return { wk: +wk || 0, yr: +yr || 0 };
  };

  const weeks = React.useMemo(() => {
    const unique = [...new Set(data.map((d) => d.week))];
    // return unique
    return unique.sort((a, b) => {
      const A = parseYearWeek(a);
      const B = parseYearWeek(b);
      return B.yr - A.yr || B.wk - A.wk; // year desc, then week desc
    });
  }, [data]);

  // const datasets = productGroups.map((group) => ({
  //   label: `Product Group ${group}`,
  //   data: weeks.map((w) => {
  //     const matching = data.filter(
  //       (d) => d.week === w && d.productgroup === group
  //     );
  //     const total = matching.reduce((sum, d) => sum + parseFloat(d.oee) * 100, 0);
  //     return matching.length ? total / matching.length : 0;
  //   }),
  //   backgroundColor: groupColors[group],
  //   datalabels: {
  //     color: "#fff",
  //     anchor: "center",
  //     align: "center",

  //     display: (context) => {
  //       const value = context.dataset.data[context.dataIndex];
  //       return value >= 2;
  //     },

  //     formatter: (value) => `${value.toFixed(0)}%`,

  //     font: (context) => {
  //       const chart = context.chart;
  //       const yScale = chart.scales.y;
  //       const value = context.dataset.data[context.dataIndex];
  //       const barHeight =
  //         yScale.getPixelForValue(0) - yScale.getPixelForValue(value);

  //       return {
  //         size: Math.min(14, Math.max(10, barHeight / 4)),
  //         weight: "bold",
  //       };
  //     },
  //   },

  //   stack: "stack1",
  // }));

  // const chartData = {
  //   labels: weeks.map((w) => `${w}`),
  //   datasets,
  // };

  const targetOEE = 95;
  // const maxVal = Math.max(...datasets.flatMap(d => d.data)); // e.g. 1.7
  const maxVal = 200;

  useEffect(() => {
    if (!data || data.length == 0) return;
    // let batchData = [...data.flatMap((item) => item.data)];
    const valid = data.filter((d) => !isNaN(parseFloat(d.oee)));
    const avg =
      valid.reduce((acc, cur) => acc + parseFloat(cur.oee * 100 || 0), 0) /
      (valid.length || 1);

    setActualOEE(avg);
  }, [data]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    layout: {
      padding: {
        top: 0,
      },
    },
    plugins: {
      title: {
        display: true,
        text: " ",
        padding: {
          bottom: 0,
        },
      },
      datalabels: {
        display: true,
      },
      legend: false,
    },
    scales: {
      x: {
        stacked: true,
      },
      y: {
        stacked: true,
        beginAtZero: true,
        max: maxVal,
        ticks: {
          callback: (val) => `${val}%`,
        },
      },
    },
  };

  const minChartWidth = weeks.length * 80;

  return (
    <div className="h-full flex flex-col justify-none">
      <SubHeader
        title="Target vs Actual"
        isChangeEquipment={true}
        isRefresh={true}
      />

      <div className="flex justify-between items-start mb-4">
        <h1 className="text-2xl font-medium text-blue-900">
          OEE by Week and Product Group
        </h1>

        <div className="flex border border-blue-300 overflow-hidden text-lg font-medium w-1/2">
          <div className="p-2 px-5 text-blue-800 flex-1 text-right">
            Actual <br /> OEE
          </div>
          <div className="p-2 px-5 bg-indigo-100 text-blue-900 text-3xl flex-1 text-center whitespace-nowrap flex items-center">
            {actualOEE.toFixed(2)}%
          </div>
          <div className="p-2 px-5 bg-orange-900 text-white text-3xl flex-1 text-center whitespace-nowrap flex items-center">
            {targetOEE}%
          </div>
          <div className="p-2 px-5 text-orange-800 flex-1 text-left">
            Target <br /> OEE
          </div>
        </div>
      </div>

      {/* Chart */}

      <div className="flex gap-6 mb-2 px-2">
        {productGroups.map((group) => (
          <div key={group} className="flex items-center gap-2">
            <div
              className="w-4 h-4"
              style={{ backgroundColor: groupColors[group] || defaultColor }}
            />
            <span className="text-gray-700 font-medium text-sm">
              Product Group {group}
            </span>
          </div>
        ))}
      </div>

      <div
        className=" flex-1 self-stretch px-2"
        style={{ width: "calc(100vw - 350px)" }}
      >
        <UtilizationChart data={data} targetOEE={targetOEE} />

        {/* <div style={{ minWidth: `${minChartWidth}px`, height: "400px" }}>
          <Bar data={chartData} options={chartOptions} />
        </div> */}
      </div>
    </div>
  );
};

export default TargetActual;
