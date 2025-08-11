import React, { useEffect, useState } from "react";
import { ButtonOutline, Button2 } from "@hoc/UI";
import groupDatesByYearMonthDay from "@utils/dateHelper";
import { getExportKeysFor } from "@utils/exportConfig";
import { BarChart2, Download, Table } from "lucide-react";
import SubHeader from "@superComponents/SubHeader";
import ExportCSVButton from "@components/ui/ExportCSVButton";
import RemarksTable from "./RemarksTable";
import RemarkFishbone from "./RemarkFishbone";
import { useEquipmentStore } from "@store/equipmentStore";

const Remarks = ({
  setRemarksItemFilter,
  setRemarksDateFilter,
  selectedTimelineGroups,
  selectedReactors,
}) => {
  const [showChart, setShowChart] = useState(false);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const { equipments } = useEquipmentStore();

  const getFilteredData = () => {
    if (!data.data) return [];

    const allDates =
      !selectedTimelineGroups || selectedTimelineGroups.length === 0;
    const allReactors =
      !selectedReactors ||
      selectedReactors.length === 0 ||
      (selectedReactors.length === 1 && selectedReactors[0] === "");

    return data.data.filter((entry) => {
      const matchesDate = allDates
        ? true
        : selectedTimelineGroups.includes(entry.date);
      const matchesReactor = allReactors
        ? true
        : selectedReactors.includes(entry.item_id);
      return matchesDate && matchesReactor;
    });
  };

  useEffect(() => {
    const fetchRemarkData = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_BASE_URL}/remark_data`,
          {
            headers: { accept: "application/json" },
          }
        );
        const json = await res.json();

        // Extract item_ids from equipments
        const itemIds = equipments
          .flatMap((eq) => eq.items)
          .map((item) => item.item_id);

        // Filter remarks where item_id matches assigned items
        // const filteredData = json.data.filter((remark) =>
        //   itemIds.includes(remark.item_id)
        // );

        const filterForItems = Array.from(
          new Map(
            json.data.map((remark) => [
              remark.item_id,
              { id: remark.item_id, name: remark.name },
            ])
          ).values()
        );

        setRemarksItemFilter(filterForItems);

        const filterForDate = json.data.map((remark) => remark.date);
        setRemarksDateFilter(groupDatesByYearMonthDay(filterForDate));

        setData(json);
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch remark data:", error);
        setLoading(false);
      }
    };

    fetchRemarkData();
  }, [equipments]);

  const columns = [
    { name: "Item ID", selector: (row) => row.item_id, sortable: true },
    { name: "Item Name", selector: (row) => row.name, sortable: true },
    { name: "Status", selector: (row) => row.status, sortable: true },
    { name: "Remark", selector: (row) => row.remark, sortable: true },
    { name: "User", selector: (row) => row.user_name, sortable: true },
    { name: "Location ID", selector: (row) => row.loc_id, sortable: true },
    { name: "Date", selector: (row) => row.date, sortable: true },
    { name: "Time", selector: (row) => row.time, sortable: true },
  ];

  const exportKeys = getExportKeysFor("remarks");
  
 
  return (
    <div className="h-full flex flex-col justify-none ">
      <SubHeader title="Remarks" isChangeEquipment={true} isRefresh={true} />

      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-medium text-blue-900"></h1>
        <div className="flex space-x-2">
          <ButtonOutline
            addtionalClass="flex items-center gap-2"
            onClick={() => setShowChart(!showChart)} // Toggle chart visibility
            value={
              !showChart ? (
                <>
                  <BarChart2 size={20} /> <span>View Analysis</span>
                </>
              ) : (
                <>
                  <Table size={20} /> <span>See Tabular Data</span>
                </>
              )
            }
          />
            <ExportCSVButton
              data={getFilteredData()}
              headers={exportKeys}
              filenamePrefix="remarks"
            />
        </div>
      </div>
      <div className="overflow-y-auto  flex-1 self-stretch ">
        {showChart ? (
          <>
            <RemarkFishbone data={getFilteredData()} />
          </>
        ) : data ? (
          loading ? (
            <p>Loading...</p>
          ) : (
            <RemarksTable data={getFilteredData()} columns={columns} />
          )
        ) : (
          <p>No data found</p>
        )}
      </div>
    </div>
  );
};

export default Remarks;
