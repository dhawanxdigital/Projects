import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

// 🔥 Firebase
import { auth, db } from '../firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

// 🎬 Lottie
import Lottie from "lottie-react";
import authAnimation from "../assets/auth.json";

export default function Auth() {
  const [mode, setMode] = useState("login");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: ""
  });

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // 🔐 REGISTER
  const handleRegister = async () => {
    const { name, email, password, confirm } = form;

    if (!name || !email || !password || !confirm)
      return alert("Fill all fields");

    if (password !== confirm)
      return alert("Passwords don't match");

    try {
      setLoading(true);

      const userCred = await createUserWithEmailAndPassword(auth, email, password);

      await updateProfile(userCred.user, {
        displayName: name,
      });

      await setDoc(doc(db, "users", userCred.user.uid), {
        name,
        email,
        role: "user",
        createdAt: serverTimestamp(),
      });

      navigate("/");
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 🔐 LOGIN
  const handleLogin = async () => {
    const { email, password } = form;

    if (!email || !password)
      return alert("Enter email & password");

    try {
      setLoading(true);
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/");
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEnter = (e) => {
    if (e.key === "Enter") {
      mode === "login" ? handleLogin() : handleRegister();
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white flex items-center justify-center px-4 relative overflow-hidden">

      {/* ✨ Glow Background */}
      <div className="absolute w-[400px] h-[400px] bg-[#10B981]/20 blur-[120px] top-10 left-10 rounded-full" />
      <div className="absolute w-[300px] h-[300px] bg-blue-500/10 blur-[120px] bottom-10 right-10 rounded-full" />

      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">

        {/* 🎬 LEFT */}
        <motion.div
          className="hidden md:flex justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="w-full max-w-md"
          >
            <Lottie animationData={authAnimation} loop />
          </motion.div>
        </motion.div>

        {/* 🔐 FORM */}
        <motion.div
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
        >

          {/* 🔄 Toggle */}
          <div className="flex justify-center mb-6">
            <div className="bg-white/10 rounded-full p-1 flex">
              <button
                onClick={() => setMode("login")}
                className={`px-4 py-1 rounded-full text-sm transition ${
                  mode === "login" ? "bg-[#10B981]" : "text-gray-300"
                }`}
              >
                Login
              </button>

              <button
                onClick={() => setMode("register")}
                className={`px-4 py-1 rounded-full text-sm transition ${
                  mode === "register" ? "bg-[#10B981]" : "text-gray-300"
                }`}
              >
                Register
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">

            {/* 🔐 LOGIN */}
            {mode === "login" ? (
              <motion.div
                key="login"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
              >
                <h2 className="text-2xl font-bold mb-6 text-center">
                  Welcome Back 👋
                </h2>

                <Input name="email" placeholder="Email" onChange={handleChange} />

                <PasswordInput
                  name="password"
                  placeholder="Password"
                  show={showPassword}
                  toggle={() => setShowPassword(!showPassword)}
                  onChange={handleChange}
                  onKeyDown={handleEnter}
                />

                <button
                  onClick={handleLogin}
                  disabled={loading}
                  className="w-full mt-4 py-3 bg-[#10B981] rounded-xl hover:scale-105 transition disabled:opacity-50"
                >
                  {loading ? "Signing in..." : "Login"}
                </button>

                {/* 🔥 REGISTER LINK */}
                <p className="text-center text-sm text-gray-400 mt-4">
                  Don’t have an account?{" "}
                  <span
                    onClick={() => setMode("register")}
                    className="text-[#10B981] cursor-pointer hover:underline"
                  >
                    Register
                  </span>
                </p>
              </motion.div>
            ) : (

              /* 🔐 REGISTER */
              <motion.div
                key="register"
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 40 }}
              >
                <h2 className="text-2xl font-bold mb-6 text-center">
                  Create Account 🚀
                </h2>

                <Input name="name" placeholder="Name" onChange={handleChange} />
                <Input name="email" placeholder="Email" onChange={handleChange} />

                <PasswordInput
                  name="password"
                  placeholder="Password"
                  show={showPassword}
                  toggle={() => setShowPassword(!showPassword)}
                  onChange={handleChange}
                />

                <PasswordInput
                  name="confirm"
                  placeholder="Confirm Password"
                  show={showPassword}
                  toggle={() => setShowPassword(!showPassword)}
                  onChange={handleChange}
                  onKeyDown={handleEnter}
                />

                <button
                  onClick={handleRegister}
                  disabled={loading}
                  className="w-full mt-4 py-3 bg-[#10B981] rounded-xl hover:scale-105 transition disabled:opacity-50"
                >
                  {loading ? "Creating..." : "Register"}
                </button>

                {/* 🔥 LOGIN LINK */}
                <p className="text-center text-sm text-gray-400 mt-4">
                  Already have an account?{" "}
                  <span
                    onClick={() => setMode("login")}
                    className="text-[#10B981] cursor-pointer hover:underline"
                  >
                    Login
                  </span>
                </p>
              </motion.div>
            )}

          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}

// 🔹 Input
const Input = ({ name, placeholder, type = "text", onChange }) => (
  <input
    name={name}
    type={type}
    placeholder={placeholder}
    onChange={onChange}
    className="w-full mb-3 px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#10B981]"
  />
);

// 🔹 Password Input with toggle
const PasswordInput = ({ name, placeholder, show, toggle, onChange, onKeyDown }) => (
  <div className="relative mb-3">
    <input
      name={name}
      type={show ? "text" : "password"}
      placeholder={placeholder}
      onChange={onChange}
      onKeyDown={onKeyDown}
      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#10B981]"
    />
    <span
      onClick={toggle}
      className="absolute right-3 top-3 cursor-pointer text-sm text-gray-400"
    >
      {show ? "🙈" : "👁"}
    </span>
  </div>
);