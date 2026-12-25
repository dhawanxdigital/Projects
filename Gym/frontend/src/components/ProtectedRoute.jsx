import { Navigate } from "react-router-dom";
import { auth } from "../firebase/config";
import { useEffect, useState } from "react";
import { getUser } from "../services/firestore";

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const checkUser = async () => {
      const user = auth.currentUser;

      if (!user) {
        setLoading(false);
        return;
      }

      const data = await getUser(user.uid);

      console.log("🔥 ProtectedRoute Data:", data);

      setUserData(data);
      setLoading(false);
    };

    checkUser();
  }, []);

  if (loading) {
    return <div className="text-white p-10">Loading...</div>;
  }

  // ❌ Not logged in
  if (!auth.currentUser) {
    return <Navigate to="/login" />;
  }

  const role = userData?.role?.trim();

  // 🔥 ADMIN ROUTE PROTECTION
  if (adminOnly) {
    if (role !== "admin") {
      return <Navigate to="/dashboard" />;
    }
    return children;
  }

  // 🔥 IMPORTANT: AUTO REDIRECT ADMIN
  if (role === "admin") {
    return <Navigate to="/admin" />;
  }

  return children;
};

export default ProtectedRoute;