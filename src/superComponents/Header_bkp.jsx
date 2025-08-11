import React, { useState } from "react";
 
import { useNavigate } from 'react-router-dom';

import {
  ChevronDown,
  BellDot,
  SlidersHorizontal,
  LayoutDashboard,
  Eye,
  BarChart,
  Gauge,
  Clock,
  Brain,
} from "lucide-react";
import UserProfileDropdown from "@components/common/userProfileDropdown";

const Header = ({ handleLogout, setSeletHeaderTab, seletHeaderTab }) => {
   
  const [isOpenNotification, setIsOpenNotification] = useState(false);
  const navigate = useNavigate();
  const navItems = [
    { name: "overview", label: "Overview", icon: Eye },
    { name: "comparison", label: "Comparison", icon: BarChart },
    { name: "utilization", label: "Utilization", icon: Gauge },
    { name: "current-status", label: "Current Status", icon: Clock },
    { name: "what-if-analysis", label: "What-if Analysis", icon: Brain },
  ];

  if(userType == 1){
   navItems.push({ name: "dashboard", label: "Dashboard", icon: LayoutDashboard })
  }

  return (
    <header className="bg-white p-4 flex justify-between items-center border-b border-gray-200">
      <div className="flex items-center space-x-6 w-full">
        <a href="/landingpage" className="text-teal-500 font-bold text-2xl">
          SMM
        </a>
        <nav className="flex space-x-4 items-center justify-between w-full px-20">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => item.name == "dashboard" ? navigate('/landingpage') :  setSeletHeaderTab(item.name)}
              className={`text-sm font-medium flex items-center px-3 py-1 rounded-full ${
                seletHeaderTab === item.name
                  ? "bg-blue-900 text-white"
                  : "text-blue-900 hover:underline"
              }`}
            >
              <item.icon size={16} className="mr-1" />
              {item.label}
            </button>
          ))}
        </nav>
      </div>
      <div className="flex items-center space-x-4">
        <button onClick={() => setIsOpenNotification(true)} className="p-1">
          <BellDot size={20} strokeWidth={1.5} />
        </button>
        <button className="p-1">
          <SlidersHorizontal size={20} strokeWidth={1.5} />
        </button>
        <UserProfileDropdown handleLogout={handleLogout} />
      </div>
    </header>
  );
};

export default Header;
