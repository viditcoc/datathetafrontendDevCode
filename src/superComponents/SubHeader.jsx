import { useState, useEffect } from "react";
import { ButtonOutline, Button2 } from "@hoc/UI";
import { useNavigate } from "react-router-dom";
import { RotateCw } from "lucide-react";
import EquipmentModal2 from "@components/modal/EquipmentModal2";
import LocationModal2 from "@components/modal/LocationModal2";
import useDashboardParams from "@hooks/useDashboardParams";

const SubHeader = ({ title, isChangeEquipment, isChangeLocation, isRefresh }) => {
  const [openEqModal, setOpenEqModal] = useState(false);
  const [openLocationModal, setLocationModal] = useState(false);
  const [selectedEq, setSelectedEq] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  
  const navigate = useNavigate();

  const [dateTime, setDateTime] = useState("");

  useEffect(() => {
    const now = new Date();
    const date = now
      .toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      })
      .replace(/\//g, "");
    const time = now.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    setDateTime(`${date} | ${time}`);
  }, []);

  const changeEquipment = () => {    
    setOpenEqModal(true);
  };

 
  const { equipmentId, itemId, urlType } = useDashboardParams();
 

  const refreshReactor = () => {
    localStorage.removeItem("equipments");
    localStorage.removeItem("users");
    localStorage.removeItem("locations");

    window.location.reload();
  };
  useEffect(() => {
    if (selectedEq?.equipment_id) {
      navigate(`/dashboard?equipmentId=${selectedEq.equipment_id}`);

      window.location.reload();
    }
  }, [selectedEq, navigate]);

  useEffect(() => {
    if (selectedLocation?.id) {
      navigate(`/dashboard?locationId=${selectedLocation.id}`);

      window.location.reload();
    }
  }, [selectedLocation, navigate]);


  

  return (
    <>
      <div className="mb-4 flex justify-between border-b border-blue-700 py-3">
        <h1 className="text-3xl font-semibold flex items-center gap-5 text-blue-900 justify-between">
          {title}
        </h1>
        <div className="flex gap-3">
          {isChangeLocation != 0 &&
          <ButtonOutline value="Change Location" onClick={()=> setLocationModal(true)} />
        }

          {isChangeEquipment && (
            <ButtonOutline value="Change Equipment" onClick={changeEquipment} />
          )}
          {isRefresh == null || isRefresh && 
          <div className="flex items-center gap-2">
            <div className="flex flex-col text-right">
              <small className="text-gray-400">Last refreshed:</small>
              <p className="text-gray-500">{dateTime}</p>
            </div>
            <RotateCw
              strokeWidth={1}
              stroke="#666"
              onClick={refreshReactor}
              className="cursor-pointer"
            />
          </div>
          }
        </div>
      </div>

      {openEqModal && (
        <EquipmentModal2
          onClose={() => setOpenEqModal(false)}
          setSelectedEq={setSelectedEq}
          selectedEquipmentID={equipmentId}
        />
      )}
         {openLocationModal && (
        <LocationModal2
          onClose={() => setLocationModal(false)}
          setSelectedLocation={setSelectedLocation}
          selectedLocationID={equipmentId}
        />
      )}


    </>
  );
};

export default SubHeader;
