import { useState } from "react";
import { Eye, EyeOff, CheckCircle } from "lucide-react";
import axiosInstance from "@api/axiosInstance";
import validator from "validator";

export default function ResetPassword({ onBack, token, isForcedReset }) {
  const [currentPassword, setCurrentPassword] = useState();
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Validation
    if (
      !validator.isStrongPassword(password, {
        minLength: 8,
        minLowercase: 1,
        minUppercase: 1,
        minNumbers: 1,
        minSymbols: 1,
      })
    ) {
      setError(
        "Password must be at least 8 characters and include uppercase, lowercase, number, and special character."
      );
      setLoading(false);
      return;
    }

    if (password !== password2) {
      setError("Passwords didn't match");
      setLoading(false);
      return;
    }

    try {
      
      if (isForcedReset) {
        const user = JSON.parse(localStorage.getItem("userInfo"));
        var resp;
        if (!user?.id) throw new Error("User not found");

        resp =  await axiosInstance.post(`/change-password`, {
          user_id: user.id,
          current_password: currentPassword,
          new_password: password,
        });
      } else {
        resp = await axiosInstance.post(`/reset-password`, {
          token,
          new_password: password,
        });
      }

        const data =  resp.data;
      if(data?.status_code == 0){
        setError(data.message);
      }else{
        setSuccess(true);
      }
    } catch (err) {
      setError(err.response?.data?.detail || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="bg-green-100 text-black rounded-xl p-12 w-full max-w-md space-y-6 text-center">
        <CheckCircle size={64} className="text-green-500 mx-auto" />
        <h2 className="text-2xl font-bold">Password reset successfully!</h2>
        <p className="text-sm text-gray-700">
          You can now use your new password to log in.
        </p>
        <a
          href="/"
          className="inline-block mt-4 bg-primary text-white px-6 py-2 rounded hover:bg-primary/90"
        >
          Go to Login
        </a>
      </div>
    );
  }

  return (
    <>
      <h2 className="text-xl font-bold">Create New Password</h2>

      <form
        onSubmit={handleSubmit}
        className="bg-gray-200 text-black rounded-xl p-12 w-full max-w-md space-y-6"
      >
        <h5 className="text-sm">
          Password must be at least 8 characters and include uppercase,
          lowercase, number, and special character.
        </h5>

        {isForcedReset && (
          <>
            <h5 className="text-md">
              Your password has been expired. <br/>Please reset your password
            </h5>
            <div className="relative ">
              <label className="text-sm">Current Password</label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full p-2 bg-white rounded-lg"
              />
            </div>
          </>
        )}

        <div className="relative">
          <label className="text-sm">New Password</label>
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 bg-white rounded-lg"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-8"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        <div className="relative">
          <label className="text-sm">Re-enter</label>
          <input
            type={showPassword2 ? "text" : "password"}
            value={password2}
            onChange={(e) => setPassword2(e.target.value)}
            className="w-full p-2 bg-white rounded-lg"
          />
          <button
            type="button"
            onClick={() => setShowPassword2(!showPassword2)}
            className="absolute right-3 top-9"
          >
            {showPassword2 ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        {error && <div className="text-red-500 text-sm">{error}</div>}

        <button
          type="submit"
          disabled={loading}
          className="bg-primary text-white px-4 py-2 rounded w-full disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Create New Password"}
        </button>

        {onBack && (
          <a href="/" className="text-sm text-blue-500 hover:underline">
            Back to Login
          </a>
        )}
      </form>
    </>
  );
}
