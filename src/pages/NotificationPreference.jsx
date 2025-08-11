import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { useEquipmentStore } from "@store/equipmentStore";

import { CircleChevronLeft } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { ToggleSwitch, Checkbox } from "@hoc/UI";

const NotificationPreference = ({ onClose }) => {
  const navigate = useNavigate();
  const { equipments } = useEquipmentStore();

  const isNotificationPreference =
    location.pathname === "/landingpage/notificationPreference";
  const [onlineNotifications, setOnlineNotifications] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [loading, setLoading] = useState(false);
  const [reactorSettings, setReactorSettings] = useState([
    {
      name: "Agitators",
      frequency: "Daily",
      communication: { online: true, email: true },
    },
  ]);

  const [itemPreferences, setItemPreferences] = useState([]);

  useEffect(() => {
    if (!equipments || equipments.length === 0) return;

    const equipmentItems = equipments.flatMap((eq) =>
      eq.items.map((item) => ({
        ...item,
        equipment_name: eq.equipment_name,
        selected: false,
        frequency: "",
        communication: { online: true, email: false },
      }))
    );

    setItemPreferences(equipmentItems);
  }, [equipments]);

  const [selectAll, setSelectAll] = useState(false);

  const toggleItemSelect = (index) => {
    const updated = [...itemPreferences];
    updated[index].selected = !updated[index].selected;
    setItemPreferences(updated);
  };

  const updateFrequency = (index, value) => {
    const updated = [...itemPreferences];
    updated[index].frequency = value;
    setItemPreferences(updated);
  };

  const toggleComm = (index, type) => {
    const updated = [...itemPreferences];
    updated[index].communication[type] = !updated[index].communication[type];
    setItemPreferences(updated);
  };

  const handleSelectAll = () => {
    const newValue = !selectAll;
    setSelectAll(newValue);

    const updated = itemPreferences.map((item) => ({
      ...item,
      selected: newValue,
      communication: newValue
        ? { online: true, email: true }
        : { online: false, email: false },
    }));
    setItemPreferences(updated);
  };

  const handleFrequencyChange = (index, value) => {
    const updatedSettings = [...reactorSettings];
    updatedSettings[index].frequency = value;
    setReactorSettings(updatedSettings);
  };

  const handleCommunicationChange = (index, type) => {
    const updatedSettings = [...reactorSettings];
    updatedSettings[index].communication[type] =
      !updatedSettings[index].communication[type];
    setReactorSettings(updatedSettings);
  };

  const handleSave = () => {
    const payload = itemPreferences
      .filter((item) => item.selected)
      .map((item) => ({
        item_id: item.item_id,
        frequency: item.frequency,
        online: item.communication.online,
        email: item.communication.email,
      }));

    console.log("Saving payload:", payload);

    // TODO: Make API call with payload here

    // onClose();
  };

  const toggleOnline = () => {};

  return (
    <>
      {isNotificationPreference ? (
        <div className="w-full h-[calc(100vh_-_150px)] z-50 flex mb-20">
          <div className="bg-white  p-6 relative">
            {/* Header */}
            <div className="flex justify-between items-center  pb-2 mb-4">
              <div className="flex items-center space-x-4">
                <button
                  className="text-gray-400"
                  onClick={() => navigate("/landingpage")}
                >
                  <CircleChevronLeft className="w-6 h-6" />
                </button>
                <h1 className="text-2xl">Notification Preferences</h1>
              </div>
            </div>

            {/* Body */}
            <div className="flex h-full">
              {/* Left Section: Toggles */}
              <div className="w-1/3 pr-4 border-r">
                <p className="text-sm text-gray-500 mb-4">
                  Online notifications are enabled by default for the selected
                  attributes. You can completely disable or enable with the
                  toggle button.
                </p>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Online notifications</span>

                    <div className="flex items-center space-x-2">
                      <ToggleSwitch
                        checked={false}
                        onChange={toggleOnline}
                        label={""}
                        loading={loading}
                      />
                      <span className="ml-2 text-sm font-medium text-gray-700">
                        {onlineNotifications ? "Enable" : "Disable"}
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Email notifications</span>
                    <div className="flex items-center space-x-2">
                      <ToggleSwitch
                        checked={false}
                        onChange={toggleOnline}
                        label={""}
                        loading={loading}
                      />

                      <span className="ml-2 text-sm font-medium text-gray-700">
                        {emailNotifications ? "Enable" : "Disable"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-xs text-gray-500 mt-2 hidden">
                  © DataTheta 2025. All rights reserved. Reach out to{" "}
                  <a
                    href="mailto:support@xyz@datatheta.com"
                    className="text-red-600"
                  >
                    support@xyz@datatheta.com
                  </a>{" "}
                  for technical support.
                </div>
              </div>

              {/* Right Section: Table */}
              <div className="flex-1 pl-6 overflow-auto">
                {/* Header Row */}
                <div className="flex  border-b pb-3 mb-4 text-sm text-gray-700 gap-4 items-center">
                  <div
                    className="flex w-1/4 items-center gap-2 cursor-pointer select-none"
                    onClick={handleSelectAll}
                  >
                    <Checkbox
                      id="selectAll"
                      checked={selectAll}
                      onChange={handleSelectAll}
                    />
                    <span className="text-base font-medium text-gray-700">
                      Select All
                    </span>
                  </div>

                  <div className="w-1/4">
                    <div className="text-base font-semibold text-black">
                      Frequency
                    </div>
                    <div className="text-sm text-gray-400">
                      Select frequency Daily, Weekly or Monthly from dropdown
                    </div>
                  </div>

                  <div className="w-1/4">
                    <div className="text-base font-semibold text-black">
                      Communication
                    </div>
                    <div className="text-sm text-gray-400">
                      Select mode of communication
                    </div>
                  </div>
                </div>

                {/* Item Rows */}
                {itemPreferences.map((item, index) => (
                  <div
                    key={item.item_id}
                    className="flex items-center  gap-4 py-2  mb-2"
                  >
                    <div className="flex w-1/4 items-center ">
                      <Checkbox
                        id={`select-${item.item_id}`}
                        checked={item.selected}
                        onChange={() => toggleItemSelect(index)}
                      />
                      <span
                        className="ml-2 text-sm text-gray-700 w-auto cursor-pointer select-none"
                        onClick={() => toggleItemSelect(index)}
                      >
                        {item.item_name}
                      </span>
                    </div>

                    <div className="w-30 mr-30">
                      <select
                        className="border border-gray-300 px-3 py-2 text-sm text-gray-700 w-full"
                        value={item.frequency}
                        onChange={(e) => updateFrequency(index, e.target.value)}
                      >
                        <option value="">Select</option>
                        <option value="Daily">Daily</option>
                        <option value="Weekly">Weekly</option>
                        <option value="Monthly">Monthly</option>
                      </select>
                    </div>

                    <div className="w-1/4 flex items-center gap-4">
                      <label className="flex items-center gap-1 text-sm font-medium text-blue-800 select-none">
                        <Checkbox
                          id={`online-${item.item_id}`}
                          checked={item.communication.online}
                          onChange={() => toggleComm(index, "online")}
                        />
                        Online
                      </label>
                      <label className="flex items-center gap-1 text-sm font-medium text-gray-500 select-none">
                        <Checkbox
                          id={`email-${item.item_id}`}
                          checked={item.communication.email}
                          onChange={() => toggleComm(index, "email")}
                        />
                        Email
                      </label>
                    </div>
                  </div>
                ))}

                {/* Save Button */}
                <button
                  onClick={handleSave}
                  className="mt-6 bg-blue-800 hover:bg-indigo-500 text-white px-6 py-2"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <Outlet />
      )}
    </>
  );
};

export default NotificationPreference;
