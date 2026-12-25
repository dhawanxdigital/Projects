import {
  Navigate,
} from "react-router-dom";

import {
  onAuthStateChanged,
} from "firebase/auth";

import { auth } from "../firebase/auth";

import {
  doc,
  getDoc,
} from "firebase/firestore";

import { db } from "../firebase/firestore";

import {
  useEffect,
  useState,
} from "react";

function ProtectedRoute({
  children,
  adminOnly = false,
}) {

  const [loading, setLoading] =
    useState(true);

  const [authorized, setAuthorized] =
    useState(false);

  useEffect(() => {

    // ==========================================
    // ADMIN LOCAL CHECK
    // ==========================================

    const isAdmin =
      localStorage.getItem(
        "cyberrig-admin"
      ) === "true";

    // ==========================================
    // ADMIN ROUTE
    // ==========================================

    if (
      adminOnly &&
      isAdmin
    ) {

      setAuthorized(true);

      setLoading(false);

      return;

    }

    // ==========================================
    // FIREBASE USER CHECK
    // ==========================================

    const unsubscribe =
      onAuthStateChanged(
        auth,
        async (user) => {

          // NO USER

          if (!user) {

            setAuthorized(false);

            setLoading(false);

            return;

          }

          try {

            // ==========================================
            // GET USER DATA
            // ==========================================

            const userRef = doc(
              db,
              "users",
              user.uid
            );

            const userSnap =
              await getDoc(
                userRef
              );

            // USER DOC NOT FOUND

            if (
              !userSnap.exists()
            ) {

              setAuthorized(
                false
              );

              setLoading(
                false
              );

              return;

            }

            const userData =
              userSnap.data();

            // ==========================================
            // ADMIN CHECK
            // ==========================================

            if (
              adminOnly
            ) {

              if (
                userData.role ===
                "admin"
              ) {

                setAuthorized(
                  true
                );

              } else {

                setAuthorized(
                  false
                );

              }

            } else {

              // NORMAL USER ROUTE

              setAuthorized(
                true
              );

            }

          } catch (error) {

            console.log(
              error
            );

            setAuthorized(
              false
            );

          } finally {

            setLoading(false);

          }

        }
      );

    return () =>
      unsubscribe();

  }, [adminOnly]);

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {

    return (

      <div className="min-h-screen bg-[#02030F] flex items-center justify-center text-white">

        <div className="text-center">

          <div className="w-14 h-14 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-5" />

          <p className="text-gray-400">

            Loading Dashboard...

          </p>

        </div>

      </div>

    );

  }

  // ==========================================
  // NOT AUTHORIZED
  // ==========================================

  if (!authorized) {

    return (
      <Navigate
        to="/login"
      />
    );

  }

  // ==========================================
  // AUTHORIZED
  // ==========================================

  return children;

}

export default ProtectedRoute;