import React, { useEffect, useState } from "react";
import SubHeader from "@superComponents/SubHeader";
import reactor from "@assets/reactor.png";
import formatDate from "@utils/dateUtils";

const CurrentStatus = ({
  equipmentId,
  fetchedData,
  selectedProductGroups,
  selectedReactors,
  selectedWeekGroups,
  selectedFrequency,
  selectedTimelineGroups,
}) => {
  const [reactorStatusList, setReactorStatusList] = useState([]);
  const [subGroups, setSubGroups] = useState([]);
  const [selectedSubGroups, setSelectedSubGroups] = useState({});
  const [isLoading, setIsLoading] = useState(true);
 
  // Fetch all subgroups once
  useEffect(() => {
    setIsLoading(true);
    const fetchSubGroups = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_BASE_URL}/sub_group`,
          {
            headers: {
              accept: "application/json",
              "ngrok-skip-browser-warning": "true",
            },
          }
        );
        const data = await response.json();
        setSubGroups(data);
        setIsLoading(false);
      } catch (err) {
        console.error("Failed to fetch sub groups", err);
        setIsLoading(false);
      }
    };
    fetchSubGroups();
  }, []);

  // Fetch reactor statuses
  useEffect(() => {
    const loadReactorStatus = async () => {
      if (!fetchedData || !fetchedData.length) return;

      const reactors = fetchedData.map((item) => item.item_id);
      const uniqueReactors = [...new Set(reactors)];
      const statusResults = [];

      for (const reactorId of uniqueReactors) {
        try {
          setIsLoading(true);
          const response = await fetch(
            `${
              import.meta.env.VITE_API_BASE_URL
            }/current_status?item_id=${reactorId}`,
            {
              method: "GET",
              headers: {
                accept: "application/json",
                "ngrok-skip-browser-warning": "true",
              },
              mode: "cors",
              credentials: "omit",
            }
          );
          const data = await response.json();
          if (Array.isArray(data) && data.length > 0) {
            statusResults.push(data[0]);
          }
          setIsLoading(false);
        } catch (error) {
          console.error("Failed to fetch status for", reactorId, error);
          setIsLoading(false);
        }
      }

      setReactorStatusList(statusResults);
    };

    loadReactorStatus();
  }, [fetchedData]);

  // Handle dropdown change
  const handleSubGroupChange = (reactorId, selectedValue) => {
    setSelectedSubGroups((prev) => ({
      ...prev,
      [reactorId]: selectedValue,
    }));
  };

  const addHoursToDate = (startTime, hours) => {
    if (!startTime || isNaN(hours)) return null;
    const start = new Date(startTime);
    if (isNaN(start.getTime())) return null;
    const result = new Date(start.getTime() + hours * 60 * 60 * 1000);
    const pad = (num) => String(num).padStart(2, "0");
    return `${result.getUTCFullYear()}-${pad(result.getUTCMonth() + 1)}-${pad(
      result.getUTCDate()
    )}T${pad(result.getUTCHours())}:${pad(result.getUTCMinutes())}:${pad(
      result.getUTCSeconds()
    )}`;
  };

  return (
    <div className="flex h-full">
      <div className="w-full">
        <SubHeader
          title="Current Status"
          isChangeEquipment={true}
          isRefresh={true}
        />
            
        {!isLoading && reactorStatusList.length > 0 ? <>
        <div
          className="overflow-x-auto"
          style={{ width: "calc(100vw - 350px)" }}
        >
          <div
            className="flex gap-5 mb-4"
            style={{ width: `${reactorStatusList.length * 300}px` }}
          >
            {reactorStatusList.map((statusItem, index) => {
              const { product_group, item_id, start_time, lapse_time, status } =
                statusItem;
              const isActive = status === "Active";
              const started = start_time
                ? formatDate(start_time, "long")
                : null;

              // Filter subgroups for the current product group
              const subGroupOptions = subGroups.filter(
                (sg) => sg.product_group === product_group
              );

              const selectedSubGroup =
                selectedSubGroups[item_id] ||
                (subGroupOptions.length > 0
                  ? subGroupOptions[0].sub_group
                  : "");

              const selectedDetails = subGroupOptions.find(
                (sg) => sg.sub_group === selectedSubGroup
              );

              const minCompletionDate =
                start_time && selectedDetails
                  ? formatDate(
                      addHoursToDate(
                        start_time,
                        selectedDetails.min_completion_time
                      ),
                      "long"
                    )
                  : null;

              const maxCompletionDate =
                start_time && selectedDetails
                  ? formatDate(
                      addHoursToDate(
                        start_time,
                        selectedDetails.max_completion_time
                      ),
                      "long"
                    )
                  : null;

              return (
                <div key={item_id + index} className=" w-[250px]">
                  <div className="text-sm text-gray-500 mb-2 font-medium">
                    Product Group
                    <div className="text-xl font-bold text-blue-800">
                      {isActive ? product_group : "---"}
                    </div>
                  </div>

                  <div className="bg-white border border-blue-100 p-4 shadow h-[380px]">
                    <div className="flex justify-between">
                    {/* Dropdown */}
                    {isActive && subGroupOptions.length > 0 ? (
                      <select
                        value={selectedSubGroup}
                        onChange={(e) =>
                          handleSubGroupChange(item_id, e.target.value)
                        }
                        className="mb-4 border p-1 rounded text-sm font-semibold text-blue-900"
                      >
                        {subGroupOptions.map((opt) => (
                          <option key={opt.sub_group} value={opt.sub_group}>
                            {opt.sub_group}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <select className="mb-4 border p-1 rounded text-sm font-semibold text-blue-900 opacity-40 cursor-not-allowed" disabled>
                        <option>--</option>
                      </select>
                    )}
                    <span className="text-blue-800 font-semibold text-lg">{item_id}</span>
                    </div>

                    <div className="flex items-center mb-4 gap-3">
                      <img src={reactor} className="h-18" />
                      <div className="flex flex-col gap-2">
                        <small className="text-gray-500">Current Status</small>
                        <span
                          className={`text-4xl font-bold ${
                            isActive ? "text-green-600" : "text-red-500"
                          }`}
                        >
                          {status}
                        </span>
                      </div>
                    </div>

                    <hr className="border-gray-300 my-3" />
                    <div className="text-sm mb-2 text-gray-700">
                      <div className="font-medium">Hours Lapsed</div>
                      <div className="text-lg font-semibold">
                        {parseFloat(lapse_time).toFixed(2)}
                      </div>
                    </div>

                    <hr className="border-gray-300 my-3" />
                    <div className="text-sm mb-1 text-gray-700">
                      <div className="font-medium">Started at</div>
                      <div className="text-sm font-semibold">
                        {started?.date || "---"}  
                        <span className="text-xs text-gray-500">
                          {started?.time || ""}
                        </span>
                      </div>
                    </div>

                    {/* Expected Completion */}
                    {isActive && minCompletionDate && maxCompletionDate && (
                      <>
                        <hr className="border-gray-300 my-3" />
                        <div className="text-sm text-gray-700">
                          <div className="font-medium">Expected Completion</div>
                          <div className="flex flex-col font-semibold text-sm">
                            <span>
                              {minCompletionDate.date}{" "}
                              <span className="text-xs text-gray-500">
                                {minCompletionDate.time}
                              </span>
                            </span>
                            <span>
                              {maxCompletionDate.date}{" "}
                              <span className="text-xs text-gray-500">
                                {maxCompletionDate.time}
                              </span>
                            </span>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        </> 
        
        : isLoading ?  <>Loading...</> : <>No data found</>}
        </div>
    </div>
  );
};

export default CurrentStatus;
