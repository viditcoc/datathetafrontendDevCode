import { useEffect, useContext } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, AuthContext } from "@store/context/AuthContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import RightComparisonFrame from "./pages/RightComparisonFrame";
import LandingPage from "./pages/LandingPage";
import AddNewEquipment from "./pages/AddNewEquipment";
import MyProfile from "./pages/Profile/MyProfile";
import EditProfile from "./pages/Profile/EditProfile";
import UserManagement from "./pages/UserManagement";
import AddNewUser from "./pages/AddNewUser";
import AllStats from "./pages/AllStats";
import NotificationPreference from "./pages/NotificationPreference";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import ForgotPassword from "./pages/ForgotPassword";
import { useLocationStore } from "@store/locationStore";
import { useEquipmentStore } from "@store/equipmentStore";
import { useUsersStore } from "@store/usersStore";

import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
  const queryClient = new QueryClient();
  const { isAuthenticated, userType, loading } = useContext(AuthContext);
  console.log("AppRoutes loading:", loading, "isAuthenticated:", isAuthenticated, "userType:", userType);

  const fetchLocations = useLocationStore((state) => state.fetchLocations);
  const fetchEquipments = useEquipmentStore((state) => state.fetchEquipments);
  const fetchUsers = useUsersStore((state) => state.fetchUsers);

  useEffect(() => {
    if (isAuthenticated) {
      fetchEquipments();
      fetchLocations();
      fetchUsers();
    }
  }, [fetchLocations, fetchEquipments, fetchUsers, isAuthenticated]);

  if (loading) return null; 

  return (
    <Routes>
      
      <Route path="/forgot-password/*" element={<ForgotPassword />} />
      <Route path="/reset-password/*" element={<ResetPasswordPage />} />

      <Route
        path="/login"
        element={
          isAuthenticated ? (
            <Navigate
              to={
                userType == 1 || userType == 2 ? "/landingpage" : "/dashboard"
              }
            />
          ) : (
            <Login />
          )
        }
      />

      <Route
        path="/landingpage"
        element={
          <ProtectedRoute requireRole={[1, 2]}>
            <LandingPage />
          </ProtectedRoute>
        }
      >
        <Route
          path="notificationPreference"
          element={
            <ProtectedRoute requireRole={[1, 2]}>
              <NotificationPreference />
            </ProtectedRoute>
          }
        />
        <Route path="addEquipment" element={<AddNewEquipment />} />
        <Route
          path="userManagement"
          element={
            <ProtectedRoute requireRole={[1, 2]}>
              <UserManagement />
            </ProtectedRoute>
          }
        >
          <Route
            path="userController"
            element={
              <ProtectedRoute requireRole={[1, 2]}>
                <AddNewUser />
              </ProtectedRoute>
            }
          />
        </Route>
        <Route
          path="allStats"
          element={
            <ProtectedRoute requireRole={[1, 2]}>
              <AllStats />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <QueryClientProvider client={queryClient}>
              <Dashboard />
            </QueryClientProvider>
          </ProtectedRoute>
        }
      />

      <Route
        path="/myProfile"
        element={
          <ProtectedRoute>
            <MyProfile />
          </ProtectedRoute>
        }
      />

      <Route
        path="editProfile"
        element={
          <ProtectedRoute>
            <EditProfile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/rightComparison"
        element={
          <ProtectedRoute>
            <RightComparisonFrame />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
