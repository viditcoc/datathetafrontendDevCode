import React, { useState, useEffect, useMemo } from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Info, RefreshCw } from 'lucide-react';
import SubHeader from "@superComponents/SubHeader";
import ChartDataLabels from 'chartjs-plugin-datalabels';
ChartJS.register(ArcElement, Tooltip, Legend);
ChartJS.register(ChartDataLabels);

const WhatIfAnalysis = () => {
  
  const [actualSpeed, setActualSpeed] = useState(1329);
  const [oee, setOee] = useState(62);
  const [hours, setHours] = useState(128);
  const [leveragedOpportunity, setLeveragedOpportunity] = useState(860.18);
  const [missedOpportunity, setMissedOpportunity] = useState(527.21);

  useEffect(() => {
    const leveraged = actualSpeed * (oee / 100) * hours;
    const missed = actualSpeed * (1 - oee / 100) * hours;
    setLeveragedOpportunity(leveraged);
    setMissedOpportunity(missed);
    

  }, [actualSpeed, oee, hours]);

  const total = leveragedOpportunity + missedOpportunity;
  const leveragedPercent = Math.round((leveragedOpportunity / total) * 100);
  const missedPercent = 100 - leveragedPercent;

  const chartData = useMemo(
    () => ({
      labels: ['Leveraged Opportunity', 'Missed Opportunity'],
      datasets: [
        {
          data: [leveragedOpportunity, missedOpportunity],
          backgroundColor: ['#1E40AF', '#7C2D12'],
          borderWidth: 0,
        },
      ],
    }),
    [leveragedOpportunity, missedOpportunity]
  );

  const chartOptions = useMemo(
    () => ({
      cutout: '70%',
      layout: {
        padding: {
          top: 50,
          bottom: 20,
        },
      },
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            padding: 50,
            boxWidth: 12,
            font: {
              size: 12,
            },
          },
        },
        tooltip: {
          enabled: false,
        },
        datalabels: {
          color: '#000',
          offset: 20,
          clip: false,
          font: {
            weight: 'bold',
            size: 14,
          },
          formatter: (value, context) => {
            const total = context.chart.data.datasets[0].data.reduce((a, b) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(0);
  
            const formatCompact = (num) => {
              if (num >= 1_000_000_000) return (num / 1_000_000_000).toFixed(1) + 'B';
              if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + 'M';
              if (num >= 1_000) return (num / 1_000).toFixed(1) + 'K';
              return num.toFixed(2);
            };
  
            const amount = `${formatCompact(value)}`;
            return `${percentage}%\n${amount}`;
          },
          anchor: 'right',
          align: 'end',
        },
      },
      responsive: true,
      maintainAspectRatio: false,
    }),
    []
  );
  
  return (
    <div className="">
         <SubHeader 
        title="What-if Analysis"
        isChangeEquipment={false}
        isRefresh={true}
        />

   
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr_1.5fr] gap-6">
        {/* Left Column: Sliders */}
        <div className="space-y-4">
          {/* Actual Speed Slider */}
          <div className="bg-indigo-100 p-4 rounded-lg">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-sm font-medium text-gray-700">Actual Spend / Hr</span>
              <Info className="w-4 h-4 text-gray-400 hidden" />
            </div>
            <div className="relative mb-3">
              <input
                type="range"
                min={500}
                max={2000}
                step={1}
                value={actualSpeed}
                onInput={(e) => setActualSpeed(Number(e.target.value))}
                className="w-full h-1 bg-blue-800/20 rounded-lg appearance-none cursor-pointer slider"
                aria-label="Actual Spend / Hr"
                aria-valuenow={actualSpeed}
                aria-valuemin={500}
                aria-valuemax={2000}
              />
            </div>
            <div className="bg-white p-3 ">
              <div className="text-xl font-medium text-gray-800">
                 {actualSpeed}
              </div>
            </div>
          </div>
          {/* OEE Slider */}
          <div className="bg-indigo-100 p-4 rounded-lg">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-sm font-medium text-gray-700">OEE %</span>
              <Info className="w-4 h-4 text-gray-400 hidden" />
            </div>
            <div className="relative mb-3">
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={oee}
                onInput={(e) => setOee(Number(e.target.value))}
                className="w-full h-1 bg-blue-800/20 rounded-lg appearance-none cursor-pointer slider"
                aria-label="OEE %"
                aria-valuenow={oee}
                aria-valuemin={0}
                aria-valuemax={100}
              />
            </div>
            <div className="bg-white p-3 ">
              <div className="text-xl font-medium text-gray-800">
                {oee}%
              </div>
            </div>
          </div>
          {/* Hours Slider */}
          <div className="bg-indigo-100 p-4 rounded-lg">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-sm font-medium text-gray-700">Hours</span>
              <Info className="w-4 h-4 text-gray-400 hidden" />
            </div>
            <div className="relative mb-3">
              <input
                type="range"
                min={50}
                max={200}
                step={1}
                value={hours}
                onInput={(e) => setHours(Number(e.target.value))}
                className="w-full h-1 bg-blue-800/20 rounded-lg appearance-none cursor-pointer slider"
                aria-label="Hours"
                aria-valuenow={hours}
                aria-valuemin={50}
                aria-valuemax={200}
              />
            </div>
            <div className="bg-white p-3 ">
              <div className="text-xl font-medium text-gray-800">
                {hours}
              </div>
            </div>
          </div>
        </div>
        {/* Middle Column: Opportunity Cards */}
        <div className="space-y-4">
          <div className="bg-white">
            <h2 className="text-base font-medium text-gray-700 mb-2 p-3">Leveraged Opportunity</h2>
            <div className="bg-[#DBEAFE] p-4">
              <div className="text-2xl font-bold text-blue-900">
                 {leveragedOpportunity.toFixed(2)}
              </div>
            </div>
          </div>
          <div className="bg-white">
            <h2 className="text-base font-medium text-gray-700 mb-2 p-3">Missed Opportunity</h2>
            <div className="bg-amber-950 p-4">
              <div className="text-2xl font-bold text-white">
                 {missedOpportunity.toFixed(2)}
              </div>
            </div>
          </div>
        </div>
        {/* Right Column: Chart */}
        <div className="flex flex-col bg-white shadow p-4">
          <small className="text-base font-medium text-gray-700 mb-6">
            Leveraged Vs Missed Opportunity
          </small>
          <div className="w-full h-[400px] relative overflow-visible">
            <Doughnut data={chartData} options={chartOptions} />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center hidden">
              <div className="text-2xl font-bold text-[#1E40AF]">{leveragedPercent}%</div>
              <div className="text-sm text-gray-600">
                ( {leveragedOpportunity.toFixed(2)} K)
              </div>
              <div className="text-2xl font-bold text-[#7C2D12] mt-2">{missedPercent}%</div>
              <div className="text-sm text-gray-600">
                ( {missedOpportunity.toFixed(2)} K)
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #2563EB;
          cursor: pointer;
        }
        .slider::-moz-range-thumb {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #2563EB;
          cursor: pointer;
          border: none;
        }
        .slider {
          outline: none;
          touch-action: manipulation;
        }
      `}</style>
    </div>
  );
};

export default WhatIfAnalysis;