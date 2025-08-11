import { ButtonOutline, Button2 } from "@hoc/UI";
import DataTable from "react-data-table-component";
import formatDate from "@utils/dateUtils";
import React, { useEffect, useState } from "react";
 
const UtilizationTable = ({ data, columns }) => {

  const [sortedData, setSortedData] = useState([]);

  useEffect(() => {
    const sorted = [...data].sort(
      (a, b) => new Date(b.starttime) - new Date(a.starttime)
    );
    setSortedData(sorted);
  }, [data]);
  
  



  // Custom styles for the DataTable to match the image
  const customStyles = {
    headRow: {
      style: {
        backgroundColor: "#bbc6f9", // Light blue header background
        fontWeight: "normal",
        fontSize: "1.2em",
      },
    },
    headCells: {
      style: {
        padding: "8px 16px",
        borderBottom: "1px solid #E5E7EB",
      },
    },
    cells: {
      style: {
        padding: "8px 16px",
        borderBottom: "1px solid #E5E7EB",
      },
    },
    rows: {
      style: {
        "&:hover": {
          backgroundColor: "#F9FAFB", // Hover effect
        },
      },
    },
  };

 
  return (
    <>
      <DataTable
        columns={columns}
        data={sortedData}
        customStyles={customStyles}
        responsive
        highlightOnHover
        pagination={true}
        paginationPerPage={10}
        paginationRowsPerPageOptions={[10, 25, 50]}
        paginationComponentOptions={{
          rowsPerPageText: "Rows per page:",
          rangeSeparatorText: "of",
        }}
      />
    </>
  );
};

export default UtilizationTable;