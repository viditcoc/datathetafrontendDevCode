import { useEffect, useState } from "react";

const useFilteredBatchData = (
  fetchedData,
  selectedProductGroups,
  selectedReactors,
  selectedWeekGroups,
  selectedTimelineGroups
) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    if (!fetchedData.length) return;

    let batchData = [...fetchedData.flatMap((item) => item.data)];

    if (selectedProductGroups?.length && !selectedProductGroups.includes("")) {
      batchData = batchData.filter((d) =>
        selectedProductGroups.includes(d.productgroup)
      );
    }

    if (selectedReactors?.length && !selectedReactors.includes("")) {
      batchData = batchData.filter((d) =>
        selectedReactors.includes(d.item_id)
      );
    }

    if (selectedWeekGroups?.length && !selectedWeekGroups.includes("")) {
      batchData = batchData.filter((d) =>
        selectedWeekGroups.includes(d.week)
      );
    }

    if (selectedTimelineGroups?.length) {
      batchData = batchData.filter((entry) => {
        const entryStartDate = entry.starttime.slice(0, 10);
        return selectedTimelineGroups.includes(entryStartDate);
      });
    }

    setData(batchData);
  }, [
    fetchedData,
    selectedProductGroups,
    selectedReactors,
    selectedWeekGroups,
    selectedTimelineGroups,
  ]);

  return data;
};

export default useFilteredBatchData;
