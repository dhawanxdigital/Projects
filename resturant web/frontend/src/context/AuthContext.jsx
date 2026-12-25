import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";

import { auth } from "../firebase";

const AuthContext = createContext();

export const useAuth = () => {

  const context =
    useContext(AuthContext);

  if (!context) {

    throw new Error(
      "useAuth must be used inside AuthProvider"
    );

  }

  return context;

};

export default function AuthProvider({
  children,
}) {

  const [currentUser, setCurrentUser] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  // ADMIN CREDENTIALS

  const ADMIN_EMAIL =
    "admin@gmail.com";

  const ADMIN_PASSWORD =
    "admin123";

  // SIGNUP

  const signup = async ({
    name,
    email,
    password,
  }) => {

    try {

      // CREATE FIREBASE USER

      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

      // UPDATE PROFILE

      await updateProfile(
        userCredential.user,
        {
          displayName: name,
        }
      );

      // USER DATA

      const userData = {

        uid:
          userCredential.user.uid,

        name,

        email,

        role:
          email === ADMIN_EMAIL
            ? "admin"
            : "user",

      };

      // SAVE LOCAL

      localStorage.setItem(
        "savoria-current-user",
        JSON.stringify(userData)
      );

      setCurrentUser(userData);

      console.log(
        "Firebase Signup Success"
      );

    } catch (error) {

      console.log(
        "Signup Error:",
        error
      );

      alert(error.message);

    }

  };

  // LOGIN

  const login = async ({
    email,
    password,
  }) => {

    try {

      // FIREBASE LOGIN

      const userCredential =
        await signInWithEmailAndPassword(
          auth,
          email,
          password
        );

      // USER DATA

      const userData = {

        uid:
          userCredential.user.uid,

        name:
          userCredential.user
            .displayName ||
          "Customer",

        email:
          userCredential.user.email,

        role:
          email === ADMIN_EMAIL &&
          password === ADMIN_PASSWORD
            ? "admin"
            : "user",

      };

      // SAVE LOCAL

      localStorage.setItem(
        "savoria-current-user",
        JSON.stringify(userData)
      );

      setCurrentUser(userData);

      // REDIRECT ADMIN

      if (
        email === ADMIN_EMAIL &&
        password === ADMIN_PASSWORD
      ) {

        window.location.href =
          "/admindashboard";

      }

    } catch (error) {

      console.log(
        "Login Error:",
        error
      );

      alert(error.message);

    }

  };

  // LOGOUT

  const logout = async () => {

    try {

      await signOut(auth);

      localStorage.removeItem(
        "savoria-current-user"
      );

      setCurrentUser(null);

      window.location.href =
        "/login";

    } catch (error) {

      console.log(error);

    }

  };

  // AUTH STATE

  useEffect(() => {

    const unsubscribe =
      onAuthStateChanged(
        auth,
        async (user) => {

          if (user) {

            const userData = {

              uid: user.uid,

              name:
                user.displayName ||
                "Customer",

              email: user.email,

              role:
                user.email ===
                ADMIN_EMAIL
                  ? "admin"
                  : "user",

            };

            localStorage.setItem(
              "savoria-current-user",
              JSON.stringify(userData)
            );

            setCurrentUser(
              userData
            );

          } else {

            localStorage.removeItem(
              "savoria-current-user"
            );

            setCurrentUser(null);

          }

          setLoading(false);

        }
      );

    return unsubscribe;

  }, []);

  return (

    <AuthContext.Provider
      value={{
        currentUser,
        user: currentUser,
        signup,
        login,
        logout,
        loading,
        isAuthenticated:
          !!currentUser,
      }}
    >

      {!loading && children}

    </AuthContext.Provider>

  );

}