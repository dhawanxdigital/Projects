import { useEffect, useState } from 'react';

import { Link, useNavigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

export default function Login() {

  const navigate = useNavigate();

  const { login, isAuthenticated } = useAuth();

  const [visible, setVisible] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  /* PAGE ANIMATION */

  useEffect(() => {

    const timer = setTimeout(() => {

      setVisible(true);

    }, 100);

    return () => clearTimeout(timer);

  }, []);

  /* REDIRECT IF ALREADY LOGGED IN */

  useEffect(() => {

    if (isAuthenticated) {

      navigate('/');

    }

  }, [isAuthenticated, navigate]);

  /* HANDLE INPUT */

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  /* HANDLE LOGIN */

const handleSubmit = async (e) => {

  e.preventDefault();

  try {

    setLoading(true);

    await login(formData);

    navigate("/");

  } catch (error) {

    alert(error.message);

  } finally {

    setLoading(false);

  }

};

  return (

    <main className="min-h-screen bg-[#FAF7F2] overflow-hidden flex items-center justify-center px-4 py-32">

      <div
        className={`w-full max-w-md transition-all duration-1000 ${
          visible
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-16'
        }`}
      >

        {/* CARD */}

        <div className="bg-white rounded-[32px] p-8 md:p-10 border border-gray-100 shadow-2xl relative overflow-hidden">

          {/* TOP LINE */}

          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-orange via-orange-400 to-brand-orange"></div>

          {/* HEADER */}

          <div className="text-center mb-8">

            <div className="w-20 h-20 rounded-full bg-brand-orange/10 flex items-center justify-center mx-auto mb-5">

              <i className="ri-user-smile-line text-4xl text-brand-orange"></i>

            </div>

            <h1 className="font-serif text-4xl md:text-5xl font-bold text-brand-dark mb-3">
              Welcome Back
            </h1>

            <p className="text-gray-500 leading-relaxed">
              Login to continue your delicious journey with Savoria.
            </p>

          </div>

          {/* FORM */}

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            {/* EMAIL */}

            <div>

              <label className="text-sm font-semibold text-brand-dark block mb-2">
                Email Address
              </label>

              <div className="relative">

                <i className="ri-mail-line absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"></i>

                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full h-14 pl-14 pr-5 rounded-2xl border border-gray-200 bg-[#FAF7F2] focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 transition-all"
                />

              </div>

            </div>

            {/* PASSWORD */}

            <div>

              <label className="text-sm font-semibold text-brand-dark block mb-2">
                Password
              </label>

              <div className="relative">

                <i className="ri-lock-line absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"></i>

                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full h-14 pl-14 pr-14 rounded-2xl border border-gray-200 bg-[#FAF7F2] focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 transition-all"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-brand-orange transition-all"
                >

                  <i className={`${showPassword ? 'ri-eye-off-line' : 'ri-eye-line'} text-lg`}></i>

                </button>

              </div>

            </div>

            {/* REMEMBER + FORGOT */}

            <div className="flex items-center justify-between text-sm">

              <label className="flex items-center gap-2 text-gray-500 cursor-pointer">

                <input
                  type="checkbox"
                  className="accent-brand-orange"
                />

                Remember me

              </label>

              <button
                type="button"
                className="text-brand-orange font-medium hover:underline"
              >

                Forgot Password?

              </button>

            </div>

            {/* BUTTON */}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-14 rounded-2xl bg-brand-orange text-white font-semibold hover:bg-orange-600 hover:scale-[1.01] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70"
            >

              {loading ? (

                <>
                  <i className="ri-loader-4-line animate-spin"></i>
                  Logging In...
                </>

              ) : (

                <>
                  <i className="ri-login-circle-line"></i>
                  Login
                </>

              )}

            </button>

          </form>

          {/* SIGNUP LINK */}

          <p className="text-center text-sm text-gray-500 mt-7">

            Don’t have an account?

            <Link
              to="/signup"
              className="text-brand-orange font-semibold ml-2 hover:underline"
            >
              Sign Up
            </Link>

          </p>

        </div>

      </div>

    </main>

  );

}