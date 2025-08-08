import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { refreshAccessToken } from "../utils/auth";

const PrivateRoute = ({ children }) => {
  const [authChecked, setAuthChecked] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("accessToken");

      if (token) {
        setIsAuthenticated(true);
        setAuthChecked(true);
        return;
      }

      try {
        const newToken = await refreshAccessToken();
        if (newToken) {
          setIsAuthenticated(true);
        }
      } catch (err) {
        console.warn("Token refresh failed:", err);
      } finally {
        setAuthChecked(true);
      }
    };

    checkAuth();
  }, []);

  if (!authChecked) return <div>Loading...</div>;

  if (!isAuthenticated) return <Navigate to="/signin" />;

  return children;
};

export default PrivateRoute;
