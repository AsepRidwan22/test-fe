// fetchWithAuth.js
import { refreshAccessToken } from "./auth";
import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

export function useFetchWithAuth() {
  const navigate = useNavigate();

  const fetchWithAuth = useCallback(async (url, options = {}) => {
    let token = localStorage.getItem("accessToken");

    let res;

    try {
      res = await fetch(url, {
        ...options,
        headers: {
          ...(options.headers || {}),
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("Initial response:", res.status, res.statusText);

      if (res.status === 401) {
        // Coba refresh token
        try {
          const newToken = await refreshAccessToken();

          localStorage.setItem("accessToken", newToken);

          res = await fetch(url, {
            ...options,
            headers: {
              ...(options.headers || {}),
              Authorization: `Bearer ${newToken}`,
            },
          });

          console.log("Retry after refresh:", res.status, res.statusText);
        } catch (err) {
          console.error("Token refresh failed:", err);

          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");
          localStorage.removeItem("user");

          navigate("/signin");
          return null;
        }
      }

      return res;
    } catch (error) {
      console.error("Network error:", error);
      return null;
    }
  }, [navigate]);

  return fetchWithAuth;
}
