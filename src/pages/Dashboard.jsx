import React, { useState, useContext, useEffect } from "react";
import Header from "@components/common/Header";
import { useNavigate, useLocation } from "react-router-dom";
import useDashboardParams from "@hooks/useDashboardParams";
import useTabFilters from "@hooks/useTabFilters";
import useItemsData from "@hooks/useItemsData";
import { AuthContext } from "@store/context/AuthContext";
import { useUIStore } from "@store/uiStore";
import FilterInitializer from "@components/common/FilterInitializer";
import OeeOverview from "@components/layouts/OeeOverview";
import { useEquipmentStore } from "@store/equipmentStore";
import { useLocationItemStore } from "@store/locationItemsStore";
import SidebarFilter from "@superComponents/SidebarFilter";
import EquipmentModal2 from "@components/modal/EquipmentModal2";
import Comparison from "@components/layouts/Comparison";
import Utilization from "@components/layouts/Utilization";
import CurrentStatus from "@components/layouts/CurrentStatus";
import WhatIfAnalysis from "@components/layouts/WhatIfAnalysis";
import Remarks from "@components/layouts/Remarks";
import TargetActual from "@components/layouts/TargetActual";

const Dashboard = () => {
  const { equipments } = useEquipmentStore();
  const { locationsItems, fetchLocationsItems } = useLocationItemStore();

  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const { filtersByTab, handleFilterChange } = useTabFilters();

  const [selectedEq, setSelectedEq] = useState("");

  const [productGroupOptions, setProductGroupOptions] = useState([]);

  const [reactorOptions, setReactorOptions] = useState([]);

  const [timelineOptions, setTimelineOptions] = useState([]);

  const [frequencyOptions, setFrequencyOptions] = useState([]);

  const [weekOptions, setWeekOptions] = useState([]);

  const [showChangeEquipmentPopup, setShowChangeEquipmentPopup] =
    useState(false);

  const seletHeaderTab = useUIStore((state) => state.seletHeaderTab);
  const setSeletHeaderTab = useUIStore((state) => state.setSeletHeaderTab);
  const { fetchItemsData, equipment, fetchedData, loading, setLoading } = useItemsData();
 

  const [remarksItemFilter, setRemarksItemFilter] = useState([]);
  const [remarksDateFilter, setRemarksDateFilter] = useState([]);


  useEffect(() => {
    if (
      seletHeaderTab === "remarks" &&
      Object.keys(remarksDateFilter).length > 0
    ) {
      setTimelineOptions(remarksDateFilter);
      // console.log("xx remarksDateFilter", remarksDateFilter);
    }
  }, [remarksDateFilter, seletHeaderTab]);

  useEffect(() => {
    if (seletHeaderTab === "remarks" && remarksItemFilter.length > 0) {
      setReactorOptions(remarksItemFilter);
    }
  }, [remarksItemFilter, seletHeaderTab]);

  // Extract equipmentId from URL
  useEffect(() => {
    const tab = localStorage.getItem("seletHeaderTab");
    if (tab != null) {
      setSeletHeaderTab(tab.toLowerCase());      
    }
  }, [location]);

  useEffect(() => {
    fetchLocationsItems();
  }, []);

  useEffect(() => {
    if (selectedEq?.equipment_id) {
      navigate(`/dashboard?equipmentId=${selectedEq.equipment_id}`);

      window.location.reload();
    }
  }, [selectedEq, navigate]);

   
  const { equipmentId, itemId, urlType } = useDashboardParams();

 
  // Handle filter changes from SidebarFilter

  const handleLogout = () => {
    logout();
  };

  useEffect(() => {
    if (equipmentId && equipments.length) {
      fetchItemsData();
    } else if (!equipmentId && equipments.length) {
      setShowChangeEquipmentPopup(true);
    }
  }, [equipmentId, equipments]);

  const renderContent = () => {
    const activeFilters = filtersByTab[seletHeaderTab] || {};

    return (
      <>
        {showChangeEquipmentPopup && (
          <EquipmentModal2
            onClose={() => setShowChangeEquipmentPopup(false)}
            setSelectedEq={setSelectedEq}
            selectedEquipmentID={equipmentId}
          />
        )}

        <div
          className={`p-4 w-full ${
            seletHeaderTab === "dashboard" ? "" : "hidden"
          }`}
        >
          <h2 className="text-xl font-bold mb-4">Dashboard</h2>
        </div>

        {seletHeaderTab === "overview" && (
          <OeeOverview
            equipment={equipment}
            selectedProductGroups={activeFilters.selectedProductGroups}
            selectedReactors={activeFilters.selectedReactors}
            selectedWeekGroups={activeFilters.selectedWeekGroups}
            selectedFrequency={activeFilters.selectedFrequency}
            selectedTimelineGroups={activeFilters.selectedTimelineGroups}
            fetchedData={fetchedData}
            loading={loading}
            setLoading={setLoading}
          />
        )}

        {seletHeaderTab === "comparison" && (
          <div className="flex-1 h-full">
            <Comparison
              handleFilterChange={handleFilterChange}
              equipmentId={equipmentId}
              urlType={urlType}
              fetchedData={fetchedData}
              selectedProductGroups={activeFilters.selectedProductGroups}
              selectedReactors={activeFilters.selectedReactors}
              selectedWeekGroups={activeFilters.selectedWeekGroups}
              selectedFrequency={activeFilters.selectedFrequency}
              selectedTimelineGroups={activeFilters.selectedTimelineGroups}
            />
          </div>
        )}
        {seletHeaderTab === "utilization" && (
          <div className="flex-1 h-full">
            <Utilization
              fetchedData={fetchedData}
              selectedProductGroups={activeFilters.selectedProductGroups}
              selectedReactors={activeFilters.selectedReactors}
              selectedWeekGroups={activeFilters.selectedWeekGroups}
              selectedFrequency={activeFilters.selectedFrequency}
              selectedTimelineGroups={activeFilters.selectedTimelineGroups}
            />
          </div>
        )}

        {seletHeaderTab === "current-status" && (
          <CurrentStatus
            fetchedData={fetchedData}
            selectedProductGroups={activeFilters.selectedProductGroups}
            selectedReactors={activeFilters.selectedReactors}
            selectedWeekGroups={activeFilters.selectedWeekGroups}
            selectedFrequency={activeFilters.selectedFrequency}
            selectedTimelineGroups={activeFilters.selectedTimelineGroups}
          />
        )}

        {seletHeaderTab === "what-if-analysis" && (
          <WhatIfAnalysis equipmentId={equipmentId} />
        )}

        {seletHeaderTab === "remarks" && (
          <Remarks
            setRemarksItemFilter={setRemarksItemFilter}
            setRemarksDateFilter={setRemarksDateFilter}
            selectedTimelineGroups={activeFilters.selectedTimelineGroups}
            selectedReactors={activeFilters.selectedReactors}
          />
        )}

        {seletHeaderTab === "target-actual" && (
          <TargetActual
            fetchedData={fetchedData}
            selectedProductGroups={activeFilters.selectedProductGroups}
            selectedReactors={activeFilters.selectedReactors}
            selectedWeekGroups={activeFilters.selectedWeekGroups}
            selectedFrequency={activeFilters.selectedFrequency}
            selectedTimelineGroups={activeFilters.selectedTimelineGroups}
          />
        )}
      </>
    );
  };

  return (
    <div className="flex flex-col h-screen">
      <Header
        handleLogout={handleLogout}
        setSeletHeaderTab={setSeletHeaderTab}
        seletHeaderTab={seletHeaderTab}
      />
      <div className="flex flex-1 overflow-y-auto">
        <SidebarFilter
          itemId={itemId}
          onFilterChange={handleFilterChange}
          productGroupOptions={productGroupOptions}
          reactorOptions={reactorOptions}
          timelineOptions={timelineOptions}
          weekOptions={weekOptions}
          frequencyOptions={frequencyOptions}
          selectedFilters={filtersByTab[seletHeaderTab]}
        />
        <FilterInitializer
          equipment={equipment}
          fetchedData={fetchedData}
          setProductGroupOptions={setProductGroupOptions}
          setReactorOptions={setReactorOptions}
          setWeekOptions={setWeekOptions}
          setTimelineOptions={setTimelineOptions}
          setFrequencyOptions={setFrequencyOptions}
          setLoading={setLoading}
          seletHeaderTab={seletHeaderTab}
        />
        <main className="flex-1 p-6 pb-0 bg-indigo-50/70">{renderContent()}</main>
      </div>
    </div>
  );
};

export default Dashboard;
