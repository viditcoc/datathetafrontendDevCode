import React, { useState, useContext, useEffect } from "react";
import { FileText, ChevronLeft, ChevronDown } from "lucide-react"; // Optional, for checkbox
import { AuthContext } from "@store/context/AuthContext";

const RemarksCard = ({ remarks, reactorId, oee,status, location }) => {
  const [selectedRemark, setSelectedRemark] = useState(null);

  const transformedRemarks = remarks.data.reduce((acc, categoryObj) => {
    acc[categoryObj.remark_category] = categoryObj.remarks.map((r) => ({
      ...r,
      remark_category_id: categoryObj.remark_category_id,
    }));
    return acc;
  }, {});

  const [categoryToggles, setCategoryToggles] = useState({});
  const { user } = useContext(AuthContext);

 

  // remark_category_id
  // user.id
  // remark id

  const handleAddRemark = async () => {
    if (!selectedRemark) return alert("Please select a remark.");
  
    const formData = new URLSearchParams();
    formData.append("user_id", user.id);
    formData.append("remark_id", selectedRemark.remark_id);
    formData.append("remark_category_id", selectedRemark.remark_category_id);
    formData.append("item_id", reactorId);
    formData.append("loc_id", location);
    formData.append("status", status);
    formData.append("oee", oee);
  
    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/remark`, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "ngrok-skip-browser-warning": "true",
        },
        body: formData.toString(),
      });
  
      if (res.ok) {
        alert("Remark added successfully.");
      } else {
        console.error(await res.text());
        alert("Failed to add remark.");
      }
    } catch (err) {
      console.error(err);
      alert("Error adding remark.");
    }
  };
  
  return (
    <>
      <div className="bg-blue-700 text-white p-4 mt-4 absolute top-22 w-full left-0 bottom-0 overflow-y-auto">
        <h4 className="font-semibold text-lg mb-2 flex items-center gap-1">
          <FileText
            size={20}
            strokeWidth={1}
            fill="orange"
            stroke="white"
            className="cursor-pointer"
            onClick={() => setToggleRemark(!toggleRemark)}
          />
          Remark
        </h4>

        {Object.entries(transformedRemarks).map(([category, items], idx) => {
          const isOpen = categoryToggles[category] || false;

          const toggleCategory = () => {
            setCategoryToggles((prev) => ({
              ...prev,
              [category]: !prev[category],
            }));
          };

          return (
            <div key={idx} className="mb-2">
              <button
                className="flex items-center w-full font-medium gap-2"
                onClick={toggleCategory}
              >
                {isOpen ? <ChevronLeft size={16} /> : <ChevronDown size={16} />}
                <span>{category}</span>
              </button>

              {isOpen && (
                <ul className="ml-4 mt-2 space-y-1">
                  {items.map((remark, i) => {
                    const checkboxId = `${category}-${i}`;
                    return (
                      <li key={i} className="flex items-start">
                        <label
                          htmlFor={`${reactorId.replace(
                            /\s/g,
                            ""
                          )}__${checkboxId}`}
                          className="flex items-start cursor-pointer"
                        >
                          <input
                            type="radio"
                            id={`${reactorId.replace(
                              /\s/g,
                              ""
                            )}__${checkboxId}`}
                            className="mt-1 mr-2"
                            name={reactorId.replace(/\s/g, "")}
                            onChange={() =>
                              setSelectedRemark({
                                remark_id: remark.remark_id,
                                remark_category_id: remark.remark_category_id,
                                problem: remark.remark,
                              })
                            }
                          />

                          <span className="text-sm">{remark.remark}</span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}

        <button
          onClick={handleAddRemark}
          className="mt-4 bg-blue-900 px-3 py-1 text-sm rounded hover:bg-blue-800 transition w-full py-2"
        >
          Add Remark
        </button>
      </div>
    </>
  );
};

export default RemarksCard;
