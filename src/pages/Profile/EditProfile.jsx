import userImage from "@assets/user.png";
import { CircleChevronLeft, UserRoundPen } from "lucide-react";
import React, { useState, useEffect, useContext } from "react";
import useFetchUsers from "@hooks/useFetchUsers";
import Dropzone from "react-dropzone";
import { AuthContext } from "@store/context/AuthContext";
import { useNavigate } from "react-router-dom";
import ProfileFormFields from "@components/common/ProfileFormFields";
import formFields from "@config/formFields";
import { validateForm } from "@utils/validateForm";
import SignInMethod from "./SignInMethod";

const EditProfile = () => {
  const [userError, setUserError] = useState(null);
  const [userSuccess, setUserSuccess] = useState(null);
  const { user, setUser } = useContext(AuthContext);
  const [formData, setFormData] = useState({});
  const [fields, setFields] = useState(formFields);
  const { fetchUsers, users } = useFetchUsers();
  const [initialFormData, setInitialFormData] = useState({});
  const navigate = useNavigate();
  const [userLoading, setUserLoading] = useState(false);

  const userKeyMap = {
    profile_picture_url: "profile_picture_url",
    postalCode: "postal_code",
  };

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const [languagesRes, timezonesRes, countriesRes] = await Promise.all([
          fetch(`${import.meta.env.VITE_API_BASE_URL}/languages`).then((res) =>
            res.json()
          ),
          fetch(`${import.meta.env.VITE_API_BASE_URL}/timezones`).then((res) =>
            res.json()
          ),
          fetch(`${import.meta.env.VITE_API_BASE_URL}/countries`).then((res) =>
            res.json()
          ),
        ]);

        // Map API responses to {label, value}
        const updatedFields = formFields.map((field) => {
          if (field.name === "language_id") {
            return {
              ...field,
              options: languagesRes.map((l) => ({
                label: l.language_name,
                value: l.language_id,
              })),
            };
          }
          if (field.name === "timezone_id") {
            return {
              ...field,
              options: timezonesRes.map((tz) => ({
                label: `${tz.timezone_name} (UTC ${tz.utc_offset / 3600})`,
                value: tz.timezone_id,
              })),
            };
          }
          if (field.name === "country_id") {
            return {
              ...field,
              options: countriesRes.map((c) => ({
                label: c.country_name,
                value: c.country_id,
              })),
            };
          }
          return field;
        });

        setFields(updatedFields);
      } catch (err) {
        console.error("Error fetching select options:", err);
      }
    };

    fetchOptions();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name, option) => {
    setFormData((prev) => ({ ...prev, [name]: option }));
  };

  const handleDrop = (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;
    const isValidType = [
      "image/png",
      "image/jpeg",
      "image/webp",
      "image/jpg",
    ].includes(file.type);
    const isValidSize = file.size <= 500 * 1024; // 500kb
    if (isValidType && isValidSize) {
      setFormData((prev) => ({ ...prev, profile_picture_url: file }));
    } else {
      alert("Only PNG/JPG files under 500KB allowed.");
    }
  };

  useEffect(() => {
    if (!user || fields.length === 0) return;

    const newDefaultFormData = fields.reduce(
      (acc, field) => {
        const userKey = userKeyMap[field.name] || field.name;
        const userValue = user[userKey];

        if (field.component === "Select") {
          // If userValue is null or undefined, just set empty
          if (userValue === null || userValue === undefined) {
            acc[field.name] = "";
          } else {
            // Handle both object {label,value} and numeric/string ID
            const id =
              typeof userValue === "object" ? userValue.value : userValue;
            const match = field.options.find((opt) => opt.value === id);
            acc[field.name] = match || "";
          }
        } else {
          acc[field.name] = userValue || "";
        }

        return acc;
      },
      { user_id: user.user_id || user.id }
    );

    setFormData(newDefaultFormData);
    setInitialFormData(newDefaultFormData);
  }, [user, fields]);

  const handleUserSubmit = async (e) => {
    e.preventDefault();
    setUserLoading(true);
    setUserError(null);
    setUserSuccess(null);

    // const error = validateForm(formData, fields);
    // if (error) {
    //   setUserError(error);
    //   setUserLoading(false);
    //   return;
    // }

    if (!formData.firstname?.trim()) {
      setUserError("First name is required");
      setUserLoading(false);
      return;
    }
    if (!formData.lastname?.trim()) {
      setUserError("Last name is required");
      setUserLoading(false);
      return;
    }
    if (!formData.user_id) {
      setUserError("User ID missing");
      setUserLoading(false);
      return;
    }

    try {
      const payload = new FormData();
      payload.append("user_id", formData.user_id);
      payload.append("firstname", formData.firstname);
      payload.append("lastname", formData.lastname);

      fields.forEach(({ name, component, visible = true }) => {
        if (!visible || ["user_id", "firstname", "lastname"].includes(name))
          return;

        const oldValue = initialFormData[name];
        const newValue = formData[name];

        if (
          JSON.stringify(oldValue) === JSON.stringify(newValue) ||
          newValue === "" ||
          newValue === null ||
          newValue === undefined
        ) {
          return;
        }

        if (name === "profile_picture_url") {
          // Only send if new image uploaded (File)
          if (typeof newValue !== "string") {
            payload.append(name, newValue);
          }
          return;
        }

        if (component === "Select" && newValue?.value) {
          payload.append(name, newValue.value);
        } else {
          payload.append(name, newValue);
        }
      });

      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/my_profile`,
        {
          method: "POST",
          body: payload,
          headers: {
            accept: "application/json",
            "ngrok-skip-browser-warning": "true",
          },
        }
      );

      if (!response.ok) throw new Error("Failed to update profile");

      const userId = formData.user_id || user?.id;

      if (!userId) {
        console.error("No user id to fetch");
        return;
      }

      await fetchUsers(userId);
 

      setUserSuccess("Profile updated successfully");
    } catch (err) {
      setUserError(err.message);
      console.error("Error updating profile:", err);
    } finally {
      setUserLoading(false);
    }
  };
  useEffect(() => {
    console.log("formData", formData);
  }, [formData]);



  useEffect(()=>{
    if(users.length || Object.keys(users).length){
    const mergedData = { ...users };

    mergedData.user_id = formData.user_id ||  user.id;
    // mergedData.profile_picture_url =
    //   updatedUser.profile_picture_url || null;

    ["language_id", "country_id", "timezone_id"].forEach((key) => {
      if (typeof mergedData[key] === "object" && mergedData[key]?.value) {
        mergedData[key] = mergedData[key].value;
      }
    });

    setUser(mergedData);
    localStorage.setItem("user", JSON.stringify(mergedData));
    setInitialFormData(mergedData);
  }
  },[users])
  return (
    <div className="bg-indigo-100 p-10 w-full h-screen flex">
      <div className="w-1/2 pr-12">
        <div className="flex justify-between items-center mb-10">
          <div className="flex items-center space-x-4">
            <button className="text-gray-400" onClick={() => navigate(-1)}>
              <CircleChevronLeft className="w-6 h-6" />
            </button>
            <h1 className="text-2xl">Edit Profile</h1>
          </div>
        </div>
        {formFields
          .filter(
            (f) => f.name === "profile_picture_url" && f.visible !== false
          )
          .map((field) => (
            <div className="flex items-center mb-6" key={field.name}>
              <div className="w-[270px] text-sm font-medium text-gray-700">
                Avatar
              </div>
              <div className="w-[50px] h-[50px] flex-none basis-[50px] bg-gray-400 rounded-full mr-4">
                {formData.profile_picture_url ? (
                  typeof formData.profile_picture_url === "string" ? (
                    <img
                      src={`${import.meta.env.VITE_API_BASE_URL}${
                        formData.profile_picture_url
                      }`}
                      alt="Avatar"
                      className="w-[50px] h-[50px] flex-none basis-[50px] object-cover rounded-full"
                    />
                  ) : (
                    <img
                      src={URL.createObjectURL(formData.profile_picture_url)}
                      alt="Avatar"
                      className="w-[50px] h-[50px] flex-none basis-[50px] object-cover rounded-full"
                    />
                  )
                ) : (
                  <div className="w-[50px] h-[50px] flex-none basis-[50px] bg-gray-400 rounded-full">
                    <img
                      src={userImage}
                      alt="Avatar"
                      className="w-[50px] h-[50px] flex-none basis-[50px] object-cover rounded-full"
                    />
                  </div>
                )}
              </div>

              <Dropzone onDrop={handleDrop} multiple={false}>
                {({ getRootProps, getInputProps }) => (
                  <div
                    {...getRootProps()}
                    className="border border-dashed border-gray-400 rounded-md p-4 text-center text-gray-500 cursor-pointer w-full"
                  >
                    <input {...getInputProps()} />
                    <p className="text-xs">
                      Drag and Drop
                      <br />
                      Allowed file types: png, jpg, webp. Max size 500KB
                    </p>
                  </div>
                )}
              </Dropzone>
            </div>
          ))}

        <div className="grid grid-cols-12 gap-x-4 gap-y-4 items-start">
          <ProfileFormFields
            fields={fields}
            formData={formData}
            handleChange={handleChange}
            handleSelectChange={handleSelectChange}
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-end space-x-4 mt-8 items-center">
          {userError && (
            <span className="text-sm text-red-700">{userError}</span>
          )}
          {userSuccess && (
            <span className="text-sm text-green-600">{userSuccess}</span>
          )}

          <button
            onClick={() => navigate(-1)}
            className="bg-gray-500 text-white px-6 py-1.5 font-light text-sm"
          >
            Cancel
          </button>
          <button
            onClick={handleUserSubmit}
            className="bg-blue-600 text-white px-6 py-1.5 font-light text-sm"
            disabled={userLoading}
          >
            {userLoading ? "Updating..." : "Save"}
          </button>
        </div>
      </div>
      <div className="w-full">
        <SignInMethod />
      </div>
    </div>
  );
};

export default EditProfile;
