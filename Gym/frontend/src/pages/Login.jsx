import { useState } from "react";
import {
  Link,
  useNavigate,
} from "react-router-dom";

import { motion } from "framer-motion";

import {
  FaEnvelope,
  FaLock,
  FaGoogle,
} from "react-icons/fa";

import {
  RiEyeLine,
  RiEyeOffLine,
  RiShieldCheckLine,
} from "react-icons/ri";

import {
  login,
  googleLogin,
} from "../services/auth";

const Login = () => {

  const [showPassword, setShowPassword] =
    useState(false);

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const navigate = useNavigate();

  // =================================================
  // LOGIN
  // =================================================

  const handleLogin = async (e) => {

    e.preventDefault();

    setError("");

    if (!email || !password) {

      setError("Please fill all fields");
      return;
    }

    try {

      setLoading(true);

      await login(email, password);

      navigate("/dashboard");

    } catch (err) {

      setError(
        err.message || "Login failed"
      );

    } finally {

      setLoading(false);
    }
  };

  // =================================================
  // GOOGLE LOGIN
  // =================================================

  const handleGoogle = async () => {

    try {

      setLoading(true);

      await googleLogin();

      navigate("/dashboard");

    } catch (err) {

      setError(
        err.message || "Google login failed"
      );

    } finally {

      setLoading(false);
    }
  };

  return (
    <div className="
    min-h-screen
    bg-black
    flex items-center justify-center
    relative
    overflow-hidden
    px-4
    py-20
    ">

      {/* ================================================= */}
      {/* BACKGROUND GLOW */}
      {/* ================================================= */}

      <div className="
      absolute
      top-[-200px]
      left-[-150px]
      w-[500px]
      h-[500px]
      rounded-full
      bg-[#39FF14]/10
      blur-[120px]
      " />

      <div className="
      absolute
      bottom-[-200px]
      right-[-150px]
      w-[500px]
      h-[500px]
      rounded-full
      bg-cyan-500/10
      blur-[120px]
      " />

      {/* ================================================= */}
      {/* CARD */}
      {/* ================================================= */}

      <motion.div
        initial={{
          opacity: 0,
          y: 50,
          scale: 0.95,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 0.5,
        }}
        className="
        relative
        z-10
        w-full
        max-w-md
        bg-white/5
        border border-white/10
        backdrop-blur-2xl
        rounded-[32px]
        p-8 md:p-10
        shadow-[0_0_60px_rgba(0,0,0,0.6)]
        "
      >

        {/* ================================================= */}
        {/* HEADER */}
        {/* ================================================= */}

        <div className="text-center mb-8">

          <div className="
          w-20 h-20
          rounded-full
          bg-[#39FF14]/10
          border border-[#39FF14]/20
          flex items-center justify-center
          mx-auto
          mb-5
          ">

            <RiShieldCheckLine
              className="
              text-[#39FF14]
              text-4xl
              "
            />

          </div>

          <h1 className="
          text-4xl
          md:text-5xl
          font-black
          uppercase
          mb-3
          ">

            Welcome Back

          </h1>

          <p className="
          text-gray-400
          text-sm md:text-base
          leading-relaxed
          ">

            Login to continue your
            fitness transformation journey.

          </p>

        </div>

        {/* ================================================= */}
        {/* ERROR */}
        {/* ================================================= */}

        {error && (

          <motion.div
            initial={{
              opacity: 0,
              y: -10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="
            mb-5
            bg-red-500/10
            border border-red-500/20
            text-red-400
            px-4 py-3
            rounded-2xl
            text-sm
            "
          >

            {error}

          </motion.div>

        )}

        {/* ================================================= */}
        {/* FORM */}
        {/* ================================================= */}

        <form
          onSubmit={handleLogin}
          className="space-y-5"
        >

          {/* EMAIL */}

          <div>

            <label className="
            block
            text-sm
            text-gray-400
            mb-2
            uppercase
            tracking-wider
            ">

              Email Address

            </label>

            <div className="relative">

              <FaEnvelope
                className="
                absolute
                left-5 top-1/2
                -translate-y-1/2
                text-gray-500
                "
              />

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                className="
                w-full
                h-14
                bg-[#111111]
                border border-white/10
                rounded-2xl
                pl-14 pr-5
                text-white
                placeholder:text-gray-500
                outline-none
                focus:border-[#39FF14]/50
                transition-all duration-300
                "
              />

            </div>

          </div>

          {/* PASSWORD */}

          <div>

            <label className="
            block
            text-sm
            text-gray-400
            mb-2
            uppercase
            tracking-wider
            ">

              Password

            </label>

            <div className="relative">

              <FaLock
                className="
                absolute
                left-5 top-1/2
                -translate-y-1/2
                text-gray-500
                "
              />

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                placeholder="Enter your password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                className="
                w-full
                h-14
                bg-[#111111]
                border border-white/10
                rounded-2xl
                pl-14 pr-14
                text-white
                placeholder:text-gray-500
                outline-none
                focus:border-[#39FF14]/50
                transition-all duration-300
                "
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
                className="
                absolute
                right-5 top-1/2
                -translate-y-1/2
                text-gray-500
                hover:text-white
                transition-all duration-300
                "
              >

                {showPassword ? (
                  <RiEyeOffLine
                    className="text-xl"
                  />
                ) : (
                  <RiEyeLine
                    className="text-xl"
                  />
                )}

              </button>

            </div>

          </div>

          {/* FORGOT PASSWORD */}

          <div className="
          flex justify-end
          ">

            <Link
              to="/forgot-password"
              className="
              text-sm
              text-[#39FF14]
              hover:underline
              "
            >

              Forgot Password?

            </Link>

          </div>

          {/* LOGIN BUTTON */}

          <motion.button
            whileTap={{
              scale: 0.98,
            }}
            type="submit"
            disabled={loading}
            className="
            w-full
            h-14
            rounded-2xl
            bg-[#39FF14]
            text-black
            font-black
            uppercase
            tracking-wider
            hover:scale-[1.01]
            transition-all duration-300
            shadow-[0_0_35px_rgba(57,255,20,0.35)]
            disabled:opacity-60
            disabled:cursor-not-allowed
            "
          >

            {loading
              ? "Logging In..."
              : "Login"}

          </motion.button>

          {/* DIVIDER */}

          <div className="
          flex items-center
          gap-4
          py-2
          ">

            <div className="
            flex-1
            h-[1px]
            bg-white/10
            " />

            <span className="
            text-gray-500
            text-sm
            uppercase
            tracking-wider
            ">

              OR

            </span>

            <div className="
            flex-1
            h-[1px]
            bg-white/10
            " />

          </div>

          {/* GOOGLE BUTTON */}

          <motion.button
            whileTap={{
              scale: 0.98,
            }}
            type="button"
            onClick={handleGoogle}
            disabled={loading}
            className="
            w-full
            h-14
            rounded-2xl
            bg-white
            text-black
            font-bold
            flex items-center justify-center
            gap-3
            hover:bg-gray-200
            transition-all duration-300
            disabled:opacity-60
            disabled:cursor-not-allowed
            "
          >

            <FaGoogle className="text-lg" />

            Continue With Google

          </motion.button>

        </form>

        {/* ================================================= */}
        {/* FOOTER */}
        {/* ================================================= */}

        <div className="
        mt-8
        text-center
        ">

          <p className="
          text-gray-400
          text-sm
          ">

            Don’t have an account?{" "}

            <Link
              to="/signup"
              className="
              text-[#39FF14]
              font-semibold
              hover:underline
              "
            >

              Create Account

            </Link>

          </p>

        </div>

      </motion.div>

    </div>
  );
};

export default Login;