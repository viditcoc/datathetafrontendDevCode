import React, { useState, useEffect } from "react";
import { useUIStore } from "@store/uiStore";

import { ListFilter } from "lucide-react";
import {
  FilterDropdown3,
  FilterDropdown2,
  FilterDropdown,
  HierarchicalDropdown,
} from "@hoc/UI";

const SidebarFilter = ({
  itemId,
  onFilterChange,
  productGroupOptions,
  reactorOptions,
  weekOptions,
  timelineOptions,
  selectedFilters = {},
  iframe,
}) => {
  const {
    selectedProductGroups = [],
    selectedReactors = [],
    selectedTimelineGroups = [],
    selectedFrequency = [],
    selectedWeekGroups = [],
  } = selectedFilters;

  const [selectedTimeline, setSelectedTimeline] = useState([]);
  // const frequencyOptions = ["Monthly", "Weekly", "Shift"];
  const seletHeaderTab = useUIStore((state) => state.seletHeaderTab);

  const frequencyOptions = (
    <>
      <option value="">All</option>
      <option value="Monthly">Monthly</option>
      <option value="Weekly">Weekly</option>
      <option value="Shift">Shift</option>
    </>
  );

  const handleChange = (key) => (e) => {
    if (key != "timeline") {
      const options = Array.from(
        e.target.selectedOptions,
        (option) => option.value
      );
      // setter(options);
      onFilterChange(key, options, seletHeaderTab);
    } else {
      onFilterChange(key, e, seletHeaderTab);
    }
  };

   

  useEffect(() => {
    if (itemId != null) {
      onFilterChange("reactor", [itemId]);
    }
  }, [itemId, reactorOptions]);

  const sortedWeekOptions = [...weekOptions].sort((a, b) => {
    const [weekA, yearA] = a
      .match(/(\d+)\s+Week,\s+(\d{4})/)
      .slice(1)
      .map(Number);
    const [weekB, yearB] = b
      .match(/(\d+)\s+Week,\s+(\d{4})/)
      .slice(1)
      .map(Number);

    return yearB - yearA || weekB - weekA; // Desc by year, then week
  });

  return (
    <aside className="min-w-[250px] max-w-[250px] bg-darkBlue text-white p-6  flex flex-col h-auto sticky top-0 overflow-y-auto h-full">
      {seletHeaderTab == "what-if-analysis" ? (
        <>
          <div className="flex justify-between border-b border-gray-500 mb-5">
            <label className="block text-lg font-normal text-white mb-3">
              What if analysis
            </label>

            <ListFilter />
          </div>
          <ul className="mb-5">
            <li className="text-xs text-gray-400 mb-4">
              Leveraged Opportunity refers to the portion of potential
              production capacity that has been effectively utilized by
              improving or maintaining a high OEE.
            </li>
            <li className="text-xs text-gray-400">
              Missed Opportunity refers to the unused or lost production
              capacity due to inefficiencies in equipment availability,
              performance, or quality.
            </li>
          </ul>
        </>
      ) : seletHeaderTab == "remarks" ? (
        <>
          <div className="flex justify-between border-b border-gray-500 mb-5">
            <label className="block text-lg font-normal text-white mb-3">
              Remarks
            </label>
            <ListFilter />
          </div>

 {/* Reactor */}
         <div className="mb-6">
              <label className="block text-sm font-normal text-indigo-300 mb-3">
                Item ID
              </label>
              <FilterDropdown3
                options={[
                  { value: "", label: "All" },
                  ...reactorOptions.map((reactor) => ({
                    value: reactor.id,
                    label: reactor.name,
                  })),
                ]}
                multiple
                onChange={handleChange("reactor")}
                value={selectedReactors}
              />
            </div>

             {/* Timeline */}
             <div>
              <label className="block text-sm font-normal text-indigo-300 mb-3">
                Timeline
              </label>
             

              <HierarchicalDropdown
                data={timelineOptions}
                onChange={handleChange("timeline", setSelectedTimeline)}
                value={selectedTimelineGroups}
              />
            </div>

        </>
      ) : seletHeaderTab == "current-status" ? (
        <>
          <div className="space-y-4">
            <div className="flex justify-between border-b border-gray-500">
              <label className="block text-lg font-normal text-white mb-3">
                Note
              </label>
              <ListFilter />
            </div>

            <ul className="mb-5">
              <li className="text-xs text-gray-400 mb-4">
                When the reactor is Active, Hours Lapsed is calculated as the
                difference between the current process's start time and the last
                batch's completion time.
              </li>
              <li className="text-xs text-gray-400">
                When the reactor is Inactive, Hours Lapsed is calculated as the
                time difference between the current time and the last batch's
                completion time.
              </li>
            </ul>

            <div className="flex justify-between border-b border-gray-500">
              <label className="block text-md font-normal text-white mb-3">
                Equipment Status
              </label>
            </div>
            <div className="flex gap-3 items-center">
              <div className="w-[90px] text-center bg-green-800 text-white px-4 py-2">
                Active
              </div>
              <span className="text-xs ">Equipment is Operational</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-[90px] text-center bg-red-600 text-white px-4 py-2">
                Inactive
              </div>
              <span className="text-xs ">Equipment is Idle</span>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="space-y-4">
            <div className="flex justify-between border-b border-gray-500">
              <label className="block text-lg font-normal text-white mb-3">
                Filters
              </label>
              <ListFilter />
            </div>

            {/* Frequency */}
            <div>
              <label
                className={`block text-sm font-normal text-indigo-300 mb-3 
            ${seletHeaderTab != "overview" || iframe ? "opacity-40" : ""}`}
              >
                Frequency
              </label>

              <FilterDropdown
                options={frequencyOptions}
                name="frequency"
                onChange={handleChange("frequency")}
                value={selectedFrequency}
                disabled={seletHeaderTab != "overview" || iframe}
              />

              {/* <FilterDropdown
            options={[
              { value: "", label: "All" },
              ...frequencyOptions.map((group) => ({
                value: group,
                label: group,
              })),
            ]}
       
            onChange={handleChange("frequency", setSelectedFrequency)}
            value={selectedFrequency}
          /> */}
            </div>

            {/* Product Group */}
            <div>
              <label className="block text-sm font-normal text-indigo-300 mb-3">
                Product Group
              </label>
              <FilterDropdown3
                options={[
                  { value: "", label: "All" },
                  ...productGroupOptions.map((group) => ({
                    value: group,
                    label: group,
                  })),
                ]}
                multiple
                onChange={handleChange("productGroup")}
                value={selectedProductGroups}
              />
            </div>

            {/* Reactor */}
            <div>
              <label className="block text-sm font-normal text-indigo-300 mb-3">
                Item ID
              </label>
              <FilterDropdown3
                options={[
                  { value: "", label: "All" },
                  ...reactorOptions.map((reactor) => ({
                    value: reactor.id,
                    label: reactor.name,
                  })),
                ]}
                multiple
                onChange={handleChange("reactor")}
                value={selectedReactors}
              />
            </div>

            {/* Timeline */}
            <div>
              <label className="block text-sm font-normal text-indigo-300 mb-3">
                Timeline
              </label>
             

              <HierarchicalDropdown
                data={timelineOptions}
                onChange={handleChange("timeline", setSelectedTimeline)}
                value={selectedTimelineGroups}
              />
            </div>

            {/* Week */}
            <div>
              <label className="block text-sm font-normal text-indigo-300 mb-3">
                Week
              </label>
              <FilterDropdown3
                options={[
                  { value: "", label: "All" },
                  ...sortedWeekOptions.map((group) => ({
                    value: group,
                    label: group,
                  })),
                ]}
                multiple
                onChange={handleChange("weekGroup")}
                value={selectedWeekGroups}
              />
            </div>
          </div>
        </>
      )}
      {/* Footer */}
      <div className="text-xs mt-10 fixed bottom-2">
        <p className="text-gray-300">Version 1.0 | 10012025</p>
        <p className="flex items-center mt-10 hidden">
          <svg
            className="w-4 h-4 mr-1 text-indigo-400"
            fill="#758DFF"
            viewBox="0 0 20 20"
          >
            <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
            <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM1 10a9 9 0 1118 0 9 9 0 01-18 0z" />
          </svg>
          support@datatheta.com
        </p>
      </div>
    </aside>
  );
};

export default SidebarFilter;
