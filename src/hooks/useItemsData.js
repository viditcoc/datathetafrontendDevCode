import { useState } from "react";
import useDashboardParams from "@hooks/useDashboardParams";
import { useEquipmentStore } from "@store/equipmentStore";

 const useItemsData = ( ) => {
  const { equipments } = useEquipmentStore();

    const { equipmentId, itemId, urlType } = useDashboardParams();
  const [equipment, setEquipment] = useState([]);
  const [fetchedData, setFetchedData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchItemsData = async () => {
    if (!equipmentId || !equipments.length) return;

    setLoading(true);
    let __equipment, items;

    if (urlType === "location") {
      const locationID = equipmentId;
      const locBaseditems = [];

      for (const eq of equipments) {
        const filtered = eq.items.filter((item) => item.loc_id === locationID);
        if (filtered.length) locBaseditems.push(filtered);
      }

      __equipment = { location_id: locationID, items: locBaseditems.flat() };
    } else {
      __equipment = equipments.find((eq) => eq.equipment_id === equipmentId);
    }

    setEquipment(__equipment);
    items = __equipment.items;

    const ft = [];

    for (const item of items) {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_BASE_URL}/item_data/${item.item_id}`,
          {
            headers: {
              accept: "application/json",
              "ngrok-skip-browser-warning": "true",
            },
          }
        );
        const json = await response.json();
        ft.push({ item_id: item.item_id, item_name: item.item_name, loc_id: item.loc_id, data: json.data });
      } catch (err) {
        console.error(`Fetch failed for item ${item.item_id}`, err);
      }
    }

    setFetchedData(ft);
    setLoading(false);
  };

  return { fetchItemsData, equipment, fetchedData, loading, setLoading };
};
export default useItemsData;