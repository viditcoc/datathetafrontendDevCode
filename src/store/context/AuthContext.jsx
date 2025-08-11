import { createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import paswExpiryValidate from "@utils/paswExpiryValidate"
export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userType, setUserType] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // NEW
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedUserType = localStorage.getItem("userType");

    if (storedUser) {
      let parsed = JSON.parse(storedUser);


      if (paswExpiryValidate(parsed)) {
        navigate("/reset-password?user=true", { replace: true });
        return; // 🛑 Stop setup
      }

      if (parsed.profile_picture_url && !parsed.profile_picture_url) {
        parsed = { ...parsed, profile_picture_url: parsed.profile_picture_url };
      }

      setIsAuthenticated(true);
      setUser(parsed);
      setUserType(parseInt(storedUserType));

    }
    setLoading(false);
  }, []);

  const login = (userData, pass) => {
    const { profile_picture_url, ...rest } = userData;
    const normalizedUser = {
      ...rest,
      profile_picture_url: userData.profile_picture_url,
    };

    if (paswExpiryValidate(normalizedUser)) {
      localStorage.setItem("userInfo", JSON.stringify(normalizedUser))
      navigate("/reset-password?user=true", { replace: true, state: {pass} });
      return; 
    }


    localStorage.setItem("userType", parseInt(normalizedUser.role_id));
    localStorage.setItem("user", JSON.stringify(normalizedUser));
    setUser(normalizedUser);
    setUserType(normalizedUser.role_id);
    setIsAuthenticated(true);

          
  };

  

  const logout = () => {
    localStorage.clear();
    setIsAuthenticated(false);
    setUser(null);
    setUserType(null);
    navigate("/login");
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        login,
        logout,
        user,
        setUser,
        userType,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
