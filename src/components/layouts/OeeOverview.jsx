import React, { useState, useEffect } from "react";
import { useQueries } from "@tanstack/react-query";

import SubHeader from "@superComponents/SubHeader";
import ReactorCard from "@superComponents/ReactorCard";
import ItemDataProcessor from "@components/common/ItemDataProcessor";
import { useRemarksStore } from "@store/remarksStore";

const OeeOverview = ({
  fetchedData,
  loading,
  selectedProductGroups,
  selectedReactors,
  selectedWeekGroups,
  selectedTimelineGroups,
  selectedFrequency,
}) => {
  // --- remarks store
  const remarks      = useRemarksStore((s) => s.remarks);
  const fetchRemarks = useRemarksStore((s) => s.fetchRemarks);
  useEffect(() => {
    if (remarks.length === 0) fetchRemarks();
  }, [remarks.length, fetchRemarks]);

  // --- local UI state
  const [showContent, setShowContent]       = useState(false);
  const [isReadyToRender, setIsReadyToRender] = useState(false);
  const [processedData, setProcessedData]     = useState([]);

  // 1) when new fetchedData arrives, process it async
  useEffect(() => {
    if (!fetchedData.length) return;

    setShowContent(true);
    setIsReadyToRender(false);

    let cancelled = false;
    (async () => {
      const pd = await ItemDataProcessor(
        fetchedData,
        selectedProductGroups,
        selectedReactors,
        selectedWeekGroups,
        selectedTimelineGroups,
        selectedFrequency
      );
      if (!cancelled) {
        setProcessedData(pd);
        setIsReadyToRender(true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [
    fetchedData,
    selectedProductGroups,
    selectedReactors,
    selectedWeekGroups,
    selectedTimelineGroups,
    selectedFrequency,
  ]);

   
  const statusQueries = useQueries({
    queries: processedData.map((item) => ({
      queryKey: ["status", item.item_id],
      queryFn: () =>
        fetch(
          `${import.meta.env.VITE_API_BASE_URL}/current_status?item_id=${item.item_id}`
        )
          .then((r) => {
            if (!r.ok) throw new Error("Network error");
            return r.json();
          })
          .then((js) => js[0]?.status ?? "Unknown"),
      staleTime: Infinity,
      cacheTime: Infinity,
    })),
  });
  const statusesLoading = statusQueries.some((q) => q.isLoading);

  // 3) merge statuses into your data array
  const reactorData = processedData.map((item, idx) => ({
    ...item,
    status: statusQueries[idx]?.data ?? "Unknown",
  }));

  // useEffect(()=>{
  //   console.log("reactorData",reactorData)
  // },[reactorData])
  // 4) render
  return (
    <>
      <SubHeader title="OEE Overview" isChangeEquipment isRefresh />

      {loading || !showContent ? (
        <p>Loading…</p>
      ) : statusesLoading || !isReadyToRender ? (
        <p>Processing data…</p>
      ) : reactorData.length === 0 ? (
        <p>No data found</p>
      ) : (
        <div
          className="overflow-x-auto"
          style={{ width: "calc(100vw - 350px)" }}
        >
          <div
            className="flex gap-5 mb-4"
            style={{ width: `${reactorData.length * 330}px` }}
          >
            {reactorData.map((r) => (
              <ReactorCard
                key={r.item_id}
                id={r.item_id}
                location={r.loc_id}
                item_name={r.item_name}
                selectedFrequency={selectedFrequency}
                {...r}
                remarks={remarks}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default OeeOverview;
