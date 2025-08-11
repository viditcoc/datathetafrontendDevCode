import { ButtonOutline, Button2 } from "@hoc/UI";
import DataTable from "react-data-table-component";
import React, { useEffect, useState } from "react";

const RemarksTable = ({ data, columns }) => {
  const [sortedData, setSortedData] = useState([]);

  useEffect(() => {
    const sorted = [...data].sort(
      (a, b) => new Date(`${b.date}T${b.time}`) - new Date(`${a.date}T${a.time}`)
    );
    setSortedData(sorted);
 
  }, [data]);



  const customStyles = {
    headRow: {
      style: {
        backgroundColor: "#bbc6f9",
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
          backgroundColor: "#F9FAFB",
        },
      },
    },
  };

  return (
    <DataTable
      columns={columns}
      data={sortedData}
      customStyles={customStyles}
      responsive
      highlightOnHover
      pagination
      paginationPerPage={10}
      paginationRowsPerPageOptions={[10, 25, 50]}
      paginationComponentOptions={{
        rowsPerPageText: "Rows per page:",
        rangeSeparatorText: "of",
      }}
    />
  );
};

export default RemarksTable;
