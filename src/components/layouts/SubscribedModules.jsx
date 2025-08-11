import React, {useEffect} from 'react';
import { BarChart2, List, Settings, Clock, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// SubscribedModules Component
const SubscribedModules = ({selectedEquipment }) => {
  const navigate = useNavigate();
  

  const tabs = [
    { name: "overview", icon: <BarChart2 className="w-5 h-5 mr-2" /> },
    { name: "comparison", icon: <List className="w-5 h-5 mr-2" /> },
    { name: "utilization", icon: <Settings className="w-5 h-5 mr-2" /> },
    { name: "current-status", icon: <Clock className="w-5 h-5 mr-2" /> },
    { name: "what-if-analysis", icon: <Search className="w-5 h-5 mr-2" /> },
  ];


  const toDashboard=(tab)=>{
    localStorage.setItem("seletHeaderTab",tab.name);
    navigate(`/dashboard?equipmentId=${selectedEquipment}`);

  }

  return (
    <div className="mx-4 bg-indigo-100 mb-2">
      <div className="flex items-center px-6 py-2">
        <h2 className=" font-semibold text-blue-600">Subscribed Modules:</h2>
        <div className="flex space-x-4 mx-10">
          {tabs.map((tab, index) => (
            <button
              key={index}
              className={`flex items-center px-4 py-2 font-normal rounded-md transition-colors duration-200 text-blue-600 capitalize`}
              onClick={()=>toDashboard(tab)}
            >
              {tab.icon}
              {tab.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

 

export default SubscribedModules;