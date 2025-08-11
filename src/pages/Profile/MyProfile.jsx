import React, { useState, useEffect, useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { InputText2, FilterDropdown2, ButtonOutline } from "@hoc/UI";
import { CircleChevronLeft, RotateCw } from "lucide-react";
import EquipmentModal from "@components/modal/EquipmentModal";
import LocationModal from "@components/modal/LocationModal";
import { useDesignationStore } from "@store/designationStore";
import useFetchUsers from "@hooks/useFetchUsers";
import { AuthContext } from "@store/context/AuthContext";
import validator from "validator";
import { Eye, EyeOff, UserRoundPen } from "lucide-react";

const MyProfile = ({ onClose }) => {
  const { user } = useContext(AuthContext);
  const { designations, fetchDesignations } = useDesignationStore();
  const { users, fetchUsers } = useFetchUsers();

  useEffect(() => {
    fetchDesignations();
    fetchUsers(user.id);
  }, []);

  
  const [userLoading, setUserLoading] = useState(false);
  const [userError, setUserError] = useState(false);
  const [userSuccess, setUserSuccess] = useState(false);

  const [openEquipmentModal, setOpenEquipmentModal] = useState(false);
  const [openLocationModal, setOpenLocationModal] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const editingUser = location.state?.user;

  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    password: "",
    confirmPassword: "",
  });

  const [displayData, setDisplayData] = useState({
    email: "",
    designation: "",
    location: "",
    equipment: "",
    role: "",
  });

  useEffect(() => {
    console.log("users", users);
  }, [users]);

  useEffect(() => {
    console.log("designations", user.id, users, designations, designations.find(x => x.id == users.designation_id)?.designation || "",);
    setFormData({
      firstname: users.firstname || "",
      lastname: users.lastname || "",    
    });

    setDisplayData({
      firstname: users.firstname || "1",
      lastname: users.lastname || "1",
      email: users.email || "",
      designation: designations.find(x => x.id == users.designation_id)?.designation || "",
      location:
        typeof users.locations === "string"
          ? users.locations.split("|").filter((id) => id)
          : Array.isArray(users.locations)
          ? users.locations
          : [],
      equipment:
        typeof users.items === "string"
          ? users.items.split("|").filter((id) => id)
          : Array.isArray(users.items)
          ? users.items
          : [],
      role: users.role_id,
    });
  }, [users, designations]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

 
 

  return (
    <>
      <div className="bg-indigo-100 p-6 w-full h-screen">
        <div className="flex flex-col justify-between">
          <div className="m-10 max-w-6xl w-full rounded-lg">
            {/* Header Section */}
            <div className="flex justify-between items-center mb-10">
              <div className="flex items-center space-x-4">
                <button className="text-gray-400" onClick={() => navigate(-1)}>
                  <CircleChevronLeft className="w-6 h-6" />
                </button>
                <h1 className="text-2xl">My Profile</h1>
                &nbsp;&nbsp;&nbsp;
                <ButtonOutline
                  value={
                    <>
                      <UserRoundPen size="15" /> Edit Profile
                    </>
                  }
                  addtionalClass={"flex items-center gap-2"}
                  onClick={() => navigate("/editProfile")}
                />
              </div>
            </div>
            <div className="flex">
              {/* Left Side: Form */}
              <div className="w-1/2 space-y-3">
                <h3 className="text-sm font-normal text-gray-700 mb-3">
                  User Details
                </h3>
                <div className="grid grid-cols-2 gap-6">
                  <InputText2
                    placeholder="First Name*"
                    name="firstname"
                    value={formData.firstname}
                    onChange={handleInputChange}
                    disabled
                  />
                  <InputText2
                    placeholder="Last Name*"
                    name="lastname"
                    value={formData.lastname}
                    onChange={handleInputChange}
                    disabled
                  />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <InputText2
                    placeholder="Email ID*"
                    name="email"
                    value={displayData.email}
                    disabled
                  />

                  <InputText2
                     
                    name="designation"
                    value={displayData.designation}
                    disabled
                  />
                </div>
                 
                <h3 className="text-sm font-normal text-gray-700 mb-3 mt-10">
                  Assigned Locations and Equipments
                </h3>
                <div className="flex grid-cols-2 gap-20">
                  <div className="">
                    Locations
                    <ul className="mt-4">
                      {displayData.location ? (
                        displayData.location.map((x) => (
                          <li key={x} className="text-sm text-blue-800">
                            {x}
                          </li>
                        ))
                      ) : (
                        <span className="text-sm text-gray-500">
                          No Location Selected
                        </span>
                      )}
                    </ul>
                  </div>
                  <div className="">
                    Equipments
                    <ul className="mt-4">
                      {displayData.equipment ? (
                        displayData.equipment.map((x) => (
                          <li key={x} className="text-sm text-blue-800">
                            {x}
                          </li>
                        ))
                      ) : (
                        <span className="text-sm text-gray-500">
                          No Equipment Selected
                        </span>
                      )}
                    </ul>
                  </div>
                </div>
              </div>

              
            </div>
          </div>

         
        </div>
      </div>
 
    </>
  );
};

export default MyProfile;
