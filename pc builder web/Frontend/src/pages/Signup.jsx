import { useState } from "react";

import { motion } from "framer-motion";

import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Loader2,
  ShieldCheck,
} from "lucide-react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";

import {
  doc,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../firebase/firestore";

import { auth } from "../firebase/auth";

import toast from "react-hot-toast";

function Signup() {

  // ==========================================
  // STATES
  // ==========================================

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const navigate = useNavigate();

  // ==========================================
  // SIGNUP FUNCTION
  // ==========================================

  const handleSignup = async (e) => {

    e.preventDefault();

    if (
      !name ||
      !email ||
      !password
    ) {

      return toast.error(
        "Please fill all fields"
      );

    }

    if (password.length < 6) {

      return toast.error(
        "Password must be at least 6 characters"
      );

    }

    try {

      setLoading(true);

      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

      await updateProfile(
        userCredential.user,
        {
          displayName: name,
        }
      );

      //successful signup
      await setDoc(
  doc(db, "users", userCredential.user.uid),
  {
    uid: userCredential.user.uid,
    name,
    email,
    role: "user",
    createdAt: serverTimestamp(),
  }
);

      toast.success(
        "Account Created Successfully"
      );

      navigate("/");

    } catch (error) {

      let errorMessage =
        "Something went wrong";

      switch (error.code) {

        case "auth/email-already-in-use":
          errorMessage =
            "Email already in use";
          break;

        case "auth/invalid-email":
          errorMessage =
            "Invalid email address";
          break;

        case "auth/weak-password":
          errorMessage =
            "Password is too weak";
          break;

        default:
          errorMessage =
            error.message;

      }

      toast.error(errorMessage);

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="relative min-h-screen bg-[#02030F] text-white overflow-hidden flex items-center justify-center px-4 py-24">

      {/* GRID */}

      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(#fff_1px,transparent_1px),linear-gradient(to_right,#fff_1px,transparent_1px)] bg-[size:55px_55px]" />

      {/* GLOW EFFECT */}

      <motion.div
        animate={{
          y: [0, -25, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="absolute top-0 left-0 w-[350px] h-[350px] bg-cyan-500/10 blur-[120px] rounded-full"
      />

      <motion.div
        animate={{
          y: [0, 25, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-purple-600/10 blur-[120px] rounded-full"
      />

      {/* CARD */}

      <motion.div
        initial={{
          opacity: 0,
          y: 40,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.6,
        }}
        className="relative z-10 w-full max-w-md bg-[#0B1020]/90 backdrop-blur-2xl border border-cyan-500/20 rounded-[32px] p-8 md:p-10 shadow-[0_0_60px_rgba(0,255,255,0.08)] overflow-hidden"
      >

        {/* CARD GLOW */}

        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5 pointer-events-none" />

        {/* TITLE */}

        <div className="relative text-center mb-10">

          <motion.div
            initial={{
              scale: 0.8,
              opacity: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            transition={{
              delay: 0.1,
            }}
            className="w-20 h-20 rounded-3xl bg-gradient-to-r from-cyan-500 to-purple-600 flex items-center justify-center mx-auto mb-7 shadow-lg shadow-cyan-500/20"
          >

            <ShieldCheck className="w-9 h-9 text-white" />

          </motion.div>

          <h1 className="text-4xl md:text-5xl font-black mb-4 leading-tight">

            Create{" "}

            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">

              Account

            </span>

          </h1>

          <p className="text-gray-400 leading-7 text-sm md:text-base">

            Join CyberRig and build your
            ultimate gaming experience.

          </p>

        </div>

        {/* FORM */}

        <form
          onSubmit={handleSignup}
          className="relative space-y-6"
        >

          {/* NAME */}

          <div>

            <label className="text-sm text-gray-400 block mb-3">

              Full Name

            </label>

            <div className="relative group">

              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-cyan-400 transition" />

              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) =>
                  setName(
                    e.target.value
                  )
                }
                className="w-full bg-[#151B31] border border-purple-500/20 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-cyan-400/40 focus:bg-[#182038] transition-all duration-300"
              />

            </div>

          </div>

          {/* EMAIL */}

          <div>

            <label className="text-sm text-gray-400 block mb-3">

              Email Address

            </label>

            <div className="relative group">

              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-cyan-400 transition" />

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) =>
                  setEmail(
                    e.target.value
                  )
                }
                className="w-full bg-[#151B31] border border-purple-500/20 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-cyan-400/40 focus:bg-[#182038] transition-all duration-300"
              />

            </div>

          </div>

          {/* PASSWORD */}

          <div>

            <label className="text-sm text-gray-400 block mb-3">

              Password

            </label>

            <div className="relative group">

              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-cyan-400 transition" />

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                placeholder="Create password"
                value={password}
                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
                }
                className="w-full bg-[#151B31] border border-purple-500/20 rounded-2xl py-4 pl-12 pr-14 outline-none focus:border-cyan-400/40 focus:bg-[#182038] transition-all duration-300"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition"
              >

                {showPassword ? (

                  <EyeOff className="w-5 h-5" />

                ) : (

                  <Eye className="w-5 h-5" />

                )}

              </button>

            </div>

          </div>

          {/* BUTTON */}

          <motion.button
            whileHover={{
              scale: 1.02,
            }}
            whileTap={{
              scale: 0.98,
            }}
            disabled={loading}
            type="submit"
            className={`w-full py-4 rounded-2xl font-semibold flex items-center justify-center gap-3 shadow-lg transition-all duration-300 ${
              loading
                ? "bg-gray-700 cursor-not-allowed"
                : "bg-gradient-to-r from-cyan-500 to-purple-600 shadow-cyan-500/20 hover:shadow-cyan-500/40"
            }`}
          >

            {loading ? (

              <>

                <Loader2 className="w-5 h-5 animate-spin" />

                Creating Account...

              </>

            ) : (

              <>

                Create Account

                <ArrowRight className="w-5 h-5" />

              </>

            )}

          </motion.button>

        </form>

        {/* FOOTER */}

        <div className="relative text-center mt-8">

          <p className="text-gray-400">

            Already have an account?{" "}

            <Link
              to="/login"
              className="text-cyan-400 hover:text-cyan-300 font-semibold transition"
            >

              Login

            </Link>

          </p>

        </div>

      </motion.div>

    </div>

  );
}

export default Signup;