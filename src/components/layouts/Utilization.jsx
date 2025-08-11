import { ButtonOutline, Button2 } from "@hoc/UI";
import formatDate from "@utils/dateUtils";
import { getExportKeysFor } from "@utils/exportConfig";

import React, { useEffect, useState } from "react";
import { BarChart2, Download, Table } from "lucide-react";
import SubHeader from "@superComponents/SubHeader";
import UtilizationTable from "./UtilizationTable";
import UtilizationChart from "./UtilizationChart";
import useFilteredBatchData from "@hooks/useFilteredBatchData";
import ExportCSVButton from "@components/ui/ExportCSVButton";

const Utilization = ({
  fetchedData,
  selectedProductGroups,
  selectedReactors,
  selectedWeekGroups,
  selectedFrequency,
  selectedTimelineGroups,
}) => {
 

  const columns = [
    { name: "Week", selector: (row) => row.week, sortable: true },
    {
      name: "Product Group",
      selector: (row) => row.productgroup,
      sortable: true,
    },
    { name: "Item ID", selector: (row) => row.item_id, sortable: true },
    { name: "Start Date", selector: (row) => formatDate(row.starttime, "long").date, sortable: true },
    { name: "Start Time", selector: (row) => formatDate(row.starttime, "long").time, sortable: true },
    { name: "Finish Date", selector: (row) => formatDate(row.endtime, "long").date, sortable: true },
    { name: "Finish Time", selector: (row) => formatDate(row.endtime, "long").time, sortable: true },
    {
      name: "Duration in Hrs",
      selector: (row) => row.activehours,
      sortable: true,
    },
  ];

  const exportKeys = getExportKeysFor("utilization");


  const [showChart, setShowChart] = useState(false); // State to toggle chart visibility

  const handleExportCSV = () => {
    const headers = [
      "Week No.,Product Group,Reactor,Start Date,Start Time,Finish Date,Finish Time,Duration in Hrs",
    ];
    const rows = data.map(
      (row) =>
        `${row.week},${row.productgroup},${row.item_id},${
          formatDate(row.starttime, "long").date
        },${formatDate(row.starttime, "long").time},${
          formatDate(row.endtime, "long").date
        },${formatDate(row.endtime, "long").time},${row.activehours}`
    );
    const csvContent = [headers, ...rows].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    
    const now = new Date();
    const pad = (n) => n.toString().padStart(2, "0");
    const formattedDate = `${now.getFullYear()}_${pad(now.getMonth() + 1)}_${pad(now.getDate())}_${pad(now.getHours())}_${pad(now.getMinutes())}_${pad(now.getSeconds())}`;
    const filename = `batch_${formattedDate}.csv`;
  

    
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const data = useFilteredBatchData(
    fetchedData,
    selectedProductGroups,
    selectedReactors,
    selectedWeekGroups,
    selectedTimelineGroups
  );  
  return (
    <div className="h-full flex flex-col justify-none ">
      <SubHeader
        title="Item Utilization"
        isChangeEquipment={true}
        isRefresh={true}
      />

      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-medium text-blue-900">
         {showChart ? " No. of Batches by Week" : "Batches"}
        </h1>
        <div className="flex space-x-2">
          <ButtonOutline
            addtionalClass="flex items-center gap-2"
            onClick={() => setShowChart(!showChart)} // Toggle chart visibility
            value={
              !showChart ? (
                <>
                  <BarChart2 size={20} /> <span>View Chart</span>
                </>
              ) : (
                <>
                  <Table size={20} /> <span>View Table</span>
                </>
              )
            }
          />
           <ExportCSVButton
            data={data}
            headers={exportKeys}
            filenamePrefix="utilization"
          />
        </div>
      </div>
      <div className="overflow-y-auto  flex-1 self-stretch ">
        {showChart ? (
          <UtilizationChart data={data} />
        ) : (
          <UtilizationTable data={data} columns={columns} />
        )}
      </div>
    </div>
  );
};

export default Utilization;
