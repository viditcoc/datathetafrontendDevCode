import { useLocation } from "react-router-dom";

export default function useDashboardParams() {
  const location = useLocation();
  const urlParams = new URLSearchParams(location.search);
  const equipmentId = urlParams.get("equipmentId") || urlParams.get("locationId") || null;
  const itemId = urlParams.get("itemId");
  const urlType = urlParams.get("equipmentId") != null ? "equipment" : "location";

  return { equipmentId, itemId, urlType };
}
