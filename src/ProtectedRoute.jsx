import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "@store/context/AuthContext";

export default function ProtectedRoute({ children, requireRole }) {
    const { isAuthenticated, userType, loading } = useContext(AuthContext);
  
    if (loading) return null; 
  
    if (!isAuthenticated) return <Navigate to="/login" />;
    
    if (requireRole && !requireRole.includes(userType)) return <Navigate to="/dashboard" />;
  
    return children;
  }
  