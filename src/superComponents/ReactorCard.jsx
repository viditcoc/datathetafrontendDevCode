import React, { useEffect, useState } from "react";
import {
  Info,
  Pin,
  Star,
  Trash2,
  FileText,
  ChevronLeft,
  ChevronDown,
} from "lucide-react"; // Optional, for checkbox
import reactor from "../assets/reactor.png";
import { Tooltip } from "react-tooltip";
import RemarksCard from './RemarksCard'
const ReactorCard = ({
  id,
  item_name,
  averagePerformance,
  status,
  week,
  weeklyData = [],
  isHighlighted = false,
  remarks,
  location,
  selectedFrequency
}) => {

  const transformedRemarks = remarks?.data.reduce((acc, categoryObj) => {
    acc[categoryObj.remark_category] = categoryObj.remarks.map(r => r.remark);
    return acc;
  }, {});

  
  const performanceColor =
    averagePerformance >= 75
      ? "text-blue-700"
      : averagePerformance >= 40
      ? "text-orange-600"
      : "text-red-600";

  const [toggleRemark, setToggleRemark] = useState(false);

//  useEffect(()=>{
//   console.log("location",location)
//  },[location])

 

  return (
    <div className=" w-[300px] flex-none" key={id}>
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xl font-medium text-blue-900">{item_name}</h3>

        <div className="flex gap-2 hidden">
          <Pin stroke="#555" size={18} strokeWidth={1.2} />{" "}
          <Star stroke="#555" size={18} strokeWidth={1.2} />{" "}
          <Trash2 stroke="#555" size={18} strokeWidth={1.2} />
        </div>
      </div>

      <div className="bg-white p-5 shadow relative">
        {/* Average Performance */}
        <div className="flex gap-4">
          <div>
            <img src={reactor} className="h-18" />
          </div>
          <div className="text-left w-full">
            <div className="text-sm text-gray-500 flex justify-between items-center">
              Average Performance
              <Info
                size={15}
                data-tooltip-id="my-tooltip"
                data-tooltip-content="..."
              />
              <Tooltip
                id="my-tooltip"
                className="bg-gray-600/60 text-white rounded"
                place="bottom"
              />
            </div>
            <div className="flex justify-between items-center">
              <p className={`text-5xl font-bold ${performanceColor}`}>
                {averagePerformance.toFixed(2)}%
              </p>
              <FileText
                size={20}
                strokeWidth={1.3}
                stroke="blue"
                className="cursor-pointer"
                onClick={() => setToggleRemark(!toggleRemark)}
              />
            </div>
          </div>
        </div>

        {/* Status + Week */}
        <div className="mt-4  flex justify-between">
          <div>
            <p className="text-sm text-gray-600">Current Status</p>
            <p className="font-medium text-lg text-blue-800">{status}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Week</p>

            <p className="font-medium text-lg  text-blue-800">{week}</p>
          </div>
        </div>

        {/* Weekly Performance */}
        <div className="mt-4">
          <p className="text-sm text-gray-600 mb-1">
             
            {selectedFrequency && selectedFrequency.length == 0 || selectedFrequency?.[0]?.length == 0 ? "Weekly" : selectedFrequency?.[0]} Performance
            </p>
          <div className="space-y-1 h-[250px] overflow-y-auto">
            {weeklyData.map((item, idx) => (
              <div key={idx} className="flex items-center">
                <span className="w-[65px] text-xs text-gray-500">
                  {item.week}
                </span>
                <div className="flex-1">
                  <div
                    className={` bg-gray-900 text-white text-right text-xs p-1`}
                    style={{
                      width:
                        item.value < 15
                          ? `15%`
                          : item.value <= 100
                          ? `${item.value}%`
                          : `100%`,
                    }}
                  >
                    {Math.round(item.value).toFixed(0)}%
                  </div>
                </div>
                {/* <span className="text-xs text-white bg-blue-900 px-1 rounded">
                  {item.value.toFixed(2)}%
                </span> */}
              </div>
            ))}
          </div>
        </div>

        {remarks && toggleRemark && <RemarksCard remarks={remarks} reactorId={id} oee={averagePerformance.toFixed(2)} location={location}
        status={status} />}


        {/* Add to Comparison */}
        <div className="mt-4 bg-indigo-50 p-2 rounded flex items-center space-x-2 hidden">
          <input type="checkbox" name={id} className="accent-indigo-500" />
          <span className="text-sm text-indigo-900 font-medium">
            Add to Comparison
          </span>
        </div>
      </div>
    </div>
  );
};

export default ReactorCard;
