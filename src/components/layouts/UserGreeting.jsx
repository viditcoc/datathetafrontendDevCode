import { useState, useEffect } from "react";
import logo from '@assets/logo.svg';
import { useNavigate } from "react-router-dom";
// import AddNewEquipmentModal from "@components/layouts/AddNewEquipmentModal";
import { useUsersStore } from '@store/usersStore';
import { useEquipmentStore } from '@store/equipmentStore';
import { useLocationStore } from '@store/locationStore';
import {useRolesStore} from '@store/rolesStore';
import { useFilteredUsersLength } from '@hooks/useFilteredUsersLength';
 

import { Plus, MapPin, Users, AppWindow } from "lucide-react";
const UserGreeting = () => {
  const {selectedLocation}= useLocationStore();
  const {roles, fetchRoles} = useRolesStore();
  const navigate = useNavigate();
  const {equipments} = useEquipmentStore();
  const {users} = useUsersStore();
  const {locations} = useLocationStore();
  const [user, setUser] = useState({});
   const [filteredUsers, setFilteredUsers] = useState([]);


  useFilteredUsersLength(users, selectedLocation, setFilteredUsers);

  
  
  useEffect(()=>{
    setUser(JSON.parse(localStorage.getItem("user")));
    fetchRoles();
  },[]);

  useEffect(() => {
    if (roles.length) {
      setUser((prev) => ({
        ...prev,
        role: roles.find((e) => e.id === user.role_id)?.role || "Super Admin",
      }));
    }
  }, [roles]);
  

  const handleTabNavigation = (tab) => {
    // navigate('allStats');
    navigate(`allStats?tab=${tab}`);
  };
  return (
    <>
      <div className="px-4">
        {/* bg-gradient-to-r from-blue-900 to-blue-800  */}
        <div className="bg-greeting text-white p-6  flex justify-between items-center">
          <div className="flex  space-x-4 flex-col items-start w-1/5">
            <div className="h-15 flex">
              {/* <span className="text-teal-400 font-bold text-2xl">SIEMENS</span> */}
              <img src={logo}  className="w-40 object-contain mx-auto " />
            </div>
            <div className="w-full">
              <p className="text-xl font-normal">Welcome back,</p>
              <h2 className="text-4xl font-bold uppercase  max-w-[calc(100%_-_10px)] overflow-hidden text-ellipsis inline-block truncate">{user.firstname}</h2>
              <p className="text-xl font-thin">{user.role}</p>
            </div>
          </div>
          <div className="flex space-x-20 text-left">
            <div>
              <p>Equipment</p>
              <p className="text-6xl font-light font-extrabold my-2">{equipments.length}</p>
              <button
                onClick={() => {
                  handleTabNavigation("Equipments");
                }}
                className="mt-4 px-2 py-1 bg-transparent border border-white rounded-lg flex gap-2 h-10 items-center text-normal"
              >
                <AppWindow strokeWidth={1.5} size={20} /> See All
              </button>
            </div>
            <div>
              <p>Locations</p>

              <p className="text-6xl font-light font-extrabold my-2">{locations.length}</p>
              <button
                onClick={() => {
                  handleTabNavigation("Locations");
                }}
                className="mt-4 px-2 py-1 bg-transparent border border-white rounded-lg flex gap-2 h-10 items-center text-normal"
              >
                <MapPin strokeWidth={1.5} size={20} /> See All
              </button>
            </div>
            <div>
              <p>Team</p>

              <p className="text-6xl font-light font-extrabold my-2">{users.length}</p>
              <button
                onClick={() => {
                  handleTabNavigation("Team");
                }}
                className="mt-4 px-2 py-1 bg-transparent border border-white rounded-lg flex gap-2 h-10 items-center text-normal"
              >
                <Users strokeWidth={1.5} size={20} /> See All
              </button>
            </div>
          </div>
          <div className="text-right">
            <div
              className="flex flex-col gap-2 items-center bg-blue-100/70 text-blue-700 py-6 p-10 rounded-lg cursor-pointer"
              onClick={() => navigate("addEquipment")}
            >
              <Plus size={30} />
              <h3 className="text-xl font-light">Add Equipment & Item</h3>
              <p className="text-sm text-gray-500">
                Click here to onboard new equipment
              </p>
            </div>
            {/* <p className="font-bold mb-6">SUPER ADMIN</p>
            <p className="text-sm mb-2">UTC 2025-03-17T09:36:34Z</p>
            <p className="text-sm mb-2">2nd Shift: 09:00:00 - 21:00:00</p>
            <p className="text-sm mb-2">Shift Time Left: 19:05:03</p> */}
          </div>
        </div>
      </div>

      {/* {isOpenAddNewEq && 
      <AddNewEquipmentModal
        onClose={() => setIsOpenAddNewEq(false)}
     
      />
      } */}

      {/* {isOpenLocation && 
      <LocationsModal
        onClose={() => setIsLocationOpen(false)}
        title="List of Location"
        totalLocations={50}
        supervisedLocations={30}
      />
      } */}

      {/* {isOpenEquipment && 
      <EquipmentsModal
        onClose={() => setIsOpenEquipment(false)}
        title="List of Equipment's"
        totalLocations={50}
        supervisedLocations={30}
      />
      } */}
    </>
  );
};

export default UserGreeting;
