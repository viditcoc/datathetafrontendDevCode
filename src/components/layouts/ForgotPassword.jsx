import { useState, useContext, useEffect } from "react";
import { CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "@store/context/AuthContext";
import axiosInstance from "@api/axiosInstance";
import validator from "validator";

export default function ForgotPassword({ onBack }) {
  const [user, setUser] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const navigate = useNavigate();
  const { isAuthenticated } = useContext(AuthContext);

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/landingpage");
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!validator.isEmail(user)) {
      setError("Please enter a valid email address.");
      setLoading(false);
      return;
    }

    try {
      await axiosInstance.post(`/request-password-reset`, {
        email: user,
      });
      setSuccess(true);
    } catch (err) {
      const msg = err?.response?.data?.detail || "Something went wrong";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-200 text-black rounded-xl p-12 w-full max-w-md space-y-6">
      {success ? (
        <div className="text-center space-y-4">
          <CheckCircle size={64} className="text-green-500 mx-auto" />
          <h2 className="text-2xl font-bold">Check your inbox</h2>
          <p className="text-sm text-gray-700">
            A password reset link has been sent to <strong>{user}</strong>.
            <br /> Please follow the instructions to reset your password.
          </p>
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="text-sm text-blue-500 hover:underline mt-4"
            >
              Back to Login
            </button>
          )}
        </div>
      ) : (
        <>
          <h2 className="text-xl font-bold">Forgot your password?</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="text-sm">Email ID</label>
              <input
                type="email"
                value={user}
                onChange={(e) => setUser(e.target.value)}
                className="w-full p-2 bg-white rounded-lg"
                required
              />
            </div>

            {error && <div className="text-red-500 text-sm">{error}</div>}

            <button
              type="submit"
              disabled={loading}
              className="bg-primary text-white px-4 py-2 rounded w-full disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Verification Link"}
            </button>

            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="text-sm text-blue-500 hover:underline"
              >
                Back
              </button>
            )}
          </form>
        </>
      )}
    </div>
  );
}
