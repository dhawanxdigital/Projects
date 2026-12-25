import { useEffect, useState } from 'react';

import { Link, useNavigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

export default function Signup() {

  const navigate = useNavigate();

  const { signup, isAuthenticated } = useAuth();

  const [visible, setVisible] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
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

  /* REDIRECT IF LOGGED IN */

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

  /* HANDLE SUBMIT */

  const handleSubmit = async (e) => {

  e.preventDefault();

  try {

    setLoading(true);

    await signup(formData);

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

          {/* TOP GLOW */}

          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-orange via-orange-400 to-brand-orange"></div>

          {/* HEADER */}

          <div className="text-center mb-8">

            <div className="w-20 h-20 rounded-full bg-brand-orange/10 flex items-center justify-center mx-auto mb-5">

              <i className="ri-user-add-line text-4xl text-brand-orange"></i>

            </div>

            <h1 className="font-serif text-4xl md:text-5xl font-bold text-brand-dark mb-3">
              Create Account
            </h1>

            <p className="text-gray-500 leading-relaxed">
              Join Savoria today and enjoy premium dining experience.
            </p>

          </div>

          {/* FORM */}

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            {/* NAME */}

            <div>

              <label className="text-sm font-semibold text-brand-dark block mb-2">
                Full Name
              </label>

              <div className="relative">

                <i className="ri-user-line absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"></i>

                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full h-14 pl-14 pr-5 rounded-2xl border border-gray-200 bg-[#FAF7F2] focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 transition-all"
                />

              </div>

            </div>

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
                  placeholder="Create password"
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

            {/* BUTTON */}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-14 rounded-2xl bg-brand-orange text-white font-semibold hover:bg-orange-600 hover:scale-[1.01] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70"
            >

              {loading ? (

                <>
                  <i className="ri-loader-4-line animate-spin"></i>
                  Creating Account...
                </>

              ) : (

                <>
                  <i className="ri-user-add-line"></i>
                  Create Account
                </>

              )}

            </button>

          </form>

          {/* LOGIN LINK */}

          <p className="text-center text-sm text-gray-500 mt-7">

            Already have an account?

            <Link
              to="/login"
              className="text-brand-orange font-semibold ml-2 hover:underline"
            >
              Login
            </Link>

          </p>

        </div>

      </div>

    </main>

  );

}