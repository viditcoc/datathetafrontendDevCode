import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "@store/context/AuthContext";
import { Checkbox, InputText2 } from "@hoc/UI";
import * as Switch from "@radix-ui/react-switch";
import { Eye, EyeOff } from "lucide-react";
import validator from "validator";

const SignInMethod = () => {
  const { user } = useContext(AuthContext);

  useEffect(() => {
    console.log("user", user);
  }, [user]);

  const [allowMarketing, setAllowMarketing] = useState(false);
  const [showResetModal, setShowResetModal] = useState(true);
  const [formError, setFormError] = useState("");

  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState({
    currentPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  const isStrongPassword = (password) =>
    validator.isStrongPassword(password, {
      minLength: 8,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
    });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const toggleShow = (field) => {
    setShowPassword((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handlePasswordReset = async (e) => {
    e.preventDefault();
    setFormError("");

    if (formData.newPassword !== formData.confirmPassword) {
      setFormError("New password and confirm password must match!");
      return;
    }
    if (!isStrongPassword(formData.newPassword)) {
      setFormError(
        "Password must be at least 8 characters long, and include an uppercase letter, number, and special character."
      );
      return;
    }

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/change-password`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            user_id: user.user_id || user.id,
            current_password: formData.currentPassword,
            new_password: formData.newPassword,
          }),
        }
      );

      if (!res.ok) throw new Error("Failed to change password");
      const response = await res.json();
      if(response.status_code == 0){
        setFormError(response.message || "Something went wrong.");
        return

      }
      alert("Password updated successfully");
      setShowResetModal(false);
      setFormData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error) {
      setFormError(error.message || "Something went wrong.");
    }
  };

  return (
    <div className="p-6 w-full mt-20">
      <h2 className="text-gray-500 font-normal mb-4 text-md">Sign-in Method</h2>
      <div className="bg-white shadow-sm p-6  w-full">
        {/* Email and Change button */}
        <div className="mb-4 ">
          <label className="block text-gray-500 text-sm mb-1">
            Email Address
          </label>
          <div className="flex items-center justify-between">
            <span className="text-gray-800 font-medium">{user.email}</span>
            <button className="bg-gray-100 text-gray-500 text-sm px-4 py-1 hidden">
              Change
            </button>
          </div>
        </div>

        {/* Password and Reset button */}
        <div className="mb-6">
          <label className="block text-gray-500 text-sm mb-1">Password</label>
          <div className="flex items-center justify-between">
            <span className="text-gray-800 font-semibold">************</span>
            <button
              className="bg-gray-100 text-gray-500 text-sm px-4 py-1 "
              onClick={() => setShowResetModal(true)}
            >
              Reset Password
            </button>
          </div>
        </div>

        {/* Secure Account */}
        <div className="hidden">
          <div className="border border-dashed border-blue-300 bg-blue-50  p-4 mb-6">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-blue-700 font-medium mb-1">
                  Secure Your Account
                </p>
                <p className="text-sm text-gray-600">
                  Two-factor authentication adds an extra layer of security to
                  your account. To log in, in addition you'll need to provide a
                  6 digit code.
                </p>
              </div>
              <button className="bg-blue-600 text-white text-sm px-4 py-1 ">
                Enable
              </button>
            </div>

            {/* Communication */}
            <div className="flex space-x-6 items-center mb-6">
              <span className="text-gray-700 font-medium">Communication</span>
              <label className="flex items-center space-x-1">
                <Checkbox />
                <span className="text-sm">Email</span>
              </label>
              <label className="flex items-center space-x-1">
                <Checkbox />
                <span className="text-sm">Phone</span>
              </label>
            </div>
          </div>

          {/* Allow Marketing */}
          <div className="flex items-center space-x-4">
            <span className="text-gray-700 font-medium">Allow Marketing</span>
            <Switch.Root
              className="w-10 h-5 bg-gray-300 rounded-full data-[state=checked]:bg-blue-600 relative"
              checked={allowMarketing}
              onCheckedChange={setAllowMarketing}
            >
              <Switch.Thumb className="block w-5 h-5 bg-white rounded-full shadow transition-transform translate-x-0 data-[state=checked]:translate-x-5" />
            </Switch.Root>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showResetModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <form className="bg-white p-6  shadow-lg w-96" autoComplete="off" onSubmit={handlePasswordReset}>
                <h3 className="text-lg font-semibold mb-4">Reset Password</h3>

                {["currentPassword", "newPassword", "confirmPassword"].map(
                  (field) => (
                    <div key={field} className="mb-4 relative">
                      <label className="mb-2 text-sm">
                      {
                          field === "currentPassword"
                            ? "Current Password"
                            : field === "newPassword"
                            ? "New Password"
                            : "Confirm Password"
                        }
                      </label>
                      <InputText2
                        required
                        name={field}
                        value={formData[field]}
                        onChange={handleChange}
                        autocomplete="off"
                        placeholder={
                          field === "currentPassword"
                            ? "Current Password"
                            : field === "newPassword"
                            ? "New Password"
                            : "Confirm Password"
                        }
                        type={showPassword[field] ? "text" : "password"}
                      />
                      <button
                        type="button"
                        className="absolute right-2 top-8 text-xs text-gray-500"
                        onClick={() => toggleShow(field)}
                      >
                        {showPassword[field] ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  )
                )}
                {formError && (
                  <div className="text-sm text-red-600 mb-3">{formError}</div>
                )}
                <div className="flex justify-end gap-2">
                  <button
                    className="px-4 py-2 text-gray-600 bg-gray-100 "
                    onClick={() => {
                      setShowResetModal(false);
                      setFormError("");
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    className="px-4 py-2 bg-blue-600 text-white "
                     type="submit"
                  >
                    Save
                  </button>
                </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default SignInMethod;
