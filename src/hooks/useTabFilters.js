import React, { useState, useContext, useEffect } from "react";

const useTabFilters = (initialTabs = ["overview", "utilization", "current-status"]) => {
    const defaultFilters = {
      selectedProductGroups: [],
      selectedReactors: [],
      selectedTimelineGroups: [],
      selectedFrequency: [],
      selectedWeekGroups: [],
    };
  
    const [filtersByTab, setFiltersByTab] = useState(
      initialTabs.reduce((acc, tab) => {
        acc[tab] = { ...defaultFilters };
        return acc;
      }, {})
    );
  
    const handleFilterChange = (filterType, values, tab) => {
      const mappedType = {
        productGroup: "selectedProductGroups",
        reactor: "selectedReactors",
        timeline: "selectedTimelineGroups",
        frequency: "selectedFrequency",
        weekGroup: "selectedWeekGroups",
      }[filterType] || filterType;
  
      setFiltersByTab((prev) => ({
        ...prev,
        [tab]: {
          ...prev[tab],
          [mappedType]: values,
        },
      }));
    };
  
    return { filtersByTab, handleFilterChange };
  };
  export default useTabFilters