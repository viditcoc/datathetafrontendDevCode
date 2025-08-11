import { useMemo, useState, useEffect } from "react";
import { Title } from "@hoc/UI";
import EquipmentCard from "@hoc/EquipmentCard";
import { useEquipmentStore } from "@store/equipmentStore";
import ItemDataProcessor from "@components/common/ItemDataProcessor";

const EquipmentOverview = ({ selectedEquipment }) => {
  const { equipments } = useEquipmentStore();
  const [showContent, setShowContent] = useState(false);

  const [fetchedItemData, setFetchedItemData] = useState([]);
  const [processedItems, setProcessedItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const selectedEquipmentData = useMemo(() => {
    if (!equipments || !selectedEquipment) return [];
    return equipments.filter((x) => x.equipment_id === selectedEquipment);
  }, [equipments, selectedEquipment]);

  useEffect(() => {
    setFetchedItemData([]);
    setProcessedItems([]);

    const fetchItemData = async () => {
      setLoading(true);
      setError(null);

      const equipment = equipments.find(
        (x) => x.equipment_id === selectedEquipment
      );
      if (!equipment || !equipment.items?.length) {
        setFetchedItemData([]);
        setProcessedItems([]);
        setLoading(false);
        return;
      }

      try {
        const fetchPromises = equipment.items.map(async (item) => {
          const response = await fetch(
            `${import.meta.env.VITE_API_BASE_URL}/item_data/${item.item_id}`,
            {
              method: "GET",
              headers: {
                accept: "application/json",
                "User-Agent": "PostmanRuntime/7.42.0",
                "ngrok-skip-browser-warning": "true",
              },
              mode: "cors",
              credentials: "omit",
            }
          );

          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }

          const responseData = await response.json();
          return {
            item_id: item.item_id,
            item_name: item.item_name,
            data: responseData.data,
          };
        });

        let fetchedData = await Promise.all(fetchPromises);
        fetchedData = fetchedData.filter((x) => x.data.length !== 0);

        setFetchedItemData(fetchedData.length ? fetchedData : []);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError(`Failed to fetch data: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    if (selectedEquipment) {
      fetchItemData();
    } else {
      setFetchedItemData([]);
      setProcessedItems([]);
      setLoading(false);
    }
  }, [selectedEquipment, selectedEquipmentData]);

  useEffect(() => {
    setShowContent(false); // reset on every selection

    const timeout = setTimeout(() => {
      setShowContent(true); // show UI only after short delay
    }, 300); // 300ms debounce

    return () => clearTimeout(timeout);
  }, [selectedEquipment]);

  useEffect(() => {
    const processData = async () => {
      if (!loading && fetchedItemData.length > 0) {
        const processedData = await ItemDataProcessor(fetchedItemData);
        if (processedData.length === 0) return;

        const newItems = selectedEquipmentData.flatMap((equipment) =>
          (equipment.items || []).reduce((acc, item) => {
            const match = processedData.find((a) => a.item_id === item.item_id);
            if (!match) return acc;
            acc.push({
              id: item.item_id,
              name: item.item_name,
              location: item.location_name,
              loc_id: item.loc_id,
              status: match.status || "Unknown",
              performance: match.averagePerformance
                ? Number(match.averagePerformance).toFixed(2)
                : 0,
              utilization: match.activehours
                ? Number(match.activehours).toFixed(0)
                : 0,
            });
            return acc;
          }, [])
        );

        setProcessedItems(newItems);
      }
    };

    processData();
  }, [fetchedItemData, loading, selectedEquipmentData]);

  useEffect(()=>{
    console.log("processedItems",processedItems)
  },[processedItems])
  return (
    <div className="flex-1 p-4">
      <div className="flex justify-between items-center mb-4">
        <Title content="Equipment Performance Overview" />
      </div>
      {!showContent ? (
        <div>Loading...</div>
      ) : error ? (
        <div className="text-red-500">{error}</div>
      ) : loading ? (
        <div>Loading...</div>
      ) : fetchedItemData.length === 0 ? (
        <div>No Data</div>
      ) : processedItems.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 space-y-2 max-h-[90%] overflow-y-auto">
          {processedItems.map((item) => (
            <EquipmentCard
              key={item.id}
              id={item.id}
              name={item.name}
              status={item.status}
              location={item.location}
              loc_id={item.loc_id}
              performance={item.performance}
              utilization={item.utilization}
            />
          ))}
        </div>
      ) : (
        <div>Processing data...</div>
      )}
    </div>
  );
};

export default EquipmentOverview;
