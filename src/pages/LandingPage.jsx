import { useState, useContext } from "react";
import { Outlet } from "react-router-dom";
import Header from "@components/common/Header";
import UserGreeting from "@components/layouts/UserGreeting";
import MyEquipment from "@components/layouts/MyEquipment";
import PerformanceUpdates from "@components/layouts/PerformanceUpdates";
import EquipmentOverview from "@components/layouts/EquipmentOverview";
import { AuthContext } from "@store/context/AuthContext";
import SubscribedModules from "@components/layouts/SubscribedModules";
import { useLocation } from "react-router-dom";

function LandingPage() {
  const { logout } = useContext(AuthContext);
  const handleLogout = () => {
    logout();
  };
  const location = useLocation();
  const isLandingPage = location.pathname === "/landingpage";

  const [selectedEquipment, setSelectedEquipment] = useState("");
 
  return (
    <>
      <Header handleLogout={handleLogout} />

      {isLandingPage ? (
        <>
          <UserGreeting />
          <div>
            <SubscribedModules selectedEquipment={selectedEquipment} />
          </div>
          <div className="">
            <div className="flex gap-4 max-h-[60vh]">
              <MyEquipment setSelectedEquipment={setSelectedEquipment} selectedEquipment={selectedEquipment}/>
              <EquipmentOverview  selectedEquipment={selectedEquipment} key={selectedEquipment}/>
              <PerformanceUpdates />
            </div>
          </div>
        </>
      ) : (
        <Outlet /> 
      )}
    </>
  );
}

export default LandingPage;
